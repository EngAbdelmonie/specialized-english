// Service Worker — إنجليزي تخصصي (نسخة عبدالمنعم الشخصية)
// PWA: تخزين هيكل التطبيق للعمل دون اتصال + إشعارات التذكير عبر registration.showNotification.
// v26: إشعارات دفع (Web Push) من عامل المالك الخاص تصل حتى والمتصفح مغلق —
// المعالج أدناه يعرض نفس عنوان/نص التذكير الحالي، والضغط يفتح التطبيق.
// طلبات Gemini والمحتوى الحي (قاموس/BBC/YouTube) لا تُخزَّن في عامل الخدمة أبدًا — تمر مباشرة للشبكة.
// v35: وحدة تعمّق اختيارية «سلامة C1» داخل index.html نفسه — لا أصول جديدة.
// v36: صوت طبيعي (ذكاء اصطناعي) — ١٤ ملف sprite في audio/ تُجلب عند الحاجة
// وتُكاش في كاش صوت مستقل esp-audio-v1 محمي من حذف تحديثات التطبيق،
// فتعمل دون اتصال بعد أول جلب. غياب ملف (نشر مرحلي) = بديل فوري في التطبيق.
// v62: دفعة رتب 4201–4600 من «كلماتي الأساسية 5000» (المتاح 4600) داخل index.html،
// وصوتها الطبيعي في sprite إضافية (audio/sprite-103...) بنفس كاش الصوت.
// v61: «جهّز اجتماعي الحقيقي» داخل index.html، وصوته الطبيعي في sprite إضافية
// (audio/sprite-102...) بنفس كاش الصوت.
// v60: دفعة رتب 3801–4200 من «كلماتي الأساسية 5000» (المتاح 4200) داخل index.html،
// وصوتها الطبيعي في sprite إضافية (audio/sprite-96...) بنفس كاش الصوت.
// v59: «سطر يومي المهني» داخل index.html، وصوته الطبيعي في sprite إضافية
// (audio/sprite-94...) بنفس كاش الصوت.
// v58: وحدة تعمّق اختيارية «إنجليزية المحاسبة والمالية والبنوك» داخل index.html،
// وصوتها الطبيعي في sprite إضافية (audio/sprite-92...) بنفس كاش الصوت.
// v57: دفعة رتب 3401–3800 من «كلماتي الأساسية 5000» (المتاح 3800) داخل index.html،
// وصوتها الطبيعي في sprite إضافية (audio/sprite-85...) بنفس كاش الصوت.
// v56: وحدة تعمّق اختيارية «إنجليزية الطب والتمريض والصيدلة» داخل index.html،
// وصوتها الطبيعي في sprite إضافية (audio/sprite-83...) بنفس كاش الصوت.
// v55: دفعة رتب 3001–3400 من «كلماتي الأساسية 5000» (المتاح 3400) داخل index.html،
// وصوتها الطبيعي في sprite إضافية (audio/sprite-74...) بنفس كاش الصوت.
// v54: وحدة تعمّق اختيارية «إنجليزية خدمة العملاء والمبيعات» داخل index.html،
// وصوتها الطبيعي في sprite إضافية (audio/sprite-72...) بنفس كاش الصوت.
// v53: دفعة رتب 2601–3000 من «كلماتي الأساسية 5000» (المتاح 3000) داخل index.html،
// وصوتها الطبيعي في sprite إضافية (audio/sprite-65...) بنفس كاش الصوت.
// v52: إعادة تنظيم الواجهة لمسارين بارزين (عامة/متخصصة) + بنود بأيقونات داخل index.html،
// بلا صوت جديد — جمل الشاشة الجديدة بصوت التطبيق القائم وبديله الفوري.
// v50: وحدة تعمّق اختيارية «إنجليزية الهندسة» داخل index.html،
// وصوتها الطبيعي في sprite إضافية (audio/sprite-63...) بنفس كاش الصوت.
// v49: دفعة رتب 2201–2600 من «كلماتي الأساسية 5000» (المتاح 2600) داخل index.html،
// وصوتها الطبيعي في sprite إضافية (audio/sprite-56...) بنفس كاش الصوت.
// v48: دفعة رتب 1801–2200 من «كلماتي الأساسية 5000» (المتاح 2200) داخل index.html،
// وصوتها الطبيعي في sprite إضافية (audio/sprite-50...) بنفس كاش الصوت.
// v47: دفعة رتب 1401–1800 من «كلماتي الأساسية 5000» (المتاح 1800) داخل index.html،
// وصوتها الطبيعي في sprite إضافية (audio/sprite-44...) بنفس كاش الصوت.
// v46: دفعة رتب 1001–1400 من «كلماتي الأساسية 5000» (المتاح 1400) داخل index.html،
// وصوتها الطبيعي في sprite إضافية (audio/sprite-38...) بنفس كاش الصوت.
// v45: إكمال الشريحة الأولى من «كلماتي الأساسية 5000» (رتب 701–1000، المتاح 1000) داخل index.html،
// وصوتها الطبيعي في sprite إضافية (audio/sprite-34...) بنفس كاش الصوت.
// v44: «سلّم التلميح + ختام الجلسة الثلاثي» داخل index.html، بلا صوت جديد.
// v43: توسعة «كلماتي الأساسية 5000» مرحلة ثانية (رتب 301–700، المتاح 700) داخل index.html،
// وصوتها الطبيعي في sprite إضافية (audio/sprite-29...) بنفس كاش الصوت.
// v42: قسم «كلماتي الأساسية 5000» مرحلة أولى داخل index.html،
// وصوته الطبيعي في sprite إضافية (audio/sprite-25...) بنفس كاش الصوت.
// v41: قسم «أسئلة المقابلات الشخصية حسب التخصص والمجال» داخل index.html،
// وصوته الطبيعي في sprite إضافية (audio/sprite-21...) بنفس كاش الصوت.
// v40: «دقائق كلامي + إصلاح أخطائي» داخل index.html، بلا صوت جديد.
// v39: مسار المحادثة A1→C2 + التظليل داخل index.html،
// وصوت محادثة B1 الطبيعي في sprite إضافية (audio/sprite-20) بنفس كاش الصوت.
// v38: وحدة تعمّق اختيارية «منح ومقابلات أكاديمية» داخل index.html،
// وصوتها الطبيعي في sprite إضافية (audio/sprite-18...) بنفس كاش الصوت.
// v37: وحدتا تعمّق اختياريتان «سلامة C2» + «أعمال C1» داخل index.html،
// وصوتهما الطبيعي في sprite إضافية (audio/sprite-14...) بنفس كاش الصوت.
// (v33: آخر نسخة ناجحة من المحتوى الحي تُحفظ نصيًا في localStorage على الجهاز وحده بوسم تاريخ، لا هنا.)
var CACHE = 'esp-pwa-v63';
var AUDIO_CACHE = 'esp-audio-v1';
var CORE = [
  './',
  './index.html',
  './fonts/cairo-arabic.woff2',
  './fonts/cairo-latin.woff2',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) { return c.addAll(CORE); }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) { return (k === CACHE || k === AUDIO_CACHE) ? null : caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  // أي مصدر خارجي (Gemini، قاموس، BBC، YouTube...): شبكة مباشرة بلا تخزين وبلا تدخل
  if (url.origin !== self.location.origin) return;

  // تنقّل الصفحات: الشبكة أولًا (أحدث نسخة دائمًا)، وعند انقطاعها النسخة المخزنة
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put('./index.html', copy); });
        return res;
      }).catch(function () {
        return caches.match('./index.html', { ignoreSearch: true });
      })
    );
    return;
  }

  // ملفات الصوت المولّد (v36): كاش صوت مستقل، كاش-أولًا بلا إعادة جلب —
  // الملف بالهاش/الاسم ثابت المحتوى، وغيابه (نشر مرحلي) يرجع 404 فيسقط
  // التطبيق للبديل الحالي فورًا
  if (url.pathname.indexOf('/audio/') !== -1 && url.pathname.slice(-4) === '.mp3') {
    e.respondWith(
      caches.open(AUDIO_CACHE).then(function (c) {
        return c.match(req).then(function (hit) {
          if (hit) return hit;
          return fetch(req).then(function (res) {
            if (res && res.ok) c.put(req, res.clone());
            return res;
          });
        });
      })
    );
    return;
  }

  // الأصول الثابتة (أيقونات/مانيفست): الكاش أولًا مع تحديث في الخلفية
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function (hit) {
      var net = fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () { return hit; });
      return hit || net;
    })
  );
});

