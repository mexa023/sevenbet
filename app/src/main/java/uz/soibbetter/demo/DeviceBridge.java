package uz.soibbetter.demo;

import android.app.Activity;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Intent;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;

/** Only exposed to the packaged, offline page. */
public final class DeviceBridge {
    private final Activity activity;
    private final WebView web;

    DeviceBridge(Activity activity, WebView web) {
        this.activity = activity;
        this.web = web;
    }

    @JavascriptInterface
    public void copyCoupon(String code) {
        if (code == null || !code.matches("[0-9]{1,12}")) return;
        activity.runOnUiThread(() -> {
            ClipboardManager clipboard = activity.getSystemService(ClipboardManager.class);
            clipboard.setPrimaryClip(ClipData.newPlainText("Sevenbet", code));
        });
    }

    @JavascriptInterface
    public void shareDemo() {
        activity.runOnUiThread(() -> {
            Intent share = new Intent(Intent.ACTION_SEND);
            share.setType("text/plain");
            share.putExtra(Intent.EXTRA_TEXT, "Sevenbet 1.4 · Oflayn demo · 16 ta mini-o‘yin");
            activity.startActivity(Intent.createChooser(share, "Sevenbet"));
        });
    }

    @JavascriptInterface
    public void clearDemoCache() {
        activity.runOnUiThread(() -> web.clearCache(true));
    }
}
