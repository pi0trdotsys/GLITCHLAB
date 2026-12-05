// WebGL renderer: one fragment shader that consumes a shared param uniform
// set. Used for both live preview (video texture) and the edit view (image
// texture). Same pipeline everywhere => WYSIWYG.

import type { FilterParams } from "./filters";

const VERT = /* glsl */ `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAG = /* glsl */ `
precision highp float;

varying vec2 v_uv;
uniform sampler2D u_tex;
uniform vec2 u_res;
uniform float u_time;
uniform float u_flipX;

uniform float u_intensity;
uniform float u_rgbSplit;
uniform float u_scanlines;
uniform float u_noise;
uniform float u_pixelate;
uniform float u_posterize;
uniform float u_bloom;
uniform float u_vignette;
uniform float u_barrel;
uniform float u_glitch;
uniform float u_dither;
uniform float u_duotone;
uniform float u_hueShift;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}
float hash1(float x) {
  return fract(sin(x * 78.233) * 43758.5453);
}

vec3 hueRotate(vec3 c, float a) {
  float ca = cos(a); float sa = sin(a);
  mat3 m = mat3(
    0.299 + 0.701 * ca + 0.168 * sa, 0.587 - 0.587 * ca + 0.330 * sa, 0.114 - 0.114 * ca - 0.497 * sa,
    0.299 - 0.299 * ca - 0.328 * sa, 0.587 + 0.413 * ca + 0.035 * sa, 0.114 - 0.114 * ca + 0.292 * sa,
    0.299 - 0.300 * ca + 1.250 * sa, 0.587 - 0.588 * ca - 1.050 * sa, 0.114 + 0.886 * ca - 0.203 * sa
  );
  return clamp(m * c, 0.0, 1.0);
}

vec3 duotone(vec3 c) {
  float l = dot(c, vec3(0.299, 0.587, 0.114));
  vec3 shadow = vec3(0.02, 0.01, 0.15);
  vec3 mid    = vec3(0.85, 0.15, 0.55);   // magenta
  vec3 hi     = vec3(0.55, 0.95, 1.0);    // cyan
  vec3 low = mix(shadow, mid, smoothstep(0.0, 0.55, l));
  return mix(low, hi, smoothstep(0.45, 1.0, l));
}

float bayer4(vec2 p) {
  int x = int(mod(p.x, 4.0));
  int y = int(mod(p.y, 4.0));
  int i = x + y * 4;
  float m[16];
  m[0]=0.0; m[1]=8.0; m[2]=2.0; m[3]=10.0;
  m[4]=12.0; m[5]=4.0; m[6]=14.0; m[7]=6.0;
  m[8]=3.0; m[9]=11.0; m[10]=1.0; m[11]=9.0;
  m[12]=15.0; m[13]=7.0; m[14]=13.0; m[15]=5.0;
  float v = 0.0;
  for (int k = 0; k < 16; k++) { if (k == i) v = m[k]; }
  return (v + 0.5) / 16.0;
}

