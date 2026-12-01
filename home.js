// Ana sayfa metinleri: telefonun diline göre (uygulamanın 14 dili); bilinmeyen dil → İngilizce.
// [başlık 1, başlık 2 (vurgulu), açıklama, düğme, uygulama içi tarayıcı ipucu, gizlilik, koşullar]
var H = {
  en: ['Your to-do list,', 'in real drawers', 'Build a dresser, open a drawer, tick your tasks. Notes, reminders, shared dressers, 7 materials and home screen widgets.', 'Get it on Google Play', 'Nothing happens? Tap ⋮ at the top right and choose “Open in browser”.', 'Privacy', 'Terms'],
  tr: ['Yapılacakların,', 'gerçek çekmecelerde', 'Şifonyerini kur, çekmeceyi aç, görevlerini işaretle. Notlar, hatırlatıcılar, ortak şifonyer, 7 malzeme ve ana ekran widget’ları.', 'Google Play’den indir', 'Açılmadı mı? Sağ üstteki ⋮ simgesine dokunup “Tarayıcıda aç”ı seç.', 'Gizlilik', 'Koşullar'],
  de: ['Deine To-do-Liste,', 'in echten Schubladen', 'Kommode bauen, Schublade öffnen, Aufgaben abhaken. Notizen, Erinnerungen, geteilte Kommoden, 7 Materialien und Widgets.', 'Bei Google Play laden', 'Nichts passiert? Tippe oben rechts auf ⋮ und wähle „Im Browser öffnen“.', 'Datenschutz', 'Nutzungsbedingungen'],
  es: ['Tu lista de tareas,', 'en cajones de verdad', 'Crea una cómoda, abre un cajón y marca tus tareas. Notas, recordatorios, cómodas compartidas, 7 materiales y widgets.', 'Descárgala en Google Play', '¿No pasa nada? Toca ⋮ arriba a la derecha y elige «Abrir en el navegador».', 'Privacidad', 'Condiciones'],
  fr: ['Votre to do list,', 'dans de vrais tiroirs', 'Créez une commode, ouvrez un tiroir, cochez vos tâches. Notes, rappels, commodes partagées, 7 matériaux et widgets.', 'Disponible sur Google Play', 'Rien ne se passe ? Touchez ⋮ en haut à droite puis « Ouvrir dans le navigateur ».', 'Confidentialité', 'Conditions'],
  it: ['La tua to do list,', 'in veri cassetti', 'Crea una cassettiera, apri un cassetto, spunta le attività. Note, promemoria, cassettiere condivise, 7 materiali e widget.', 'Scarica su Google Play', 'Non succede nulla? Tocca ⋮ in alto a destra e scegli «Apri nel browser».', 'Privacy', 'Termini'],
  pt: ['Sua lista de tarefas,', 'em gavetas de verdade', 'Monte uma cômoda, abra uma gaveta, marque suas tarefas. Notas, lembretes, cômodas compartilhadas, 7 materiais e widgets.', 'Baixe no Google Play', 'Nada aconteceu? Toque em ⋮ no canto superior direito e escolha “Abrir no navegador”.', 'Privacidade', 'Termos'],
  pl: ['Twoja lista zadań,', 'w prawdziwych szufladach', 'Zbuduj komodę, otwórz szufladę, odhaczaj zadania. Notatki, przypomnienia, wspólne komody, 7 materiałów i widżety.', 'Pobierz z Google Play', 'Nic się nie dzieje? Dotknij ⋮ w prawym górnym rogu i wybierz „Otwórz w przeglądarce”.', 'Prywatność', 'Warunki'],
  ru: ['Список дел', 'в настоящих ящиках', 'Соберите комод, откройте ящик, отмечайте задачи. Заметки, напоминания, общие комоды, 7 материалов и виджеты.', 'Скачать в Google Play', 'Ничего не происходит? Нажмите ⋮ справа вверху и выберите «Открыть в браузере».', 'Конфиденциальность', 'Условия'],
  az: ['Görüləcək işlərin', 'əsl siyirmələrdə', 'Komod qur, siyirməni aç, tapşırıqlarını işarələ. Qeydlər, xatırlatmalar, ortaq komodlar, 7 material və vidcetlər.', 'Google Play-dən yüklə', 'Açılmadı? Yuxarı sağdakı ⋮ işarəsinə toxun və “Brauzerdə aç”ı seç.', 'Məxfilik', 'Şərtlər'],
  id: ['To do list-mu,', 'di laci sungguhan', 'Buat lemari, buka laci, centang tugasmu. Catatan, pengingat, lemari bersama, 7 bahan, dan widget.', 'Unduh di Google Play', 'Tidak terjadi apa-apa? Ketuk ⋮ di kanan atas lalu pilih “Buka di browser”.', 'Privasi', 'Ketentuan'],
  ja: ['ToDoリストを', '本物の引き出しに', 'チェストを作って、引き出しを開けて、タスクにチェック。メモ、リマインダー、共有チェスト、7つの素材、ウィジェット。', 'Google Play で手に入れよう', '開かない場合は、右上の ⋮ から「ブラウザで開く」を選んでください。', 'プライバシー', '利用規約'],
  ko: ['할 일 목록을', '진짜 서랍에', '서랍장을 만들고, 서랍을 열고, 할 일을 체크하세요. 메모, 알림, 공유 서랍장, 7가지 소재, 위젯.', 'Google Play에서 받기', '열리지 않나요? 오른쪽 위 ⋮ 를 눌러 “브라우저에서 열기”를 선택하세요.', '개인정보', '약관'],
  'zh-Hant': ['待辦清單', '放進真的抽屜', '打造抽屜櫃、打開抽屜、勾選任務。筆記、提醒、共用抽屜櫃、7 種材質與小工具。', '在 Google Play 下載', '沒有反應？點右上角的 ⋮，選擇「在瀏覽器中開啟」。', '隱私權', '條款'],
};
var nav = (navigator.language || 'en').toLowerCase();
var lang = nav.indexOf('zh') === 0 ? 'zh-Hant' : (H[nav.slice(0, 2)] ? nav.slice(0, 2) : 'en');
var L = H[lang];
document.documentElement.lang = lang;
document.getElementById('h1a').textContent = L[0];
document.getElementById('h1b').textContent = L[1];
document.getElementById('lead').textContent = L[2];
document.getElementById('privacy').textContent = L[5];
document.getElementById('terms').textContent = L[6];
var btn = document.getElementById('get');
var url = storeUrl();
if (url) { btn.textContent = L[3]; btn.href = url; } else btn.style.display = 'none';
if (IN_APP && IS_ANDROID) document.getElementById('hint').textContent = L[4];
// Türkçe arayüz → Türkçe yasal sayfalar
if (lang === 'tr') {
  document.getElementById('privacy').href = 'https://legal.cozus.net/gizlilik.html';
  document.getElementById('terms').href = 'https://legal.cozus.net/kosullar.html';
}
