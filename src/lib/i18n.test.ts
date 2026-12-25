import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { isPolish, texts } from "./i18n";

test("both languages have the same texts and none is empty", () => {
  assert.deepEqual(Object.keys(texts.pl).sort(), Object.keys(texts.en).sort());
  for (const language of [texts.pl, texts.en]) {
    for (const [key, text] of Object.entries(language)) assert.notEqual(text.trim(), "", key);
  }
});

test("Polish on a Polish phone, English on every other, and the choice wins", () => {
  assert.equal(isPolish("system", "pl-PL"), true);
  assert.equal(isPolish("system", "pl"), true);
  assert.equal(isPolish("system", "de-DE"), false);
  assert.equal(isPolish("system", "en-US"), false);
  assert.equal(isPolish("en", "pl-PL"), false);
  assert.equal(isPolish("pl", "en-US"), true);
});

/** Android sees a new language as a new text direction too. An app that handles only one of them starts its screen again, and the photo on it is lost. */
test("a change of the language keeps the screen", () => {
  const manifest = readFileSync("android/app/src/main/AndroidManifest.xml", "utf8");
  const handled = manifest.match(/android:configChanges="([^"]+)"/)?.[1].split("|") ?? [];
  assert.ok(handled.includes("locale") && handled.includes("layoutDirection"), handled.join(", "));
});

/** Words written straight into a component would be seen in one language only. */
test("screens take their words from the dictionary", () => {
  const names = ["GLITCHLAB", "/edit", "NullPointer Studio", "Polski", "English"];
  const files = ["src/routes", "src/components"].flatMap((folder) =>
    readdirSync(folder)
      .filter((file) => file.endsWith(".tsx") && file !== "app-update.tsx") // has its own words
      .map((file) => `${folder}/${file}`),
  );
  const found = files.flatMap((file) => {
    const code = readFileSync(file, "utf8")
      .replace(/\/\*[\s\S]*?\*\//g, "")
      .replace(/^\s*\/\/.*$/gm, "");
    const between = code.matchAll(/>([^<>{}=;()]*[a-ząćęłńóśźż]{2}[^<>{}=;()]*)<\//gi);
    const props = code.matchAll(
      /\b(?:label|sub|title|alt|placeholder)="([^"]*[a-ząćęłńóśźż]{2}[^"]*)"/gi,
    );
    return [...between, ...props]
      .map((match) => match[1].trim())
      .filter((text) => !names.includes(text))
      .map((text) => `${file}: ${text}`);
  });
  assert.deepEqual(found, []);
});
