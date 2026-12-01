// drawify.cozus.net/play → doğrudan mağaza (Instagram story / biyografi bağlantısı için). Android'de Play Store
// uygulaması intent:// ile hemen açılır (uygulama içi tarayıcılar düz play.google.com'u Play Store'a aktaramıyor);
// engellenirse sayfadaki düğme kalır. get.js'teki storeUrl() kullanılır.
var to = storeUrl() || PLAY_WEB;
var btn = document.getElementById('go');
btn.href = to;
var tr = (navigator.language || '').toLowerCase().indexOf('tr') === 0;
btn.textContent = tr ? 'Google Play’de aç' : 'Open in Google Play';
document.getElementById('hint').textContent = IN_APP && IS_ANDROID
  ? (tr ? 'Açılmadı mı? Sağ üstteki ⋮ simgesine dokunup “Tarayıcıda aç”ı seç.' : 'Nothing happened? Tap ⋮ at the top right and choose “Open in browser”.')
  : '';
location.replace(to);