// زر «تحديث الآن» داخل التطبيق يطلب تفعيل النسخة المنتظرة فورًا
self.addEventListener('message', function (e) {
  if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting();
});

// الضغط على إشعار تذكير يفتح التطبيق أو يركّز نافذته
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
      for (var i = 0; i < list.length; i++) {
        if (list[i].url.indexOf(self.registration.scope) === 0) return list[i].focus();
      }
      return self.clients.openWindow(self.registration.scope);
    })
  );
});

// إشعار دفع وارد من عامل المالك الخاص (v26) — نفس عنوان/نص التذكير الحالي
self.addEventListener('push', function (e) {
  var title = '🎧 إنجليزي تخصصي — مراقبك يناديك';
  var body = 'وقت جلستك القصيرة: افتح خطة اليوم، أكمل تحدي اليوم، وحافظ على سلسلتك 🔥';
  try {
    if (e.data) {
      var d = e.data.json();
      if (d && d.title) title = d.title;
      if (d && d.body) body = d.body;
    }
  } catch (err) {}
  e.waitUntil(self.registration.showNotification(title, {
    body: body,
    dir: 'rtl',
    lang: 'ar',
    icon: './icons/icon-192.png',
    badge: './icons/icon-192.png',
    tag: 'esp-reminder'
  }));
});
