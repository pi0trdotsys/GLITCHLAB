package dev.glitchlab.app;

import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

import org.junit.Test;

public class AppLanguagePluginTest {
    @Test
    public void polishPhoneGetsPolishAndEveryOtherOneEnglish() {
        assertTrue(AppLanguagePlugin.isPolish("system", "pl"));
        assertFalse(AppLanguagePlugin.isPolish("system", "en"));
        assertFalse(AppLanguagePlugin.isPolish("system", "de"));
        assertFalse(AppLanguagePlugin.isPolish("en", "pl"));
        assertTrue(AppLanguagePlugin.isPolish("pl", "en"));
    }
}
