/*
 * أسئلة الاختبار التشخيصي (٢٠ سؤالًا × ٥ درجات = ١٠٠) وتقويمات المسارات الثلاثة.
 * الاختبار يقيس المهارات السابقة اللازمة للهدف، لا الهدف نفسه:
 * لا يوجد سؤال يطلب توقّع الليل والنهار بعد دوران الأرض.
 * الأسئلة مرتبة من الأسهل إلى الأصعب: ١–٤ تعرّف وتمييز، ٥–١٤ تطبيق على الصور، ١٥–٢٠ استنتاج ومقارنة وتوقّع.
 * الترتيب والخيارات والإجابات والتغذية الراجعة مطابقة لنسخة الكتاب. موضع الإجابة الصحيحة موزّع (٧/٧/٦).
 * الجهتان في الأسئلة ٧ و٨ و٩ تُسمّيان باللون (دائرة حمراء ومربّع أزرق) لا بالحروف.
 */
(function () {
  'use strict';
  var A = window.Art;

  var SKILLS = [
    { id: 'S1', name: 'التعرّف إلى مصدر الضوء', subs: [
      { id: '1.1', name: 'يميّز الأشياء التي تعطي ضوءًا بنفسها' },
      { id: '1.2', name: 'يتتبّع طريق الضوء من المصدر إلى الجسم' }
    ] },
    { id: 'S2', name: 'تمييز الجهة المضاءة والجهة المظلّلة', subs: [
      { id: '2.1', name: 'يحدّد الجهة المضاءة من جسم أمام مصدر ضوء' },
      { id: '2.2', name: 'يحدّد الجهة المظلّلة ويعرف سبب ظلمتها' }
    ] },
    { id: 'S3', name: 'قراءة موضع علامة على نموذج', subs: [
      { id: '3.1', name: 'يحدّد موضع علامة بالنسبة إلى مصدر الضوء' },
      { id: '3.2', name: 'يحكم هل يصل الضوء إلى العلامة' }
    ] },
    { id: 'S4', name: 'تتبّع اتجاه حركة مألوفة', subs: [
      { id: '4.1', name: 'يميّز الدوران حول النفس ويتتبّع اتجاهه' },
      { id: '4.2', name: 'يتتبّع موضع علامة بعد نصف دورة' }
    ] }
  ];

  function opt(t, img) { return { t: t, img: img || null }; }

  var DIAGNOSTIC = [
    { n: 1, sub: '1.1', q: 'أيُّ هذه الأشياء يعطي ضوءًا؟',
      options: [opt('كرة', A.ballPlain()), opt('مصباح مضاء', A.lampOn()), opt('كتاب', A.book())], answer: 1,
      fb: 'المصباح المضاء يعطي ضوءًا بنفسه. الكرة والكتاب لا يعطيان ضوءًا.' },
    { n: 2, sub: '1.1', q: 'في النهار نرى الأشياء بضوءٍ يأتي من…',
      options: [opt('الشمس', A.sunIcon()), opt('القمر', A.moonIcon()), opt('الغيوم', A.cloudIcon())], answer: 0,
      fb: 'الشمس هي مصدر الضوء في النهار.' },
    { n: 3, sub: '4.1', q: 'في أيّ صورة يدور الشيء حول نفسه وهو في مكانه؟',
      options: [opt('السيارة', A.carRoad()), opt('الولد', A.childWalking()), opt('الدوّامة', A.spinningTop(true))], answer: 2,
      fb: 'الدوّامة تدور حول نفسها في مكانها. السيارة والولد ينتقلان من مكان إلى آخر.' },
    { n: 4, sub: '4.1', q: 'عندما تدور الدوّامة حول نفسها، فإنها…',
      img: A.spinningTop(true),
      options: [opt('تلفّ وهي في مكانها'), opt('تنتقل إلى غرفةٍ أخرى'), opt('تقف بلا حركة')], answer: 0,
      fb: 'الدوران حول النفس يعني أن الشيء يلفّ وهو في مكانه.' },
    { n: 5, sub: '1.2', q: 'أيُّ صورةٍ تبيّن طريق ضوء المصباح اليدوي بشكلٍ صحيح؟',
      options: [opt('الصورة ١', A.beamPick('back', 'flash')), opt('الصورة ٢', A.beamPick('up', 'flash')), opt('الصورة ٣', A.beamPick('toward', 'flash'))], answer: 2,
      fb: 'الضوء يخرج من المصباح ويسير نحو الكرة، كما في الصورة ٣.' },
    { n: 6, sub: '1.2', q: 'أيُّ صورةٍ تبيّن ضوء الشمس وهو يصل إلى الأرض؟',
      options: [opt('الصورة ١', A.beamPick('toward', 'sun')), opt('الصورة ٢', A.beamPick('back', 'sun')), opt('الصورة ٣', A.beamPick('up', 'sun'))], answer: 0,
      fb: 'الضوء يخرج من الشمس ويسير نحو الأرض، كما في الصورة ١.' },
    { n: 7, sub: '2.1', q: 'المصباح يضيء على الكرة. أيُّ جهةٍ من الكرة تكون مضيئة؟',
      img: A.lampBallSides('left', false, 'red', 'blue'),
      options: [opt('الجهة الزرقاء'), opt('الجهة الحمراء'), opt('لا تُضاء أيّ جهة')], answer: 1,
      fb: 'الجهة الحمراء تواجه المصباح، فيصلها الضوء وتكون مضيئة.' },
    { n: 8, sub: '2.1', q: 'المصباح الآن في الجهة الأخرى. أيُّ جهةٍ من الكرة تكون مضيئة؟',
      img: A.lampBallSides('right', false, 'blue', 'red'),
      options: [opt('الجهة الزرقاء'), opt('الجهة الحمراء'), opt('الجهتان بالقدر نفسه')], answer: 0,
      fb: 'الجهة الزرقاء تواجه المصباح، فيصلها الضوء وتكون مضيئة.' },
    { n: 9, sub: '2.2', q: 'الشمس تضيء على الأرض. أيُّ جهةٍ من الأرض تكون مظلمة؟',
      img: A.sunEarthSides('right', false, 'blue', 'red'),
      options: [opt('الجهة الزرقاء'), opt('الجهة الحمراء'), opt('الجهتان معًا')], answer: 1,
      fb: 'الجهة الحمراء بعيدة عن الشمس ولا تواجهها، فتكون مظلمة.' },
    { n: 10, sub: '3.1', q: 'أين تقع النجمة الحمراء على الكرة؟',
      img: A.lampBallMarks('left', [{ at: 'near', color: '#e53935' }]),
      options: [opt('فوق الكرة'), opt('في الجهة البعيدة عن المصباح'), opt('في الجهة القريبة من المصباح')], answer: 2,
      fb: 'النجمة في جهة الكرة التي تواجه المصباح.' },
    { n: 11, sub: '3.1', q: 'أين تقع النجمة الحمراء على الكرة؟',
      img: A.lampBallMarks('right', [{ at: 'far', color: '#e53935' }]),
      options: [opt('في الجهة البعيدة عن المصباح'), opt('في الجهة القريبة من المصباح'), opt('تحت الكرة')], answer: 0,
      fb: 'المصباح في جهة، والنجمة في الجهة المقابلة البعيدة عنه.' },
    { n: 12, sub: '3.1', q: 'على الكرة علامتان. أيُّ علامةٍ تواجه المصباح؟',
      img: A.lampBallMarks('left', [{ at: 'near', color: '#e53935', shape: 'dot' }, { at: 'far', color: '#1e66f5', shape: 'dot' }]),
      options: [opt('الزرقاء'), opt('الحمراء'), opt('لا شيء منهما')], answer: 1,
      fb: 'العلامة الحمراء في جهة المصباح، والزرقاء في الجهة الأخرى.' },
    { n: 13, sub: '3.2', q: 'هل يصل ضوء المصباح إلى النجمة؟',
      img: A.lampBallMarks('right', [{ at: 'near', color: '#e53935' }]),
      options: [opt('لا'), opt('لا يمكن أن نعرف'), opt('نعم')], answer: 2,
      fb: 'النجمة في الجهة التي تواجه المصباح، فيصل إليها الضوء.' },
    { n: 14, sub: '3.2', q: 'هل يصل ضوء الشمس إلى العلامة الحمراء؟',
      img: A.lampBallMarks('left', [{ at: 'far', color: '#e53935', shape: 'dot' }], 'sun'),
      options: [opt('نعم'), opt('لا'), opt('لا يمكن أن نعرف')], answer: 1,
      fb: 'العلامة في الجهة البعيدة عن الشمس، فلا يصل إليها ضوؤها.' },
    { n: 15, sub: '2.1', q: 'الكرة مضيئة من جهةٍ واحدة. أين يقع المصباح؟',
      img: A.whereIsLamp('right'),
      options: [opt('عند الرقم ١'), opt('عند الرقم ٢'), opt('عند الرقم ٣')], answer: 2,
      fb: 'الجهة المضيئة تواجه المصباح، فالمصباح عند الرقم ٣.' },
    { n: 16, sub: '2.2', q: 'لماذا تكون جهة الكرة البعيدة عن المصباح مظلمة؟',
      img: A.lampBallSides('left', true),
      options: [opt('لأن الضوء لا يصل إليها'), opt('لأن لونها أسود'), opt('لأن الكرة صغيرة')], answer: 0,
      fb: 'الجهة البعيدة لا تواجه المصباح، فلا يصل إليها الضوء.' },
    { n: 17, sub: '4.2', q: 'يجلس أحمد على كرسيٍّ دوّار وينظر إلى السبّورة. دار الكرسيّ نصف دورة. إلى أين ينظر أحمد الآن؟',
      img: A.swivelChair(),
      options: [opt('إلى السبّورة'), opt('إلى السقف'), opt('إلى الجدار الخلفي')], answer: 2,
      fb: 'نصف دورة تجعل أحمد ينظر إلى الجهة المقابلة: الجدار الخلفي.' },
    { n: 18, sub: '4.2', q: 'على الكرة ملصقان. دارت الكرة نصف دورة. أيُّ ملصقٍ يصبح مقابل النافذة؟',
      img: A.windowBall(),
      options: [opt('الأحمر'), opt('الأزرق'), opt('الاثنان معًا')], answer: 1,
      fb: 'بعد نصف دورة يتبادل الملصقان مكانيهما، فيصبح الأزرق مقابل النافذة.' },
    { n: 19, sub: '4.2', q: 'النجمة على الكرة في جهتك. دارت الكرة نصف دورة. أين صارت النجمة؟',
      img: A.topViewBall('near'),
      options: [opt('الصورة ١', A.topViewBall('far')), opt('الصورة ٢', A.topViewBall('near')), opt('الصورة ٣', A.topViewBall('side'))], answer: 0,
      fb: 'بعد نصف دورة تنتقل النجمة إلى الجهة المقابلة، بعيدًا عنك (الصورة ١).' },
    { n: 20, sub: '4.1', q: 'دارت العجلة في اتجاه السهم ربع دورة. أين صارت النقطة الحمراء؟',
      img: A.wheel('top', true, 160),
      options: [opt('الصورة ١', A.wheel('right')), opt('الصورة ٢', A.wheel('left')), opt('الصورة ٣', A.wheel('top'))], answer: 1,
      fb: 'السهم يدور من جهة اليمين إلى جهة اليسار من فوق، فتنتقل النقطة من الأعلى إلى اليسار (الصورة ٢).' }
  ];

  // تقويمات المسارات: صور مختلفة عن صور النشاط، وتغذية راجعة فورية لكل سؤال.
  var CHECKS = {
    1: { title: 'تقويم المسار الأول: أين يصل الضوء؟', items: [
      { q: 'أيُّ جهةٍ من الكرة مضيئة؟', img: A.lampBallSides('right', false, 'red', 'blue'),
        options: [opt('الجهة الزرقاء'), opt('الجهة الحمراء')], answer: 1,
        fb: ['الجهة الزرقاء بعيدة عن المصباح. ابحث عن الجهة التي تواجه المصباح.', 'أحسنت! الجهة الحمراء تواجه المصباح، فيصلها الضوء.'] },
      { q: 'هل يصل الضوء إلى النجمة الحمراء؟', img: A.lampBallMarks('right', [{ at: 'near', color: '#e53935' }]),
        options: [opt('نعم'), opt('لا')], answer: 0,
        fb: ['صحيح! النجمة في الجهة التي تواجه المصباح.', 'النجمة في الجهة التي تواجه المصباح، فيصلها الضوء.'] },
      { q: 'هل يصل ضوء الشمس إلى العلامة الزرقاء؟', img: A.lampBallMarks('right', [{ at: 'far', color: '#1e66f5', shape: 'dot' }], 'sun'),
        options: [opt('نعم'), opt('لا')], answer: 1,
        fb: ['العلامة الزرقاء في الجهة البعيدة عن الشمس، فلا يصلها الضوء.', 'أحسنت! العلامة الزرقاء لا تواجه الشمس، فلا يصلها الضوء.'] },
      { q: 'لماذا تكون جهة الأرض البعيدة عن الشمس مظلمة؟', img: A.sunEarthSides('left', true),
        options: [opt('لأن ضوء الشمس لا يصل إليها'), opt('لأنها ماء فقط'), opt('لأن الشمس انطفأت')], answer: 0,
        fb: ['أحسنت! الجهة البعيدة لا تواجه الشمس، فلا يصلها ضوؤها.', 'الماء لا يجعل الجهة مظلمة. السبب أن ضوء الشمس لا يصل إلى الجهة البعيدة.', 'الشمس لا تنطفئ؛ هي تضيء الجهة التي تواجهها.'] }
    ] },
    2: { title: 'تقويم المسار الثاني: أين تقع العلامة؟', items: [
      { q: 'أين تقع العلامة الحمراء؟', img: A.lampBallMarks('right', [{ at: 'near', color: '#e53935', shape: 'dot' }], 'sun'),
        options: [opt('في الجهة البعيدة عن الشمس'), opt('في الجهة التي تواجه الشمس')], answer: 1,
        fb: ['انظر من جديد: العلامة في جهة الشمس، لا في الجهة البعيدة.', 'صحيح! العلامة الحمراء تواجه الشمس.'] },
      { q: 'العلامة الحمراء تواجه الشمس الآن. ستدور الأرض حول نفسها نصف دورة. أين تصير العلامة الحمراء؟', img: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 280" role="img" aria-label="الشمس على اليسار وثابتة، وأسهم ضوئها تصل إلى نصف الأرض المواجه لها. الأرض مرسومة من فوق القطب الشمالي. العلامة الحمراء في الجهة المضيئة التي تواجه الشمس."><rect x="0" y="0" width="400" height="280" rx="18" fill="#0f1b3d"/><circle cx="130" cy="40" r="2" fill="#fff"/><circle cx="380" cy="60" r="2" fill="#fff"/><circle cx="372" cy="250" r="2" fill="#fff"/><circle cx="150" cy="255" r="2" fill="#fff"/><circle cx="20" cy="30" r="2" fill="#fff"/><circle cx="52" cy="140" r="42" fill="#ffd54a" stroke="#f5b301" stroke-width="7"/><rect x="2" y="196" width="104" height="28" rx="10" fill="#f5b301"/><text x="54" y="215" font-size="15" font-weight="700" text-anchor="middle" fill="#14234b" font-family="Tahoma, Segoe UI, Arial">الشمس ثابتة</text><line x1="104" y1="100" x2="160" y2="100" stroke="#ffd54a" stroke-width="6" stroke-linecap="round"/><polygon points="172,100 156,91 156,109" fill="#ffd54a"/><line x1="104" y1="140" x2="160" y2="140" stroke="#ffd54a" stroke-width="6" stroke-linecap="round"/><polygon points="172,140 156,131 156,149" fill="#ffd54a"/><line x1="104" y1="180" x2="160" y2="180" stroke="#ffd54a" stroke-width="6" stroke-linecap="round"/><polygon points="172,180 156,171 156,189" fill="#ffd54a"/><g transform="rotate(0 270 140)"><circle cx="270" cy="140" r="88" fill="#2f7fd8"/><ellipse cx="242" cy="98" rx="24" ry="14" fill="#3fae5a"/><ellipse cx="306" cy="162" rx="27" ry="16" fill="#3fae5a"/><ellipse cx="256" cy="192" rx="18" ry="10" fill="#3fae5a"/><ellipse cx="292" cy="82" rx="14" ry="9" fill="#3fae5a"/><circle cx="210" cy="140" r="12" fill="#e53935" stroke="#ffffff" stroke-width="4"/></g><path d="M270,52 A88,88 0 0,1 270,228 Z" fill="#050b1f" opacity="0.66"/><circle cx="270" cy="140" r="88" fill="none" stroke="#cfe3ff" stroke-width="3"/><circle cx="270" cy="140" r="4" fill="#ffffff"/><path d="M341,252 A100,100 0 0,1 199,252" fill="none" stroke="#ffffff" stroke-width="4" opacity="0.85"/><polygon points="350,243 346,262 330,252" fill="#ffffff" opacity="0.85"/><rect x="195" y="7" width="150" height="30" rx="10" fill="#ffffff" stroke="#1b2a4a" stroke-width="2"/><text x="270" y="29" font-size="19" font-weight="700" text-anchor="middle" fill="#1b2a4a" font-family="Tahoma, Segoe UI, Arial">قبل الدوران</text></svg>',
        options: [opt('في الجهة البعيدة عن الشمس'), opt('تبقى أمام الشمس، لأن الشمس تدور معها')], answer: 0,
        fb: ['صحيح! في النموذج الشمس ثابتة والأرض هي التي تدور. العلامة تدور مع الأرض، فبعد نصف دورة تصير في الجهة البعيدة عن الشمس.', 'الشمس ثابتة في النموذج ولا تدور مع العلامة. الأرض هي التي تدور، فتنتقل العلامة معها نصف دورة إلى الجهة البعيدة عن الشمس.'] },
      { q: 'وضعية جديدة: ماذا عند العلامة الخضراء؟', img: A.lampBallMarks('left', [{ at: 'far', color: '#22a447', shape: 'dot' }], 'sun'),
        options: [opt('نهار'), opt('ليل')], answer: 1,
        fb: ['العلامة الخضراء في الجهة البعيدة عن الشمس، فلا يصلها الضوء: ليل.', 'صحيح! العلامة الخضراء في الجهة البعيدة عن الشمس: ليل.'] },
      { q: 'عند أيّ علامةٍ يكون النهار؟', img: A.lampBallMarks('right', [{ at: 'near', color: '#8e44ad', shape: 'dot' }, { at: 'far', color: '#f28c28', shape: 'dot' }], 'sun'),
        options: [opt('البرتقالية'), opt('البنفسجية'), opt('الاثنتان')], answer: 1,
        fb: ['البرتقالية في الجهة البعيدة عن الشمس. النهار عند العلامة التي تواجه الشمس.', 'أحسنت! البنفسجية تواجه الشمس، فعندها نهار.', 'العلامتان في جهتين متقابلتين؛ واحدة فقط تواجه الشمس.'] }
    ] },
    3: { title: 'تقويم المسار الثالث: ماذا سيتغيّر؟', items: [
      { q: 'العلامة الحمراء الآن في النهار. إذا دارت الأرض نصف دورة، ماذا سيصير عندها؟', img: A.lampBallMarks('left', [{ at: 'near', color: '#e53935', shape: 'dot' }], 'sun'),
        options: [opt('يبقى نهارًا'), opt('يصير ليلًا')], answer: 1,
        fb: ['نصف دورة تنقل العلامة إلى الجهة المقابلة البعيدة عن الشمس، فيصير عندها ليل.', 'أحسنت! نصف دورة تنقل العلامة إلى الجهة البعيدة عن الشمس، فيصير عندها ليل.'] },
      { q: 'العلامة الحمراء الآن في النهار. دارت الأرض نصف دورة، ثم نصف دورة أخرى. ماذا عند العلامة الحمراء الآن؟', img: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 280" role="img" aria-label="الشمس على اليسار وثابتة، وأسهم ضوئها تصل إلى نصف الأرض المواجه لها. الأرض مرسومة من فوق القطب الشمالي. العلامة الحمراء في الجهة المضيئة التي تواجه الشمس."><rect x="0" y="0" width="400" height="280" rx="18" fill="#0f1b3d"/><circle cx="130" cy="40" r="2" fill="#fff"/><circle cx="380" cy="60" r="2" fill="#fff"/><circle cx="372" cy="250" r="2" fill="#fff"/><circle cx="150" cy="255" r="2" fill="#fff"/><circle cx="20" cy="30" r="2" fill="#fff"/><circle cx="52" cy="140" r="42" fill="#ffd54a" stroke="#f5b301" stroke-width="7"/><rect x="2" y="196" width="104" height="28" rx="10" fill="#f5b301"/><text x="54" y="215" font-size="15" font-weight="700" text-anchor="middle" fill="#14234b" font-family="Tahoma, Segoe UI, Arial">الشمس ثابتة</text><line x1="104" y1="100" x2="160" y2="100" stroke="#ffd54a" stroke-width="6" stroke-linecap="round"/><polygon points="172,100 156,91 156,109" fill="#ffd54a"/><line x1="104" y1="140" x2="160" y2="140" stroke="#ffd54a" stroke-width="6" stroke-linecap="round"/><polygon points="172,140 156,131 156,149" fill="#ffd54a"/><line x1="104" y1="180" x2="160" y2="180" stroke="#ffd54a" stroke-width="6" stroke-linecap="round"/><polygon points="172,180 156,171 156,189" fill="#ffd54a"/><g transform="rotate(0 270 140)"><circle cx="270" cy="140" r="88" fill="#2f7fd8"/><ellipse cx="242" cy="98" rx="24" ry="14" fill="#3fae5a"/><ellipse cx="306" cy="162" rx="27" ry="16" fill="#3fae5a"/><ellipse cx="256" cy="192" rx="18" ry="10" fill="#3fae5a"/><ellipse cx="292" cy="82" rx="14" ry="9" fill="#3fae5a"/><circle cx="210" cy="140" r="12" fill="#e53935" stroke="#ffffff" stroke-width="4"/></g><path d="M270,52 A88,88 0 0,1 270,228 Z" fill="#050b1f" opacity="0.66"/><circle cx="270" cy="140" r="88" fill="none" stroke="#cfe3ff" stroke-width="3"/><circle cx="270" cy="140" r="4" fill="#ffffff"/><path d="M341,252 A100,100 0 0,1 199,252" fill="none" stroke="#ffffff" stroke-width="4" opacity="0.85"/><polygon points="350,243 346,262 330,252" fill="#ffffff" opacity="0.85"/><rect x="219" y="7" width="102" height="30" rx="10" fill="#ffffff" stroke="#1b2a4a" stroke-width="2"/><text x="270" y="29" font-size="19" font-weight="700" text-anchor="middle" fill="#1b2a4a" font-family="Tahoma, Segoe UI, Arial">البداية</text></svg>',
        options: [opt('نهار'), opt('ليل')], answer: 0,
        fb: ['أحسنت! نصفا دورة = دورة كاملة، فرجعت العلامة إلى مكانها الأول أمام الشمس: نهار.', 'بعد نصف الدورة الأولى صارت العلامة في الليل، وبعد نصف الدورة الثانية رجعت إلى مكانها الأول أمام الشمس: نهار.'] },
      { q: 'قارن الصورتين: في أيّهما يكون عند العلامة الحمراء نهار؟', img: null,
        options: [opt('الصورة ١', A.lampBallMarks('left', [{ at: 'far', color: '#e53935', shape: 'dot' }], 'sun')), opt('الصورة ٢', A.lampBallMarks('left', [{ at: 'near', color: '#e53935', shape: 'dot' }], 'sun'))], answer: 1,
        fb: ['في الصورة ١ العلامة في الجهة البعيدة عن الشمس: ليل.', 'صحيح! في الصورة ٢ العلامة تواجه الشمس: نهار.'] },
      { q: 'العلامة الحمراء الآن في الليل. كم نصف دورة تدور الأرض حتى يعود الليل عند العلامة الحمراء مرة أخرى؟', img: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 280" role="img" aria-label="الشمس على اليسار وثابتة، وأسهم ضوئها تصل إلى نصف الأرض المواجه لها. الأرض مرسومة من فوق القطب الشمالي. العلامة الحمراء في الجهة المظلمة البعيدة عن الشمس."><rect x="0" y="0" width="400" height="280" rx="18" fill="#0f1b3d"/><circle cx="130" cy="40" r="2" fill="#fff"/><circle cx="380" cy="60" r="2" fill="#fff"/><circle cx="372" cy="250" r="2" fill="#fff"/><circle cx="150" cy="255" r="2" fill="#fff"/><circle cx="20" cy="30" r="2" fill="#fff"/><circle cx="52" cy="140" r="42" fill="#ffd54a" stroke="#f5b301" stroke-width="7"/><rect x="2" y="196" width="104" height="28" rx="10" fill="#f5b301"/><text x="54" y="215" font-size="15" font-weight="700" text-anchor="middle" fill="#14234b" font-family="Tahoma, Segoe UI, Arial">الشمس ثابتة</text><line x1="104" y1="100" x2="160" y2="100" stroke="#ffd54a" stroke-width="6" stroke-linecap="round"/><polygon points="172,100 156,91 156,109" fill="#ffd54a"/><line x1="104" y1="140" x2="160" y2="140" stroke="#ffd54a" stroke-width="6" stroke-linecap="round"/><polygon points="172,140 156,131 156,149" fill="#ffd54a"/><line x1="104" y1="180" x2="160" y2="180" stroke="#ffd54a" stroke-width="6" stroke-linecap="round"/><polygon points="172,180 156,171 156,189" fill="#ffd54a"/><g transform="rotate(0 270 140)"><circle cx="270" cy="140" r="88" fill="#2f7fd8"/><ellipse cx="242" cy="98" rx="24" ry="14" fill="#3fae5a"/><ellipse cx="306" cy="162" rx="27" ry="16" fill="#3fae5a"/><ellipse cx="256" cy="192" rx="18" ry="10" fill="#3fae5a"/><ellipse cx="292" cy="82" rx="14" ry="9" fill="#3fae5a"/><circle cx="330" cy="140" r="12" fill="#e53935" stroke="#ffffff" stroke-width="4"/></g><path d="M270,52 A88,88 0 0,1 270,228 Z" fill="#050b1f" opacity="0.66"/><circle cx="270" cy="140" r="88" fill="none" stroke="#cfe3ff" stroke-width="3"/><circle cx="270" cy="140" r="4" fill="#ffffff"/><path d="M341,252 A100,100 0 0,1 199,252" fill="none" stroke="#ffffff" stroke-width="4" opacity="0.85"/><polygon points="350,243 346,262 330,252" fill="#ffffff" opacity="0.85"/><rect x="237" y="7" width="66" height="30" rx="10" fill="#ffffff" stroke="#1b2a4a" stroke-width="2"/><text x="270" y="29" font-size="19" font-weight="700" text-anchor="middle" fill="#1b2a4a" font-family="Tahoma, Segoe UI, Arial">الآن</text></svg>',
        options: [opt('نصفا دورة، أي دورة كاملة'), opt('نصف دورة واحدة')], answer: 0,
        fb: ['أحسنت! نصف دورة تنقل العلامة إلى النهار، ونصف دورة أخرى تعيدها إلى الليل. بعد دورة كاملة يعود الموقع إلى حاله الأول.', 'بعد نصف دورة واحدة تصير العلامة أمام الشمس: نهار. تحتاج إلى نصف دورة أخرى لترجع إلى الليل.'] }
    ] }
  };

  window.QuizData = { SKILLS: SKILLS, DIAGNOSTIC: DIAGNOSTIC, CHECKS: CHECKS };
})();
