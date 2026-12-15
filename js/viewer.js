/*
 * صفحة العرض: تجمع بين المشهد ثلاثي الأبعاد ولوحة المهمة.
 *   ?task=p1|p2|p3|main|final   المهمة المطلوبة
 *   ?mode=ar   واقع معزّز: لا تُطلب الكاميرا إلا بعد أن يضغط المستخدم «شغّل الكاميرا».
 *   ?mode=3d   «عرض النموذج من دون كاميرا»: المشهد نفسه على خلفية ثابتة، بلا كاميرا.
 * لا تُلتقط صور، ولا تُحفظ إجابات أو بيانات؛ إطار الكاميرا يُعالَج في المتصفح فقط لتتبّع العلامة.
 */
(function () {
  'use strict';

  var AFRAME_AR_URL = 'https://cdn.jsdelivr.net/gh/AR-js-org/AR.js@3.4.5/aframe/build/aframe-ar.js';
  var CAMERA_PARAMS_URL = 'https://cdn.jsdelivr.net/gh/AR-js-org/AR.js@3.4.5/data/data/camera_para.dat';
  var PATTERN_URL = 'marker/daynight.patt';

  var params = new URLSearchParams(location.search);
  var taskId = params.get('task') || 'main';
  var mode = params.get('mode');
  var task = window.DayNightTasks[taskId] || window.DayNightTasks.main;

  var stage = document.getElementById('stage');
  var panel = document.getElementById('panel');
  var titleEl = document.getElementById('title');
  titleEl.textContent = task.title;
  document.title = task.title;

  function url(m) { return 'viewer.html?task=' + taskId + (m ? '&mode=' + m : ''); }

  // ---------- اختيار طريقة العرض ----------
  function showChooser() {
    document.body.classList.add('mode-choose');
    panel.innerHTML =
      '<div class="card">' +
      '<p class="lead">كيف تريد أن ترى النموذج؟</p>' +
      '<a class="btn primary big" href="' + url('ar') + '">الواقع المعزّز (بالكاميرا)</a>' +
      '<p class="note">تحتاج إلى <a href="marker.html">العلامة المطبوعة</a> أو إلى عرضها على جهاز آخر.</p>' +
      '<a class="btn big" href="' + url('3d') + '">عرض النموذج من دون كاميرا</a>' +
      '</div>';
  }

  // ---------- وضع الواقع المعزّز ----------
  function showArIntro() {
    document.body.classList.add('mode-ar-intro');
    panel.innerHTML =
      '<div class="card">' +
      '<p class="lead">الواقع المعزّز</p>' +
      '<ol class="steps">' +
      '<li>جهّز <a href="marker.html">العلامة</a>: مطبوعة على ورقة، أو على شاشة جهاز آخر.</li>' +
      '<li>اضغط <b>«شغّل الكاميرا»</b> ثم اسمح للمتصفح باستعمال الكاميرا.</li>' +
      '<li>وجّه الكاميرا إلى العلامة، واجعلها في النصف العلوي من الشاشة، فتظهر الشمس والأرض فوقها.</li>' +
      '</ol>' +
      '<button class="btn primary big" id="startCam" type="button">شغّل الكاميرا</button>' +
      '<p id="camMsg" class="fb-box no" hidden></p>' +
      '<a class="btn" href="' + url('3d') + '">عرض النموذج من دون كاميرا</a>' +
      '<p class="note">لا نلتقط صورًا ولا نحفظ أي شيء من الكاميرا.</p>' +
      '</div>';
    document.getElementById('startCam').addEventListener('click', requestCamera);
  }

  function cameraFailed(reason) {
    var box = document.getElementById('camMsg');
    box.hidden = false;
    box.innerHTML = reason + '<br>لا بأس! اضغط <b>«عرض النموذج من دون كاميرا»</b> وأكمل النشاط نفسه.';
  }

  function requestCamera() {
    var btn = document.getElementById('startCam');
    btn.disabled = true;
    if (!window.isSecureContext || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      cameraFailed('هذا المتصفح لا يسمح بالكاميرا هنا (يلزم رابط يبدأ بـ https).');
      btn.disabled = false;
      return;
    }
    // نطلب الإذن أولًا لنعرف النتيجة بوضوح، ثم نغلق الكاميرا فورًا؛ مكتبة AR.js تفتحها من جديد دون سؤال آخر.
    navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' } }, audio: false })
      .then(function (stream) {
        stream.getTracks().forEach(function (t) { t.stop(); });
        return loadScript(AFRAME_AR_URL);
      })
      .then(buildArScene)
      .catch(function (err) {
        btn.disabled = false;
        if (err && (err.name === 'NotAllowedError' || err.name === 'SecurityError')) {
          cameraFailed('لم يُسمح باستعمال الكاميرا.');
        } else if (err && (err.name === 'NotFoundError' || err.name === 'OverconstrainedError')) {
          cameraFailed('لم نجد كاميرا في هذا الجهاز.');
        } else if (err && err.type === 'script') {
          cameraFailed('تعذّر تحميل مكتبة الواقع المعزّز. تأكّد من الاتصال بالإنترنت.');
        } else {
          cameraFailed('تعذّر تشغيل الكاميرا.');
        }
      });
  }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      if (document.querySelector('script[src="' + src + '"]')) { resolve(); return; }
      var s = document.createElement('script');
      s.src = src;
      s.onload = function () { resolve(); };
      s.onerror = function () { reject({ type: 'script' }); };
      document.head.appendChild(s);
    });
  }

  function buildArScene() {
    document.body.classList.remove('mode-ar-intro');
    document.body.classList.add('mode-ar');
    document.documentElement.classList.add('ar-on');
    stage.innerHTML =
      '<a-scene embedded vr-mode-ui="enabled: false" renderer="antialias: true; logarithmicDepthBuffer: true" ' +
      'arjs="sourceType: webcam; debugUIEnabled: false; detectionMode: mono; patternRatio: 0.5; cameraParametersUrl: ' + CAMERA_PARAMS_URL + '">' +
      '<a-marker id="marker" type="pattern" url="' + PATTERN_URL + '" smooth="true" smoothCount="6" smoothTolerance="0.01" smoothThreshold="3" emitevents="true">' +
      '<a-entity id="modelRoot" position="0.16 0.4 0" scale="0.5 0.5 0.5"></a-entity>' +
      '</a-marker>' +
      '<a-entity camera></a-entity>' +
      '</a-scene>' +
      '<div id="trackChip" class="chip">وجّه الكاميرا إلى العلامة (في أعلى الشاشة)</div>';
    var scene = stage.querySelector('a-scene');
    var chip = document.getElementById('trackChip');
    var marker = stage.querySelector('#marker');
    marker.addEventListener('markerFound', function () { chip.textContent = 'النموذج ظاهر ✔'; chip.classList.add('found'); });
    marker.addEventListener('markerLost', function () { chip.textContent = 'وجّه الكاميرا إلى العلامة (في أعلى الشاشة)'; chip.classList.remove('found'); });
    window.addEventListener('camera-error', function () { location.href = url('3d'); });
    onSceneReady(scene, function () { fixArProjection(scene); });
    onSceneReady(scene, function () { startTask(window.DayNightModel.build(stage.querySelector('#modelRoot'))); });
  }

  // ---------- وضع العرض من دون كاميرا ----------
  function build3dScene() {
    document.body.classList.add('mode-3d');
    stage.innerHTML =
      '<a-scene embedded vr-mode-ui="enabled: false" renderer="antialias: true" background="color: #0b1430">' +
      '<a-entity id="orbit" position="0 0.62 0"><a-entity id="modelRoot" position="0.22 0 0"></a-entity></a-entity>' +
      '<a-entity id="cam" camera="fov: 50" rotation="-52 0 0" look-controls="enabled: false" wasd-controls="enabled: false"></a-entity>' +
      '</a-scene>' +
      '<div class="chip found">عرض النموذج من دون كاميرا — اسحب لتغيّر زاوية النظر</div>';
    var scene = stage.querySelector('a-scene');
    onSceneReady(scene, function () {
      fitCamera(stage.querySelector('#cam'));
      window.addEventListener('resize', function () { fitCamera(stage.querySelector('#cam')); });
      enableDragToOrbit(stage, stage.querySelector('#orbit'));
      startTask(window.DayNightModel.build(stage.querySelector('#modelRoot')));
    });
  }

  // نبعد الكاميرا بحسب نسبة عرض الشاشة إلى ارتفاعها، حتى تظهر الشمس والأرض كاملتين على الهاتف العمودي.
  function fitCamera(cam) {
    var aspect = stage.clientWidth / Math.max(1, stage.clientHeight);
    var halfWidthNeeded = 1.55;
    var halfHFov = Math.atan(Math.tan(25 * Math.PI / 180) * aspect);
    var dist = Math.max(2.9, halfWidthNeeded / Math.tan(halfHFov));
    var pitch = 52 * Math.PI / 180;
    cam.object3D.position.set(0, 0.62 + dist * Math.sin(pitch), dist * Math.cos(pitch));
  }

  // السحب يغيّر زاوية نظرنا إلى المشهد كله (الشمس والأرض معًا)، فلا يُفهم منه أن الشمس تتحرك.
  function enableDragToOrbit(area, orbit) {
    var dragging = false, lastX = 0, lastY = 0, yaw = 0, pitch = 0;
    area.addEventListener('pointerdown', function (e) { dragging = true; lastX = e.clientX; lastY = e.clientY; });
    window.addEventListener('pointerup', function () { dragging = false; });
    area.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      yaw = Math.max(-70, Math.min(70, yaw + (e.clientX - lastX) * 0.4));
      pitch = Math.max(-10, Math.min(40, pitch + (e.clientY - lastY) * 0.3));
      lastX = e.clientX; lastY = e.clientY;
      orbit.object3D.rotation.set(pitch * Math.PI / 180, yaw * Math.PI / 180, 0);
    });
  }

  // يحسب AR.js الإسقاط على صورة كشف أفقية 640×480، بينما تُعرض الصورة على الهاتف عمودية
  // ومقصوصة لتملأ الشاشة؛ فتظهر الكرة مضغوطة. هنا نحوّل الإسقاط إلى أبعاد الشاشة الفعلية
  // (حجم عرض الفيديو وحجم لوحة الرسم) قبل كل رسم، لتبقى الأرض كروية في الوضعين.
  function fixArProjection(scene) {
    var raw = null, written = null;
    scene.object3D.onBeforeRender = function (renderer, s, cam) {
      var video = document.querySelector('video');
      if (!video || !video.videoWidth || !cam || !cam.projectionMatrix) return;
      var e = cam.projectionMatrix.elements;
      if (!written || e[0] !== written[0] || e[5] !== written[1]) raw = [e[0], e[5]];
      var dw = video.clientWidth, dh = video.clientHeight;          // حجم الفيديو المعروض
      var cw = scene.canvas.clientWidth, ch = scene.canvas.clientHeight; // حجم لوحة الرسم
      if (!dw || !dh || !cw || !ch) return;
      var portrait = video.videoWidth <= video.videoHeight;
      // البعد البؤري بوحدات بكسل العرض
      var fx = portrait ? raw[0] * 320 * dh / 480 : raw[0] * dw / 2;
      var fy = raw[1] * dh / 2;
      e[0] = fx / (cw / 2);
      e[5] = fy / (ch / 2);
      written = [e[0], e[5]];
    };
  }

  function onSceneReady(scene, fn) {
    if (scene.hasLoaded) fn(); else scene.addEventListener('loaded', fn);
  }

  // ---------- مشغّل المهمة ----------
  function startTask(model) {
    var answers = {};
    var i = 0;

    function renderArt(container) {
      container.querySelectorAll('[data-art]').forEach(function (d) {
        var fn = window.Art && window.Art[d.dataset.art];
        if (fn) d.innerHTML = fn();
      });
    }

    function next() { i += 1; run(); }

    function run() {
      var step = task.steps[i];
      if (step.setup) step.setup(model);
      var counter = '<p class="qnum">الخطوة ' + window.arNum(i + 1) + ' من ' + window.arNum(task.steps.length) + '</p>';

      if (step.type === 'info') {
        panel.innerHTML = '<div class="card">' + counter + step.html + '<button class="btn primary" id="nx" type="button">التالي</button></div>';
        renderArt(panel);
        document.getElementById('nx').onclick = next;
      } else if (step.type === 'choice') {
        renderChoice(step, counter);
      } else if (step.type === 'predict') {
        panel.innerHTML = '<div class="card">' + counter + '<h2 class="q">' + step.q + '</h2><div class="opts">' +
          step.options.map(function (o, k) { return '<button class="opt" data-k="' + k + '" type="button"><span class="opt-t">' + o.t + '</span></button>'; }).join('') +
          '</div><button class="btn primary" id="nx" type="button" disabled>ثبّت إجابتي</button></div>';
        var chosen = null;
        panel.querySelectorAll('.opt').forEach(function (b) {
          b.onclick = function () {
            chosen = step.options[+b.dataset.k].value;
            panel.querySelectorAll('.opt').forEach(function (x) { x.classList.toggle('chosen', x === b); });
            document.getElementById('nx').disabled = false;
          };
        });
        document.getElementById('nx').onclick = function () { answers[step.key] = chosen; next(); };
      } else if (step.type === 'action') {
        panel.innerHTML = '<div class="card">' + counter + step.html + '<button class="btn primary big" id="act" type="button">' + step.button + '</button></div>';
        document.getElementById('act').onclick = function () {
          this.disabled = true;
          this.textContent = 'الأرض تدور…';
          step.run(model).then(next);
        };
      } else if (step.type === 'reveal') {
        panel.innerHTML = '<div class="card">' + counter + step.render(answers, model) + '<button class="btn primary" id="nx" type="button">التالي</button></div>';
        document.getElementById('nx').onclick = next;
      } else if (step.type === 'done') {
        renderDone();
      }
    }

    // سؤال بتغذية راجعة: محاولتان افتراضيًا (تلميح بعد الخطأ الأول)، أو محاولة واحدة بتفسير لكل خيار.
    function renderChoice(step, counter) {
      var tries = step.tries || 2;
      var used = 0;
      panel.innerHTML = '<div class="card">' + counter + '<h2 class="q">' + step.q + '</h2><div class="opts">' +
        step.options.map(function (o, k) { return '<button class="opt" data-k="' + k + '" type="button"><span class="opt-t">' + o.t + '</span></button>'; }).join('') +
        '</div><div id="fb" class="fb-box" hidden></div><button class="btn primary" id="nx" type="button" hidden>التالي</button></div>';
      var fb = document.getElementById('fb');
      var nx = document.getElementById('nx');
      var buttons = panel.querySelectorAll('.opt');
      function finish() { buttons.forEach(function (b) { b.disabled = true; }); nx.hidden = false; }
      buttons.forEach(function (b) {
        b.onclick = function () {
          var o = step.options[+b.dataset.k];
          used += 1;
          fb.hidden = false;
          if (o.ok) {
            b.classList.add('right');
            fb.className = 'fb-box ok';
            fb.innerHTML = '✔ ' + (o.fb || step.right);
            finish();
          } else {
            b.classList.add('wrong');
            b.disabled = true;
            fb.className = 'fb-box no';
            if (used < tries && step.hint) {
              fb.innerHTML = 'ليس بعد. ' + step.hint + ' حاول مرة أخرى.';
            } else {
              fb.innerHTML = '✘ ' + (o.fb || step.explain);
              buttons.forEach(function (x) { if (step.options[+x.dataset.k].ok) x.classList.add('right'); });
              finish();
            }
          }
        };
      });
      nx.onclick = next;
    }

    function renderDone() {
      var links = '';
      if (task.checkUrl) links += '<a class="btn primary big" href="' + task.checkUrl + '">ابدأ تقويم المسار</a>';
      if (task.nextUrl) links += '<a class="btn primary big" href="' + task.nextUrl + (mode ? '&mode=' + mode : '') + '">' + task.nextLabel + '</a>';
      links += '<a class="btn" href="' + url(mode) + '">أعد النشاط</a>';
      if (taskId === 'final' || taskId === 'main') {
        links += '<a class="btn" href="viewer.html?task=main' + (mode ? '&mode=' + mode : '') + '">ارجع إلى تدريب النشاط الرئيس</a>';
      } else {
        links += '<a class="btn" href="viewer.html?task=main">انتقل إلى النشاط الرئيس</a>';
      }
      links += '<a class="btn" href="index.html">الصفحة الرئيسة</a>';
      panel.innerHTML = '<div class="card"><p class="lead">أنهيت ' + task.backLabel + '.</p><div class="link-grid">' + links + '</div></div>';
    }

    run();
  }

  if (mode === 'ar') showArIntro();
  else if (mode === '3d') build3dScene();
  else showChooser();
})();
