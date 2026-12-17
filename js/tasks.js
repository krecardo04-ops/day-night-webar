/*
 * مهام النموذج لكل مسار وللنشاط الرئيس وتقويمه النهائي.
 * المحرّك نفسه يُعاد استخدامه، لكن كل مهمة تختلف في المطلوب والتلميحات والتقويم:
 *   p1  المسار الأول: أين يصل الضوء؟  (نموذج ثابت + مثال + تلميح عند الخطأ)
 *   p2  المسار الثاني: أين تقع العلامة؟ (وضعيتان محددتان + تغذية راجعة تذكر موضع العلامة)
 *   p3  المسار الثالث: ماذا سيتغيّر؟ (توقّع قبل الدوران + فحص تفسير خاطئ + تلميحات أقل)
 *   main النشاط الرئيس: توقّع، دوّر، تحقّق (تدريب)
 *   final التقويم النهائي للهدف في وضعية جديدة، يُصحَّح بأربعة عناصر.
 *
 * حالة الموقع (ليل/نهار) تُحسب من النموذج نفسه (siteIsDay) لا من نص ثابت،
 * فتبقى التغذية الراجعة مطابقة لما يراه التلميذ.
 */
(function () {
  'use strict';

  var COLORS = {
    red: '#e53935', blue: '#1e66f5', green: '#22a447',
    orange: '#f28c28', purple: '#8e44ad'
  };

  function dot(color, name) {
    return '<span class="site-dot" style="background:' + color + '"></span>' + name;
  }

  var LIT_LABEL = ['#ffe9a8', '#5a4200'];
  var LETTER_A = ['#ffffff', '#1b2a4a'];

  var AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
  function arNum(x) { return String(x).replace(/[0-9]/g, function (d) { return AR_DIGITS[+d]; }); }
  window.arNum = arNum;

  var TASKS = {};

  TASKS.p1 = {
    title: 'المسار الأول: أين يصل الضوء؟',
    backLabel: 'المسار الأول',
    checkUrl: 'check.html?path=1',
    steps: [
      {
        type: 'info',
        setup: function (m) { m.setSpin(0); m.clearSites(); m.clearLabels(); },
        html: '<p><b>مثال:</b> انظر إلى الكرة والمصباح في الصورة.</p>' +
          '<div class="mini-art" data-art="exampleLampBall"></div>' +
          '<p>الضوء يخرج من المصباح ويصل إلى جهة الكرة التي تواجهه، فتصير مضيئة. الجهة الأخرى لا يصلها الضوء، فتبقى مظلمة.</p>' +
          '<p>الآن انظر إلى النموذج: الشمس الصفراء ثابتة، والأرض أمامها.</p>'
      },
      {
        type: 'choice',
        setup: function (m) {
          m.clearLabels();
          m.addLabel('الحمراء', COLORS.red, '#ffffff', -0.66, 0.5, 0);
          m.addLabel('الزرقاء', COLORS.blue, '#ffffff', 0.66, 0.5, 0);
        },
        q: 'على الأرض جهتان: الجهة الحمراء والجهة الزرقاء. أيُّ جهةٍ مضيئة؟',
        options: [
          { t: 'الجهة الزرقاء', ok: false },
          { t: 'الجهة الحمراء', ok: true }
        ],
        hint: 'تلميح: ابحث عن الجهة التي تنظر إلى الشمس الصفراء. الأسهم تبيّن طريق الضوء.',
        right: 'أحسنت! الجهة الحمراء تواجه الشمس، فيصلها ضوء الشمس وتكون مضيئة.',
        explain: 'الجهة المضيئة هي الجهة الحمراء، لأنها تواجه الشمس. الجهة الزرقاء بعيدة عن الشمس فلا يصلها الضوء.'
      },
      {
        type: 'choice',
        setup: function (m) { m.clearLabels(); m.addSite('red', COLORS.red, 25); },
        q: 'ظهرت على الأرض علامة ' + dot(COLORS.red, 'حمراء') + '. هل يصل ضوء الشمس إلى العلامة الحمراء؟',
        options: [
          { t: 'نعم، يصل إليها', ok: true },
          { t: 'لا، لا يصل إليها', ok: false }
        ],
        hint: 'تلميح: هل العلامة الحمراء في الجهة المضيئة أم في الجهة المظلمة؟',
        right: 'صحيح! العلامة الحمراء في الجهة التي تواجه الشمس، فيصل إليها الضوء.',
        explain: 'العلامة الحمراء في الجهة المضيئة التي تواجه الشمس، لذلك يصل إليها الضوء.'
      },
      {
        type: 'choice',
        setup: function (m) { m.clearSites(); m.addSite('blue', COLORS.blue, 200); },
        q: 'هذه علامة ' + dot(COLORS.blue, 'زرقاء') + ' في مكان آخر. هل يصل ضوء الشمس إلى العلامة الزرقاء؟',
        options: [
          { t: 'نعم، يصل إليها', ok: false },
          { t: 'لا، لا يصل إليها', ok: true }
        ],
        hint: 'تلميح: انظر أين العلامة الزرقاء: في الجهة التي تنظر إلى الشمس، أم في الجهة الأخرى؟',
        right: 'أحسنت! العلامة الزرقاء في الجهة البعيدة عن الشمس، فلا يصل إليها الضوء.',
        explain: 'العلامة الزرقاء في الجهة المظلمة البعيدة عن الشمس، لذلك لا يصل إليها الضوء.'
      },
      { type: 'done' }
    ]
  };

  TASKS.p2 = {
    title: 'المسار الثاني: أين تقع العلامة؟',
    backLabel: 'المسار الثاني',
    checkUrl: 'check.html?path=2',
    steps: [
      {
        type: 'info',
        setup: function (m) { m.setSpin(0); m.clearSites(); m.clearLabels(); m.addSite('red', COLORS.red, 0); m.addLabel('الوضعية ١', LETTER_A[0], LETTER_A[1], 0, 0.62, 0); },
        html: '<p>على الأرض علامة ' + dot(COLORS.red, 'حمراء') + '. سنرى الأرض في <b>وضعيتين</b>.</p>' +
          '<p>في كل وضعية: أين العلامة؟ ثم: هل عندها ليل أم نهار؟</p>'
      },
      {
        type: 'choice',
        q: 'الوضعية ١: أين تقع العلامة الحمراء الآن؟',
        options: [
          { t: 'في الجهة التي تواجه الشمس', ok: true },
          { t: 'في الجهة البعيدة عن الشمس', ok: false }
        ],
        hint: 'تلميح: تتبّع أسهم الضوء من الشمس. هل تصل الأسهم إلى جهة العلامة؟',
        right: 'صحيح: العلامة الحمراء تواجه الشمس.',
        explain: 'العلامة الحمراء في الجهة التي تواجه الشمس.'
      },
      {
        type: 'choice',
        q: 'الوضعية ١: إذن، عند العلامة الحمراء الآن…',
        options: [
          { t: 'ليل', ok: false },
          { t: 'نهار', ok: true }
        ],
        hint: 'تلميح: العلامة تواجه الشمس. ماذا يحدث للمكان الذي يصله ضوء الشمس؟',
        right: 'أحسنت! العلامة تواجه الشمس، فيصلها ضوء الشمس: عندها نهار.',
        explain: 'العلامة تواجه الشمس ويصلها ضوؤها، لذلك عندها نهار.'
      },
      {
        type: 'action',
        setup: function (m) { m.clearLabels(); },
        html: '<p>الآن ننتقل إلى <b>الوضعية ٢</b>: الأرض تدور حول نفسها نصف دورة، والشمس تبقى في مكانها.</p>',
        button: 'انتقل إلى الوضعية ٢',
        run: function (m) {
          return m.animateSpin(180).then(function () { m.addLabel('الوضعية ٢', LETTER_A[0], LETTER_A[1], 0, 0.62, 0); });
        }
      },
      {
        type: 'choice',
        q: 'الوضعية ٢: أين تقع العلامة الحمراء الآن؟',
        options: [
          { t: 'في الجهة التي تواجه الشمس', ok: false },
          { t: 'في الجهة البعيدة عن الشمس', ok: true }
        ],
        hint: 'تلميح: تتبّع العلامة الحمراء وهي تدور مع الأرض. أين توقفت؟',
        right: 'صحيح: دارت العلامة مع الأرض، وصارت في الجهة البعيدة عن الشمس.',
        explain: 'العلامة دارت مع الأرض وصارت في الجهة البعيدة عن الشمس.'
      },
      {
        type: 'choice',
        q: 'الوضعية ٢: إذن، عند العلامة الحمراء الآن…',
        options: [
          { t: 'ليل', ok: true },
          { t: 'نهار', ok: false }
        ],
        hint: 'تلميح: العلامة في الجهة البعيدة عن الشمس. هل يصلها الضوء؟',
        right: 'أحسنت! العلامة في الجهة البعيدة عن الشمس ولا يصلها ضوؤها: عندها ليل.',
        explain: 'العلامة في الجهة البعيدة عن الشمس ولا يصلها ضوؤها، لذلك عندها ليل.'
      },
      {
        type: 'choice',
        setup: function (m) { m.clearLabels(); m.addSite('green', COLORS.green, -160); },
        q: 'وضعية جديدة: ظهرت علامة ' + dot(COLORS.green, 'خضراء') + '. ماذا عند العلامة الخضراء؟',
        options: [
          { t: 'نهار', ok: true },
          { t: 'ليل', ok: false }
        ],
        hint: 'تلميح: هل العلامة الخضراء في جهة الشمس أم في الجهة الأخرى؟',
        right: 'صحيح! العلامة الخضراء تواجه الشمس، فعندها نهار.',
        explain: 'العلامة الخضراء في الجهة التي تواجه الشمس، لذلك عندها نهار.'
      },
      {
        type: 'choice',
        q: 'لماذا يكون عند العلامة الخضراء نهار؟',
        options: [
          { t: 'لأن لونها أخضر', ok: false },
          { t: 'لأنها تواجه الشمس فيصلها الضوء', ok: true },
          { t: 'لأن الشمس تحرّكت نحوها', ok: false }
        ],
        hint: 'تلميح: الشمس لم تتحرك. فكّر في مكان العلامة.',
        right: 'أحسنت! السبب مكان العلامة: هي في الجهة التي تواجه الشمس.',
        explain: 'السبب أن العلامة في الجهة التي تواجه الشمس، فيصلها ضوؤها. لونها لا يغيّر شيئًا، والشمس لم تتحرك.'
      },
      { type: 'done' }
    ]
  };

  TASKS.p3 = {
    title: 'المسار الثالث: ماذا سيتغيّر؟',
    backLabel: 'المسار الثالث',
    checkUrl: 'check.html?path=3',
    steps: [
      {
        type: 'info',
        setup: function (m) {
          m.setSpin(0); m.clearLabels(); m.clearSites();
          m.addSite('orange', COLORS.orange, -30);
          m.addSite('purple', COLORS.purple, 150);
        },
        html: '<p>على الأرض علامتان: ' + dot(COLORS.orange, 'برتقالية') + ' و' + dot(COLORS.purple, 'بنفسجية') + '.</p>' +
          '<p>ستتوقّع أولًا، ثم تدوّر الأرض وتتحقّق.</p>'
      },
      {
        type: 'predict', key: 'orange',
        q: 'توقّع: إذا دارت الأرض نصف دورة، ماذا سيحدث عند العلامة البرتقالية؟',
        options: [
          { t: 'يبقى عندها نهار', value: 'day' },
          { t: 'يصير عندها ليل', value: 'night' },
          { t: 'لا نعرف حتى تتحرك الشمس', value: 'sun' }
        ]
      },
      {
        type: 'action',
        html: '<p>اضغط لتدور الأرض نصف دورة، وراقب العلامة البرتقالية.</p>',
        button: 'دوّر نصف دورة',
        run: function (m) { return m.animateSpin(180); }
      },
      {
        type: 'reveal',
        render: function (answers, m) {
          var nowDay = m.siteIsDay('orange');
          var correct = nowDay ? 'day' : 'night';
          var ok = answers.orange === correct;
          var why = 'بعد نصف دورة صارت العلامة البرتقالية في الجهة البعيدة عن الشمس، فلم يعد ضوء الشمس يصل إليها: صار عندها ليل.';
          var head = ok ? '<p class="fb ok">توقّعك صحيح.</p>' :
            (answers.orange === 'sun'
              ? '<p class="fb no">الشمس لم تتحرك أبدًا في النموذج، ومع ذلك تغيّر حال العلامة.</p>'
              : '<p class="fb no">توقّعك يختلف عمّا حدث.</p>');
          return head + '<p>' + why + '</p>';
        }
      },
      {
        type: 'choice', tries: 1,
        q: 'قارن الآن بين العلامتين: عند أيّ علامة يكون النهار؟',
        options: [
          { t: 'عند البرتقالية', ok: false,
            fb: 'البرتقالية صارت في الجهة البعيدة عن الشمس، فعندها ليل. البنفسجية هي التي تواجه الشمس الآن.' },
          { t: 'عند العلامتين معًا', ok: false,
            fb: 'لا يمكن أن تواجه العلامتان الشمس معًا هنا؛ فهما في جهتين متقابلتين من الأرض. البنفسجية فقط تواجه الشمس.' },
          { t: 'عند البنفسجية', ok: true,
            fb: 'صحيح! كانت البنفسجية في الليل، وبعد نصف دورة صارت تواجه الشمس فصار عندها نهار.' }
        ]
      },
      {
        type: 'predict', key: 'again',
        q: 'توقّع: إذا دارت الأرض نصف دورة أخرى، عند أيّ علامة سيكون الليل؟',
        options: [
          { t: 'عند البنفسجية', value: 'purple' },
          { t: 'عند البرتقالية', value: 'orange' },
          { t: 'عند العلامتين', value: 'both' }
        ]
      },
      {
        type: 'action',
        html: '<p>تحقّق من توقّعك.</p>',
        button: 'دوّر نصف دورة أخرى',
        run: function (m) { return m.animateSpin(180); }
      },
      {
        type: 'reveal',
        render: function (answers, m) {
          var nightAt = m.siteIsDay('purple') ? 'orange' : 'purple';
          var ok = answers.again === nightAt;
          return (ok ? '<p class="fb ok">توقّعك صحيح.</p>' : '<p class="fb no">توقّعك يختلف عمّا حدث.</p>') +
            '<p>بعد نصف دورة أخرى رجعت الأرض كما كانت في البداية: البنفسجية في الجهة البعيدة عن الشمس فعندها ليل، والبرتقالية تواجه الشمس فعندها نهار. ' +
            'كلّما دارت الأرض نصف دورة تبادلت الجهتان الليل والنهار.</p>';
        }
      },
      {
        type: 'choice', tries: 1,
        q: '<b>إثراء</b>: كم نصف دورة دارت الأرض منذ البداية حتى رجعت العلامة البرتقالية إلى النهار كما كانت؟',
        options: [
          { t: 'نصف دورة واحدة', ok: false,
            fb: 'بعد نصف الدورة الأولى صارت البرتقالية في الليل. احتاجت إلى نصف دورة أخرى لترجع أمام الشمس: نصفا دورة، أي دورة كاملة.' },
          { t: 'نصفا دورة، أي دورة كاملة', ok: true,
            fb: 'أحسنت! نصف دورة نقلت البرتقالية إلى الليل، ونصف دورة أخرى أعادتها إلى مكانها الأول أمام الشمس. دورة كاملة = نصفا دورة، وبعدها يعود الموقع إلى حاله الأول؛ لذلك يتكرّر الليل والنهار.' },
          { t: 'ثلاثة أنصاف دورة', ok: false,
            fb: 'عُدّ مرة أخرى: نصف دورة إلى الليل، ثم نصف دورة إلى النهار. نصفا دورة فقط، أي دورة كاملة.' }
        ]
      },
      { type: 'done' }
    ]
  };

  // النشاط الرئيس (تدريب) والتقويم النهائي يشتركان في الشكل: توقّع + تبرير لموقعين، ثم دوران، ثم مقارنة.
  function poeSteps(cfg) {
    var steps = [];
    steps.push({
      type: 'info',
      setup: function (m) {
        m.setSpin(cfg.startSpin); m.clearLabels(); m.clearSites();
        cfg.sites.forEach(function (s) { m.addSite(s.id, s.color, s.phi); });
      },
      html: cfg.intro
    });
    cfg.sites.forEach(function (s) {
      steps.push({
        type: 'predict', key: s.id + '_pred',
        q: '<b>توقّع</b>: بعد أن تدور الأرض نصف دورة، ماذا سيكون عند ' + dot(s.color, s.name) + '؟',
        options: s.predOrder.map(function (v) { return { t: v === 'day' ? 'نهار' : 'ليل', value: v }; })
      });
      steps.push({
        type: 'predict', key: s.id + '_just',
        q: '<b>برّر</b>: لماذا اخترت ذلك عند ' + dot(s.color, s.name) + '؟',
        options: cfg.justOrder.map(function (v) { return { t: cfg.justText[v], value: v }; })
      });
    });
    steps.push({
      type: 'action',
      html: '<p>ثبّتنا توقّعاتك. الآن <b>دوّر</b> الأرض نصف دورة وراقب الموقعين.</p>',
      button: 'دوّر نصف دورة',
      run: function (m) { return m.animateSpin(180); }
    });
    steps.push({
      type: 'reveal', scored: cfg.scored,
      render: function (answers, m) {
        var score = 0;
        var rows = cfg.sites.map(function (s) {
          var day = m.siteIsDay(s.id);
          var truth = day ? 'day' : 'night';
          var predOk = answers[s.id + '_pred'] === truth;
          var justOk = answers[s.id + '_just'] === (cfg.justKey ? cfg.justKey(day) : (day ? 'faces' : 'away'));
          score += (predOk ? 1 : 0) + (justOk ? 1 : 0);
          var why = day
            ? 'بعد نصف دورة صار ' + s.name + ' يواجه الشمس، فيصله ضوؤها: نهار.'
            : 'بعد نصف دورة صار ' + s.name + ' في الجهة البعيدة عن الشمس، فلا يصله ضوؤها: ليل.';
          return '<tr><td>' + dot(s.color, s.name) + '</td>' +
            '<td class="' + (predOk ? 'ok' : 'no') + '">' + (predOk ? '✔ صحيح' : '✘ غير صحيح') + '</td>' +
            '<td class="' + (justOk ? 'ok' : 'no') + '">' + (justOk ? '✔ صحيح' : '✘ غير صحيح') + '</td></tr>' +
            '<tr class="why"><td colspan="3">' + why + '</td></tr>';
        }).join('');
        var html = '<p><b>تحقّق</b>: قارن توقّعك بما حدث.</p>' +
          '<table class="result"><thead><tr><th>الموقع</th><th>التوقّع</th><th>التبرير</th></tr></thead><tbody>' + rows + '</tbody></table>' +
          '<p class="score">النتيجة: ' + arNum(score) + ' من ٤ عناصر</p>';
        html += cfg.summary(score, answers);
        return html;
      }
    });
    steps.push({ type: 'done' });
    return steps;
  }

  var JUST_TEXT = {
    faces: 'لأنه سيصبح مواجهًا للشمس فيصله ضوؤها',
    away: 'لأنه سيصبح في الجهة البعيدة عن الشمس',
    sunMoves: 'لأن الشمس ستتحرك وتدور حول الأرض'
  };

  TASKS.main = {
    title: 'النشاط الرئيس: توقّع، دوّر، تحقّق',
    backLabel: 'النشاط الرئيس',
    nextUrl: 'viewer.html?task=final',
    nextLabel: 'ابدأ التقويم النهائي',
    steps: poeSteps({
      startSpin: 0,
      sites: [
        { id: 'red', name: 'الموقع الأحمر', color: COLORS.red, phi: 15, predOrder: ['day', 'night'] },
        { id: 'blue', name: 'الموقع الأزرق', color: COLORS.blue, phi: 195, predOrder: ['night', 'day'] }
      ],
      justOrder: ['faces', 'sunMoves', 'away'],
      justText: JUST_TEXT,
      intro: '<p><b>توقّع ← دوّر ← تحقّق</b></p>' +
        '<p>الشمس ثابتة. على الأرض موقعان: ' + dot(COLORS.red, 'أحمر') + ' و' + dot(COLORS.blue, 'أزرق') + '.</p>' +
        '<p>انظر جيّدًا: أين كل موقع الآن؟ ثم توقّع ماذا سيكون عنده بعد نصف دورة، واختر السبب.</p>',
      summary: function (score) {
        if (score === 4) return '<p class="fb ok">ممتاز! توقّعت وبرّرت بشكل صحيح. أنت جاهز للتقويم النهائي.</p>';
        return '<p class="fb no">تذكّر: الشمس لا تتحرك. الأرض تدور حول نفسها، فينتقل الموقع إلى جهة الشمس (نهار) أو إلى الجهة البعيدة عنها (ليل). يمكنك إعادة التدريب قبل التقويم النهائي.</p>';
      }
    })
  };

  // التقويم النهائي: خيارات السبب لا تذكر الليل ولا النهار، فلا تكشف الإجابة.
  var FINAL_JUST = {
    stays: 'لأن الموقع يبقى في جهته نفسها من الشمس',
    moves: 'لأن الموقع ينتقل مع دوران الأرض إلى الجهة المقابلة من الشمس',
    sunMoves: 'لأن الشمس تنتقل إلى الجهة الأخرى من الأرض'
  };

  TASKS.final = {
    title: 'التقويم النهائي: وضعية جديدة',
    backLabel: 'التقويم النهائي',
    steps: poeSteps({
      startSpin: 0,
      scored: true,
      sites: [
        { id: 'green', name: 'الموقع الأخضر', color: COLORS.green, phi: 40, predOrder: ['night', 'day'] },
        { id: 'orange', name: 'الموقع البرتقالي', color: COLORS.orange, phi: -50, predOrder: ['day', 'night'] }
      ],
      justOrder: ['stays', 'moves', 'sunMoves'],
      justText: FINAL_JUST,
      justKey: function () { return 'moves'; },
      intro: '<p><b>التقويم النهائي</b>: وضعية جديدة لم تتدرّب عليها.</p>' +
        '<p>على الأرض موقعان في مكانين جديدين: ' + dot(COLORS.green, 'أخضر') + ' و' + dot(COLORS.orange, 'برتقالي') + '. الشمس ثابتة.</p>' +
        '<p>أجب وحدك: توقّع ماذا سيكون عند كل موقع بعد نصف دورة، واختر السبب. لن ترى النتيجة قبل أن تدوّر الأرض.</p>',
      summary: function (score) {
        if (score === 4) {
          return '<p class="fb ok">أحسنت! حقّقتَ الهدف: توقّعان صحيحان وسببان صحيحان (٤ من ٤).</p>';
        }
        return '<p class="fb no">لم يتحقق الهدف بعد (المطلوب ٤ من ٤). راجع العناصر غير الصحيحة في الجدول: ' +
          'الموقع ينتقل مع دوران الأرض: نصف دورة تنقله إلى الجهة المقابلة من الشمس. الجهة التي تواجه الشمس عندها نهار، والبعيدة عنها عندها ليل، والسبب دوران الأرض لا حركة الشمس. ' +
          'ارجع إلى النشاط الرئيس وتدرّب، ثم أعد التقويم.</p>';
      }
    })
  };

  window.DayNightTasks = TASKS;
})();