void main() {
  vec2 uv = v_uv;
  uv.y = 1.0 - uv.y;                        // WebGL texture Y is bottom-up: flip to show upright
  uv.x = mix(uv.x, 1.0 - uv.x, u_flipX);    // mirror horizontally for the front (selfie) camera

  // Barrel distortion
  if (u_barrel > 0.001) {
    vec2 c = uv - 0.5;
    float r2 = dot(c, c);
    uv = 0.5 + c * (1.0 + u_barrel * 0.6 * r2);
  }

  // Pixelate
  if (u_pixelate > 0.001) {
    float px = mix(1.0, 96.0, u_pixelate);
    vec2 grid = u_res / px;
    uv = (floor(uv * grid) + 0.5) / grid;
  }

  // Glitch block displacement
  if (u_glitch > 0.001) {
    float band = floor(uv.y * 40.0);
    float t = floor(u_time * 8.0);
    float r = hash(vec2(band, t));
    if (r > 1.0 - u_glitch * 0.35) {
      uv.x += (hash(vec2(band, t + 1.0)) - 0.5) * u_glitch * 0.25;
    }
    // horizontal jitter line
    if (hash(vec2(t, band * 0.13)) > 0.985) {
      uv.x += (hash(vec2(band, t)) - 0.5) * 0.4 * u_glitch;
    }
  }

  // Sample with chromatic aberration
  vec3 col;
  if (u_rgbSplit > 0.001) {
    vec2 dir = (uv - 0.5);
    float amt = u_rgbSplit * 0.025;
    col.r = texture2D(u_tex, uv + dir * amt).r;
    col.g = texture2D(u_tex, uv).g;
    col.b = texture2D(u_tex, uv - dir * amt).b;
  } else {
    col = texture2D(u_tex, uv).rgb;
  }

  vec3 orig = col;

  // Hue shift
  if (u_hueShift > 0.001) {
    col = hueRotate(col, u_hueShift * 6.2831);
  }

  // Posterize
  if (u_posterize > 0.001) {
    float steps = mix(16.0, 2.0, u_posterize);
    col = floor(col * steps) / (steps - 1.0);
  }

  // Dither (bayer)
  if (u_dither > 0.001) {
    float b = bayer4(gl_FragCoord.xy);
    vec3 dcol;
    dcol.r = step(b, col.r);
    dcol.g = step(b, col.g);
    dcol.b = step(b, col.b);
    col = mix(col, dcol, u_dither);
  }

  // Duotone
  if (u_duotone > 0.001) {
    col = mix(col, duotone(col), u_duotone);
  }

  // Bloom (cheap: brighten highlights)
  if (u_bloom > 0.001) {
    float l = dot(col, vec3(0.299, 0.587, 0.114));
    float hi = smoothstep(0.6, 1.0, l);
    col += vec3(hi) * u_bloom * 0.6;
  }

  // Scanlines
  if (u_scanlines > 0.001) {
    float s = 0.5 + 0.5 * sin(gl_FragCoord.y * 3.14159);
    col *= mix(1.0, s, u_scanlines * 0.6);
  }

  // Tape noise
  if (u_noise > 0.001) {
    float n = hash(gl_FragCoord.xy + u_time * 60.0);
    col += (n - 0.5) * u_noise * 0.4;
  }

  // Vignette
  if (u_vignette > 0.001) {
    float d = distance(v_uv, vec2(0.5));
    col *= 1.0 - smoothstep(0.35, 0.9, d) * u_vignette;
  }

  col = mix(orig, col, u_intensity);
  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(s);
    gl.deleteShader(s);
    throw new Error("Shader compile failed: " + log);
  }
  return s;
}

export type Renderer = {
  canvas: HTMLCanvasElement;
  setSource: (src: HTMLVideoElement | HTMLImageElement | ImageBitmap, mirror?: boolean) => void;
  setParams: (p: FilterParams) => void;
  resize: (w: number, h: number) => void;
  render: () => void;
  dispose: () => void;
};

