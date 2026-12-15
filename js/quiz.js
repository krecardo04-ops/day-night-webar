/*
 * محرّك الأسئلة:
 *  - وضع «تشخيصي» (test.html): لا تغذية راجعة أثناء الاختبار، ثم نتيجة وتوجيه إلى مسار ومراجعة لكل سؤال.
 *  - وضع «تقويم مسار» (check.html?path=N): تغذية راجعة فورية بعد كل سؤال.
 * لا يُحفظ أي شيء: لا أسماء، ولا تخزين محلي، ولا إرسال إلى خادم. الإجابات تبقى في ذاكرة الصفحة وتُمحى عند إغلاقها.
 */
(function () {
  'use strict';

  var PATHS = {
    1: { name: 'المسار الأول: أين يصل الضوء؟', task: 'p1', color: '#e0782a' },
    2: { name: 'المسار الثاني: أين تقع العلامة؟', task: 'p2', color: '#2a7fd4' },
    3: { name: 'المسار الثالث: ماذا سيتغيّر؟', task: 'p3', color: '#7b3fb5' }
  };

  // عتبات التوجيه بالنسبة المئوية كما في التكليف:
  // أقل من 25% ← الأول، من 25% إلى 75% شاملًا الحدّين ← الثاني، أكثر من 75% ← الثالث.
  // بالدرجة من 20: 0–4 ← الأول، 5–15 ← الثاني، 16–20 ← الثالث.
  function pathForScore(correctOutOf20) {
    var percent = correctOutOf20 * 5;
    if (percent < 25) return 1;
    if (percent <= 75) return 2;
    return 3;
  }

  var AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
  function ar(num) { return String(num).replace(/[0-9]/g, function (d) { return AR_DIGITS[+d]; }); }

  function $(sel) { return document.querySelector(sel); }

  function optionHtml(o, i) {
    return '<button class="opt' + (o.img ? ' has-img' : '') + '" data-i="' + i + '" type="button">' +
      (o.img ? '<span class="opt-img">' + o.img + '</span>' : '') +
      '<span class="opt-t">' + o.t + '</span></button>';
  }

  // ===================== الاختبار التشخيصي =====================
  function runDiagnostic(root) {
    var data = window.QuizData;
    var items = data.DIAGNOSTIC;
    var answers = new Array(items.length).fill(null);
    var index = 0;

    function start() {
      root.innerHTML =
        '<section class="card">' +
        '<h1>الاختبار التشخيصي</h1>' +
        '<p class="lead">قبل أن نبدأ درس «الليل والنهار» نريد أن نعرف ما تعرفه الآن.</p>' +
        '<ul class="steps">' +
        '<li>في الاختبار <b>٢٠ سؤالًا</b>.</li>' +
        '<li>اقرأ السؤال، وانظر إلى الصورة، ثم <b>اضغط إجابة واحدة</b>.</li>' +
        '<li>اضغط <b>«التالي»</b> لتنتقل إلى السؤال الذي بعده.</li>' +
        '<li>في النهاية اضغط <b>«أنهيت الاختبار»</b> لترى نتيجتك ومسارك.</li>' +
        '</ul>' +
        '<p class="note">لا نطلب اسمك، ولا نحفظ إجاباتك.</p>' +
        '<button class="btn primary big" id="go" type="button">ابدأ الاختبار</button>' +
        '</section>';
      $('#go').addEventListener('click', function () { index = 0; show(); });
    }

    function show() {
      var it = items[index];
      root.innerHTML =
        '<section class="card quiz">' +
        '<div class="progress"><span style="width:' + ((index + 1) / items.length * 100) + '%"></span></div>' +
        '<p class="qnum">السؤال ' + ar(index + 1) + ' من ' + ar(items.length) + '</p>' +
        '<h2 class="q">' + it.q + '</h2>' +
        (it.img ? '<div class="q-img">' + it.img + '</div>' : '') +
        '<div class="opts">' + it.options.map(optionHtml).join('') + '</div>' +
        '<div class="nav-row">' +
        '<button class="btn" id="prev" type="button"' + (index === 0 ? ' disabled' : '') + '>السابق</button>' +
        '<button class="btn primary" id="next" type="button" disabled>' + (index === items.length - 1 ? 'أنهيت الاختبار' : 'التالي') + '</button>' +
        '</div></section>';
      var buttons = root.querySelectorAll('.opt');
      function mark() {
        buttons.forEach(function (b) { b.classList.toggle('chosen', +b.dataset.i === answers[index]); });
        $('#next').disabled = answers[index] === null;
      }
      buttons.forEach(function (b) {
        b.addEventListener('click', function () { answers[index] = +b.dataset.i; mark(); });
      });
      mark();
      $('#prev').addEventListener('click', function () { index -= 1; show(); });
      $('#next').addEventListener('click', function () {
        if (index < items.length - 1) { index += 1; show(); } else { result(); }
      });
      window.scrollTo(0, 0);
    }

    function result() {
      var correct = 0;
      var bySub = {};
      items.forEach(function (it, i) {
        var ok = answers[i] === it.answer;
        if (ok) correct += 1;
        bySub[it.sub] = bySub[it.sub] || { ok: 0, total: 0, nums: [] };
        bySub[it.sub].total += 1;
        bySub[it.sub].nums.push(it.n);
        if (ok) bySub[it.sub].ok += 1;
      });
      var path = pathForScore(correct);
      var p = PATHS[path];

      var skillRows = data.SKILLS.map(function (s) {
        return s.subs.map(function (sub, k) {
          var r = bySub[sub.id];
          var full = r.ok === r.total;
          return '<tr>' + (k === 0 ? '<td rowspan="' + s.subs.length + '">' + s.name + '</td>' : '') +
            '<td>' + sub.name + '</td><td>' + r.nums.map(ar).join('، ') + '</td>' +
            '<td class="' + (full ? 'ok' : 'no') + '">' + ar(r.ok) + ' من ' + ar(r.total) + '</td></tr>';
        }).join('');
      }).join('');

      var review = items.map(function (it, i) {
        var ok = answers[i] === it.answer;
        return '<li class="' + (ok ? 'ok' : 'no') + '"><b>س' + ar(it.n) + ':</b> ' + (ok ? '✔ صحيحة' : '✘ غير صحيحة') +
          ' — الإجابة الصحيحة: «' + it.options[it.answer].t + '». ' + it.fb + '</li>';
      }).join('');

      root.innerHTML =
        '<section class="card result-card" style="border-color:' + p.color + '">' +
        '<h1>نتيجتك</h1>' +
        '<p class="big-score">' + ar(correct) + ' من ٢٠</p>' +
        '<p class="sub-score">الدرجة: ' + ar(correct * 5) + ' من ١٠٠ (' + ar(correct * 5) + '٪)</p>' +
        '<div class="path-badge" style="background:' + p.color + '">مسارك: ' + p.name + '</div>' +
        '<ol class="steps">' +
        '<li>ارجع إلى الكتاب، إلى صفحة <b>«الاختبار التشخيصي»</b>.</li>' +
        '<li>اضغط زر <b>' + p.name + '</b>.</li>' +
        '<li>أو اضغط هنا لتبدأ نشاط مسارك مباشرة:</li>' +
        '</ol>' +
        '<a class="btn primary big" href="viewer.html?task=' + p.task + '">ابدأ نشاط مسارك</a>' +
        '<p class="note">التوجيه إلى صفحة المسار في الكتاب يكون بالضغط على الزر بنفسك.</p>' +
        '</section>' +
        '<section class="card"><h2>مهاراتك</h2>' +
        '<table class="skills"><thead><tr><th>المهارة السابقة</th><th>المهارة الفرعية</th><th>الأسئلة</th><th>إجاباتك الصحيحة</th></tr></thead><tbody>' + skillRows + '</tbody></table></section>' +
        '<section class="card"><h2>راجع إجاباتك</h2><ul class="review">' + review + '</ul>' +
        '<button class="btn" id="again" type="button">أعد الاختبار</button></section>';
      $('#again').addEventListener('click', function () { answers.fill(null); start(); });
      window.scrollTo(0, 0);
    }

    start();
  }

  // ===================== تقويم المسار =====================
  function runCheck(root, pathNo) {
    var set = window.QuizData.CHECKS[pathNo];
    if (!set) { root.innerHTML = '<section class="card"><p>لم نجد هذا التقويم.</p></section>'; return; }
    var index = 0, score = 0, attemptsLocked = false;

    function show() {
      var it = set.items[index];
      attemptsLocked = false;
      root.innerHTML =
        '<section class="card quiz">' +
        '<h1 class="small">' + set.title + '</h1>' +
        '<p class="qnum">السؤال ' + ar(index + 1) + ' من ' + ar(set.items.length) + '</p>' +
        '<h2 class="q">' + it.q + '</h2>' +
        (it.img ? '<div class="q-img">' + it.img + '</div>' : '') +
        '<div class="opts">' + it.options.map(optionHtml).join('') + '</div>' +
        '<div id="fb" class="fb-box" hidden></div>' +
        '<div class="nav-row"><button class="btn primary" id="next" type="button" hidden>' + (index === set.items.length - 1 ? 'شاهد نتيجتك' : 'التالي') + '</button></div>' +
        '</section>';
      root.querySelectorAll('.opt').forEach(function (b) {
        b.addEventListener('click', function () {
          if (attemptsLocked) return;
          attemptsLocked = true;
          var i = +b.dataset.i;
          var ok = i === it.answer;
          if (ok) score += 1;
          b.classList.add(ok ? 'right' : 'wrong');
          root.querySelectorAll('.opt')[it.answer].classList.add('right');
          var box = $('#fb');
          box.hidden = false;
          box.className = 'fb-box ' + (ok ? 'ok' : 'no');
          box.innerHTML = (ok ? '✔ ' : '✘ ') + it.fb[i];
          $('#next').hidden = false;
        });
      });
      $('#next').addEventListener('click', function () {
        if (index < set.items.length - 1) { index += 1; show(); } else { done(); }
      });
      window.scrollTo(0, 0);
    }

    function done() {
      var all = score === set.items.length;
      var enough = score >= set.items.length - 1;
      var msg = all ? 'ممتاز! أجبت عن كل الأسئلة بشكل صحيح.'
        : enough ? 'أحسنت! أنت قريب جدًّا. راجع السؤال الذي أخطأت فيه.'
          : 'تحتاج إلى تدريب أكثر. ارجع إلى نشاط المسار ثم أعد التقويم.';
      var task = { 1: 'p1', 2: 'p2', 3: 'p3' }[pathNo];
      root.innerHTML =
        '<section class="card result-card">' +
        '<h1>' + set.title + '</h1>' +
        '<p class="big-score">' + ar(score) + ' من ' + ar(set.items.length) + '</p>' +
        '<p class="fb-box ' + (enough ? 'ok' : 'no') + '">' + msg + '</p>' +
        '<div class="link-grid">' +
        (enough ? '<a class="btn primary big" href="viewer.html?task=main">انتقل إلى النشاط الرئيس</a>' : '') +
        '<a class="btn big" href="viewer.html?task=' + task + '">ارجع إلى نشاط المسار</a>' +
        '<a class="btn" href="check.html?path=' + pathNo + '">أعد التقويم</a>' +
        '<a class="btn" href="index.html#paths">اختر مسارًا آخر</a>' +
        '</div></section>';
      window.scrollTo(0, 0);
    }

    show();
  }

  window.Quiz = { runDiagnostic: runDiagnostic, runCheck: runCheck, pathForScore: pathForScore, PATHS: PATHS };
})();
