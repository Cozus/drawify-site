// Drawify mağaza bağlantısı: cihaza göre doğru mağaza. Android'de Play Store uygulamasını doğrudan açan intent://
// kullanılır — Instagram / Facebook gibi uygulama içi tarayıcılar düz play.google.com bağlantısını Play Store'a
// aktaramayıp boş kalıyor. intent açılamazsa tarayıcı browser_fallback_url'e (web sayfası) gider.
// Hem ana sayfa (index.html) hem davet sayfası (j.html → join.js) kullanır.
var PKG = 'com.cozus.drawify';
var PLAY_WEB = 'https://play.google.com/store/apps/details?id=' + PKG;
var PLAY_INTENT = 'intent://details?id=' + PKG + '#Intent;scheme=market;package=com.android.vending;S.browser_fallback_url=' + encodeURIComponent(PLAY_WEB) + ';end';
// App Store kimliği gelince doldurulur; o zamana kadar iPhone'da mağaza düğmesi gizli (Apple 2.3.10)
var APP_STORE_URL = '';
var UA = navigator.userAgent || '';
var IS_ANDROID = /Android/i.test(UA);
var IS_APPLE = /iPhone|iPad|iPod/.test(UA) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
var IN_APP = /Instagram|FBAN|FBAV|FB_IAB|Line\/|TikTok|Twitter|Snapchat/i.test(UA);
function storeUrl() {
  if (IS_APPLE) return APP_STORE_URL;
  return IS_ANDROID ? PLAY_INTENT : PLAY_WEB;
}