export function createRenderer(canvas: HTMLCanvasElement): Renderer {
  const gl = canvas.getContext("webgl", { preserveDrawingBuffer: true, antialias: false });
  if (!gl) throw new Error("WebGL not supported");

  const vs = compile(gl, gl.VERTEX_SHADER, VERT);
  const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
  const prog = gl.createProgram()!;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    throw new Error("Program link failed: " + gl.getProgramInfoLog(prog));
  }
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
    gl.STATIC_DRAW,
  );
  const aPos = gl.getAttribLocation(prog, "a_pos");
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

  const uniforms = {
    tex: gl.getUniformLocation(prog, "u_tex"),
    res: gl.getUniformLocation(prog, "u_res"),
    time: gl.getUniformLocation(prog, "u_time"),
    flipX: gl.getUniformLocation(prog, "u_flipX"),
    intensity: gl.getUniformLocation(prog, "u_intensity"),
    rgbSplit: gl.getUniformLocation(prog, "u_rgbSplit"),
    scanlines: gl.getUniformLocation(prog, "u_scanlines"),
    noise: gl.getUniformLocation(prog, "u_noise"),
    pixelate: gl.getUniformLocation(prog, "u_pixelate"),
    posterize: gl.getUniformLocation(prog, "u_posterize"),
    bloom: gl.getUniformLocation(prog, "u_bloom"),
    vignette: gl.getUniformLocation(prog, "u_vignette"),
    barrel: gl.getUniformLocation(prog, "u_barrel"),
    glitch: gl.getUniformLocation(prog, "u_glitch"),
    dither: gl.getUniformLocation(prog, "u_dither"),
    duotone: gl.getUniformLocation(prog, "u_duotone"),
    hueShift: gl.getUniformLocation(prog, "u_hueShift"),
  };

  let source: HTMLVideoElement | HTMLImageElement | ImageBitmap | null = null;
  let flipX = 0;
  let params: FilterParams = {
    intensity: 1,
    rgbSplit: 0,
    scanlines: 0,
    noise: 0,
    pixelate: 0,
    posterize: 0,
    bloom: 0,
    vignette: 0,
    barrel: 0,
    glitch: 0,
    dither: 0,
    duotone: 0,
    hueShift: 0,
  };
  const start = performance.now();

  function uploadTexture() {
    if (!source) return;
    // Detect readiness - video with no data would upload a black frame.
    if (source instanceof HTMLVideoElement && source.readyState < 2) return;
    gl!.bindTexture(gl!.TEXTURE_2D, tex);
    gl!.pixelStorei(gl!.UNPACK_FLIP_Y_WEBGL, false);
    gl!.texImage2D(
      gl!.TEXTURE_2D,
      0,
      gl!.RGBA,
      gl!.RGBA,
      gl!.UNSIGNED_BYTE,
      source as TexImageSource,
    );
  }

  return {
    canvas,
    setSource(src, flip = false) {
      source = src;
      flipX = flip ? 1 : 0;
    },
    setParams(p) {
      params = p;
    },
    resize(w, h) {
      canvas.width = w;
      canvas.height = h;
      gl!.viewport(0, 0, w, h);
    },
    render() {
      if (!source) return;
      uploadTexture();
      gl!.useProgram(prog);
      gl!.uniform1i(uniforms.tex, 0);
      gl!.uniform2f(uniforms.res, canvas.width, canvas.height);
      gl!.uniform1f(uniforms.time, (performance.now() - start) / 1000);
      gl!.uniform1f(uniforms.flipX, flipX);
      gl!.uniform1f(uniforms.intensity, params.intensity);
      gl!.uniform1f(uniforms.rgbSplit, params.rgbSplit);
      gl!.uniform1f(uniforms.scanlines, params.scanlines);
      gl!.uniform1f(uniforms.noise, params.noise);
      gl!.uniform1f(uniforms.pixelate, params.pixelate);
      gl!.uniform1f(uniforms.posterize, params.posterize);
      gl!.uniform1f(uniforms.bloom, params.bloom);
      gl!.uniform1f(uniforms.vignette, params.vignette);
      gl!.uniform1f(uniforms.barrel, params.barrel);
      gl!.uniform1f(uniforms.glitch, params.glitch);
      gl!.uniform1f(uniforms.dither, params.dither);
      gl!.uniform1f(uniforms.duotone, params.duotone);
      gl!.uniform1f(uniforms.hueShift, params.hueShift);
      gl!.drawArrays(gl!.TRIANGLES, 0, 6);
    },
    dispose() {
      gl!.deleteBuffer(buf);
      gl!.deleteTexture(tex);
      gl!.deleteProgram(prog);
      gl!.deleteShader(vs);
      gl!.deleteShader(fs);
    },
  };
}
