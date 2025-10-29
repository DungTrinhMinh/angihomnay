package com.example.angihomnay;

import androidx.appcompat.app.AppCompatActivity;
import android.os.Bundle;
import android.os.Build;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.webkit.WebSettings;
import android.webkit.WebChromeClient;
import android.webkit.ConsoleMessage;
import android.webkit.WebResourceRequest;
import android.content.Intent;
import android.net.Uri;

public class MainActivity extends AppCompatActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_main);

        WebView webView = findViewById(R.id.webView);

        // 1) Bật javascript
        WebSettings webSettings = webView.getSettings();
        webSettings.setJavaScriptEnabled(true);

        // 2) Bật DOM storage (localStorage)
        webSettings.setDomStorageEnabled(true);

        // 3) Cho phép truy cập file (cần khi load từ assets và nếu JS tải tài nguyên)
        webSettings.setAllowFileAccess(true);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.JELLY_BEAN) {
            webSettings.setAllowFileAccessFromFileURLs(true);
            webSettings.setAllowUniversalAccessFromFileURLs(true);
        }

        // 4) Bật debug console để dễ debug JS (tắt trên production nếu muốn)
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.KITKAT) {
            WebView.setWebContentsDebuggingEnabled(true);
        }

        // 5) WebChromeClient để hỗ trợ window.open, alert, console, v.v.
        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onConsoleMessage(ConsoleMessage consoleMessage) {
                // In logcat để bạn dễ xem lỗi JS
                android.util.Log.d("WebViewJS", consoleMessage.message() + " -- from line "
                        + consoleMessage.lineNumber() + " of "
                        + consoleMessage.sourceId());
                return true;
            }
        });

        // 6) WebViewClient để xử lý link ngoài (mở trình duyệt khi có http/https)
        webView.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                String scheme = uri.getScheme();
                if ("http".equalsIgnoreCase(scheme) || "https".equalsIgnoreCase(scheme)) {
                    // Mở link bên ngoài bằng Intent (trình duyệt)
                    Intent intent = new Intent(Intent.ACTION_VIEW, uri);
                    startActivity(intent);
                    return true; // chúng ta đã xử lý
                }
                return false; // để WebView load nội bộ
            }
        });

        // Cuối cùng load file index.html trong assets
        webView.loadUrl("file:///android_asset/index.html");
    }
}
