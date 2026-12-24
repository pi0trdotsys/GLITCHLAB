package dev.glitchlab.app;

import android.app.LocaleManager;
import android.content.Context;
import android.content.SharedPreferences;
import android.content.res.Resources;
import android.os.Build;
import android.os.LocaleList;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import java.util.Locale;

/**
 * Keeps the language chosen in the app (src/lib/i18n.ts): "pl", "en", or "system" for Polish on a Polish phone and
 * English on any other. From Android 13 on the system keeps it, so it is in the phone's settings too.
 */
@CapacitorPlugin(name = "AppLanguage")
public class AppLanguagePlugin extends Plugin {
    private static final String SYSTEM = "system";
    private static final String KEY = "choice";

    @PluginMethod
    public void getLanguage(PluginCall call) {
        call.resolve(language());
    }

    @PluginMethod
    public void setLanguage(PluginCall call) {
        String choice = call.getString(KEY, SYSTEM);
        if (!choice.equals("pl") && !choice.equals("en") && !choice.equals(SYSTEM)) {
            call.reject("Unknown language");
            return;
        }
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            manager().setApplicationLocales(choice.equals(SYSTEM) ? LocaleList.getEmptyLocaleList() : LocaleList.forLanguageTags(choice));
        } else {
            settings().edit().putString(KEY, choice).apply();
        }
        call.resolve(language());
    }

    static boolean isPolish(String choice, String phone) {
        return (choice.equals(SYSTEM) ? phone : choice).equals("pl");
    }

    private JSObject language() {
        String choice = choice();
        JSObject out = new JSObject();
        out.put(KEY, choice);
        out.put("polish", isPolish(choice, phoneLanguage()));
        return out;
    }

    private String choice() {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.TIRAMISU) return settings().getString(KEY, SYSTEM);
        LocaleList own = manager().getApplicationLocales();
        return own.isEmpty() ? SYSTEM : own.get(0).getLanguage();
    }

    /** From Android 13 on the system is asked, because the resources of the process already follow the choice. */
    @SuppressWarnings("deprecation")
    private String phoneLanguage() {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.TIRAMISU) return Resources.getSystem().getConfiguration().locale.getLanguage();
        LocaleList phone = manager().getSystemLocales();
        return phone.isEmpty() ? Locale.getDefault().getLanguage() : phone.get(0).getLanguage();
    }

    @androidx.annotation.RequiresApi(Build.VERSION_CODES.TIRAMISU)
    private LocaleManager manager() {
        return getContext().getSystemService(LocaleManager.class);
    }

    private SharedPreferences settings() {
        return getContext().getSharedPreferences("glitchlab_language", Context.MODE_PRIVATE);
    }
}
