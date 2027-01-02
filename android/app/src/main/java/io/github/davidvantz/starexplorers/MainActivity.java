package io.github.davidvantz.starexplorers;

import android.media.AudioManager;
import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        registerPlugin(AndroidGamePlugin.class);
        super.onCreate(savedInstanceState);
        // The volume buttons change the game's sound even when nothing is playing.
        setVolumeControlStream(AudioManager.STREAM_MUSIC);
    }
}
