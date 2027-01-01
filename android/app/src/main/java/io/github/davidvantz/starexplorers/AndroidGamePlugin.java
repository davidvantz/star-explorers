package io.github.davidvantz.starexplorers;

import android.speech.tts.TextToSpeech;
import android.webkit.WebView;
import androidx.activity.OnBackPressedCallback;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.util.Locale;

/**
 * What the game needs from Android and the web view doesn't give (see src/android.js):
 * spoken questions, because Android's web view has no speechSynthesis, and the back button.
 * It lives in this project and not in an npm package, so the iPhone app is not affected.
 */
@CapacitorPlugin(name = "AndroidGame")
public class AndroidGamePlugin extends Plugin {

    private TextToSpeech tts;
    private boolean ready = false;
    /** The last text asked for while the speech engine was still starting. */
    private PluginCall waiting;

    @Override
    public void load() {
        // onInit arrives on the main thread, and so does everything below that touches tts.
        tts = new TextToSpeech(getContext(), (status) ->
            getActivity().runOnUiThread(() -> {
                ready = status == TextToSpeech.SUCCESS;
                PluginCall call = waiting;
                waiting = null;
                if (call != null) say(call);
            })
        );
        getActivity()
            .getOnBackPressedDispatcher()
            .addCallback(
                getActivity(),
                new OnBackPressedCallback(true) {
                    @Override
                    public void handleOnBackPressed() {
                        WebView web = getBridge().getWebView();
                        // The game listens; the privacy page doesn't, so there back returns to the game.
                        if (hasListeners("back")) notifyListeners("back", new JSObject());
                        else if (web.canGoBack()) web.goBack();
                        else getActivity().moveTaskToBack(true);
                    }
                }
            );
    }

    @PluginMethod
    public void speak(PluginCall call) {
        getActivity().runOnUiThread(() -> {
            if (ready) {
                say(call);
                return;
            }
            if (waiting != null) spoken(waiting, false);
            waiting = call;
        });
    }

    /** Resolves {ok: false} when the phone has no voice for the language; the game stays playable without it. */
    private void say(PluginCall call) {
        if (!ready || tts == null) {
            spoken(call, false);
            return;
        }
        int found = tts.setLanguage(Locale.forLanguageTag(call.getString("lang", "en-US")));
        if (found == TextToSpeech.LANG_MISSING_DATA || found == TextToSpeech.LANG_NOT_SUPPORTED) {
            tts.stop();
            spoken(call, false);
            return;
        }
        tts.setSpeechRate(0.9f);
        int result = tts.speak(call.getString("text", ""), TextToSpeech.QUEUE_FLUSH, null, "question");
        spoken(call, result == TextToSpeech.SUCCESS);
    }

    private void spoken(PluginCall call, boolean ok) {
        JSObject result = new JSObject();
        result.put("ok", ok);
        call.resolve(result);
    }

    @PluginMethod
    public void stop(PluginCall call) {
        getActivity().runOnUiThread(() -> {
            hush();
            call.resolve();
        });
    }

    /** Back on the home screen: leave the app like the Home button does, so coming back is instant. */
    @PluginMethod
    public void leave(PluginCall call) {
        getActivity().runOnUiThread(() -> {
            getActivity().moveTaskToBack(true);
            call.resolve();
        });
    }

    private void hush() {
        if (waiting != null) spoken(waiting, false);
        waiting = null;
        if (tts != null) tts.stop();
    }

    @Override
    protected void handleOnPause() {
        hush();
    }

    @Override
    protected void handleOnDestroy() {
        hush();
        ready = false;
        if (tts != null) tts.shutdown();
        tts = null;
    }
}
