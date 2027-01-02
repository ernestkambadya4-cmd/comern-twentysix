package je.site.timeflow;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.webkit.*;
import android.widget.Toast;
import java.io.*;

public class Main extends Activity {
    private WebView web;

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        if (Build.VERSION.SDK_INT >= 33) requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"}, 2);
        web = new WebView(this);
        web.getSettings().setJavaScriptEnabled(true);
        web.getSettings().setDomStorageEnabled(true);
        web.addJavascriptInterface(this, "Android");
        web.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                if ("timeflow.site.je".equals(r.getUrl().getHost())) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, r.getUrl())); } catch (Exception ignored) { }
                return true;
            }
        });
        setContentView(web);
        web.setFitsSystemWindows(true);
        web.loadUrl("https://timeflow.site.je/");
    }

    @JavascriptInterface public void pickSong() {
        runOnUiThread(() -> startActivityForResult(new Intent(Intent.ACTION_OPEN_DOCUMENT)
                .addCategory(Intent.CATEGORY_OPENABLE).setType("audio/*"), 1));
    }

    @JavascriptInterface public String songName() {
        return getSharedPreferences("song", 0).getString("name", "");
    }

    @Override protected void onResume() {
        super.onResume();
        if (Ring.title != null) startActivity(new Intent(this, AlarmScreen.class));
        if (Build.VERSION.SDK_INT >= 34
                && !getSystemService(android.app.NotificationManager.class).canUseFullScreenIntent()) {
            Toast.makeText(this, "Allow full-screen alarms for TimeFlow", Toast.LENGTH_LONG).show();
            startActivity(new Intent(android.provider.Settings.ACTION_MANAGE_APP_USE_FULL_SCREEN_INTENT,
                    Uri.parse("package:" + getPackageName())));
        }
    }

    @JavascriptInterface public void setAlarms(String json) {
        Alarms.replace(this, json);
    }

    @Override protected void onActivityResult(int req, int res, Intent data) {
        if (req != 1 || res != RESULT_OK || data == null) return;
        Uri uri = data.getData();
        try (InputStream in = getContentResolver().openInputStream(uri);
             OutputStream out = openFileOutput("song", MODE_PRIVATE)) {
            byte[] buf = new byte[8192];
            for (int n; (n = in.read(buf)) > 0; ) out.write(buf, 0, n);
            String name = "Song chosen";
            try (android.database.Cursor c = getContentResolver().query(uri,
                    new String[]{android.provider.OpenableColumns.DISPLAY_NAME}, null, null, null)) {
                if (c != null && c.moveToFirst()) name = c.getString(0);
            }
            getSharedPreferences("song", 0).edit().putString("name", name).apply();
            web.evaluateJavascript("render()", null);
            Toast.makeText(this, "Alarm song saved", Toast.LENGTH_SHORT).show();
        } catch (Exception e) {
            Toast.makeText(this, "Could not save that song", Toast.LENGTH_LONG).show();
        }
    }

    @Override public void onBackPressed() {
        if (web.canGoBack()) web.goBack(); else super.onBackPressed();
    }
}
