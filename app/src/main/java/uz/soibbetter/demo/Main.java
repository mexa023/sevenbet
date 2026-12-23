package uz.soibbetter.demo;
import android.app.Activity;
import android.webkit.*;
import android.os.Bundle;
import android.graphics.Color;
public class Main extends Activity {
 private WebView web;
 @Override public void onCreate(Bundle state){
  super.onCreate(state);
  web=new WebView(this);
  configureWebView();
  setContentView(web);
  web.loadUrl("file:///android_asset/index.html");
 }

 private void configureWebView(){
  web.setBackgroundColor(Color.parseColor("#053C35"));
  WebSettings s=web.getSettings();
  s.setJavaScriptEnabled(true);
  s.setDomStorageEnabled(true);
  s.setAllowFileAccess(false);
  s.setAllowContentAccess(false);
  s.setBlockNetworkLoads(true);
  s.setTextZoom(100);
  web.addJavascriptInterface(new DeviceBridge(this,web), "SevenDevice");
  web.setWebViewClient(new WebViewClient(){
   @Override public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest r){return true;}
  });
  web.setWebChromeClient(new WebChromeClient(){
   @Override public void onReceivedTitle(WebView v,String title){
    if(!"night".equals(title)&&!"day".equals(title))return;
    boolean day="day".equals(title);
    getWindow().getDecorView().setSystemUiVisibility(day?8208:0);
    getWindow().setStatusBarColor(Color.parseColor(day?"#FFFFFF":"#323134"));
    getWindow().setNavigationBarColor(Color.parseColor(day?"#EAF3F2":"#282728"));
   }
  });
 }
 @Override protected void onDestroy(){
  web.removeJavascriptInterface("SevenDevice");
  web.destroy();
  super.onDestroy();
 }
 @Override public void onBackPressed(){
  web.evaluateJavascript("typeof back==='function' && back()",result->{if(!"true".equals(result))moveTaskToBack(true);});
 }
}
