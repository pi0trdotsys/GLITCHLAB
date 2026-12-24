package dev.glitchlab.app;

import android.os.Bundle;

import com.getcapacitor.BridgeActivity;

import dev.glitchlab.app.update.AppUpdatePlugin;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(AppUpdatePlugin.class);
        registerPlugin(AppLanguagePlugin.class);
        AppSplash.show(this);
        super.onCreate(savedInstanceState);
    }
}
