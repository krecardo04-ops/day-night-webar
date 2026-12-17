/*
 * رسوم SVG وظيفية للاختبار التشخيصي وتقويمات المسارات.
 * كل رسم يبيّن عنصرًا يحتاجه السؤال (مصدر ضوء، جهة مضاءة، علامة، اتجاه دوران)
 * ولا يحتوي زخارف لا يحتاجها الطفل للإجابة.
 */
(function () {
  'use strict';

  var LIT = '#ffe7a3', DARK = '#3b4668', OUT = '#1b2a4a', BEAM = '#f5b800';
  var n = 0;
  function uid(p) { n += 1; return p + n; }

  function svg(w, h, body, label) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + (label || '') + '">' + body + '</svg>';
  }

  function text(x, y, t, size, color) {
    return '<text x="' + x + '" y="' + y + '" font-size="' + (size || 18) + '" font-weight="700" text-anchor="middle" fill="' + (color || OUT) + '" font-family="Tahoma, Segoe UI, Arial">' + t + '</text>';
  }

  function arrowDefs(id, color) {
    return '<defs><marker id="' + id + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">' +
      '<path d="M0,0 L10,5 L0,10 z" fill="' + color + '"/></marker></defs>';
  }

  function arrow(x1, y1, x2, y2, color, id, width) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + (width || 5) + '" stroke-linecap="round" marker-end="url(#' + id + ')"/>';
  }

  // كرة: litFrom = 'left' | 'right' | 'none' (none تعني كرة غير مظلّلة بلون واحد)
  function ball(cx, cy, r, litFrom, fill) {
    if (litFrom === 'none') {
      return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (fill || '#f2f2f2') + '" stroke="' + OUT + '" stroke-width="3"/>';
    }
    var id = uid('clip');
    var x = litFrom === 'left' ? cx - r : cx;
    return '<defs><clipPath id="' + id + '"><rect x="' + x + '" y="' + (cy - r) + '" width="' + r + '" height="' + (2 * r) + '"/></clipPath></defs>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + DARK + '"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + LIT + '" clip-path="url(#' + id + ')"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + OUT + '" stroke-width="3"/>';
  }

  // كرة أرضية مبسّطة؛ litFrom كما في ball.
  function earth(cx, cy, r, litFrom) {
    var id = uid('ec');
    var shade = '';
    if (litFrom !== 'none') {
      var x = litFrom === 'left' ? cx : cx - r;
      shade = '<rect x="' + x + '" y="' + (cy - r) + '" width="' + r + '" height="' + (2 * r) + '" fill="#0d1530" opacity="0.62" clip-path="url(#' + id + ')"/>';
    }
    return '<defs><clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"/></clipPath></defs>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#2a7fd4"/>' +
      '<g clip-path="url(#' + id + ')" fill="#3fae5a">' +
      '<ellipse cx="' + (cx - r * 0.35) + '" cy="' + (cy - r * 0.3) + '" rx="' + (r * 0.4) + '" ry="' + (r * 0.28) + '"/>' +
      '<ellipse cx="' + (cx + r * 0.3) + '" cy="' + (cy + r * 0.35) + '" rx="' + (r * 0.35) + '" ry="' + (r * 0.3) + '"/>' +
      '<ellipse cx="' + (cx + r * 0.55) + '" cy="' + (cy - r * 0.45) + '" rx="' + (r * 0.2) + '" ry="' + (r * 0.15) + '"/></g>' +
      shade +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + OUT + '" stroke-width="3"/>';
  }

  function sun(cx, cy, r) {
    var rays = '';
    for (var i = 0; i < 12; i++) {
      var a = i * Math.PI / 6;
      rays += '<line x1="' + (cx + Math.cos(a) * r * 1.2) + '" y1="' + (cy + Math.sin(a) * r * 1.2) + '" x2="' + (cx + Math.cos(a) * r * 1.55) + '" y2="' + (cy + Math.sin(a) * r * 1.55) + '" stroke="#f5a400" stroke-width="4" stroke-linecap="round"/>';
    }
    return rays + '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#ffc62e" stroke="#e39400" stroke-width="3"/>';
  }

  // مصباح يدوي؛ dir = 1 يضيء نحو اليمين، -1 نحو اليسار.
  function flashlight(x, y, dir, on) {
    var s = dir;
    var body = '<g transform="translate(' + x + ',' + y + ') scale(' + s + ',1)">' +
      '<rect x="-38" y="-11" width="42" height="22" rx="5" fill="#2d6cdf" stroke="' + OUT + '" stroke-width="2.5"/>' +
      '<path d="M4,-11 L18,-18 L18,18 L4,11 z" fill="' + (on ? '#ffe27a' : '#9db7e8') + '" stroke="' + OUT + '" stroke-width="2.5"/>' +
      '<rect x="-24" y="-15" width="8" height="5" fill="' + OUT + '"/>';
    return body + '</g>';
  }

  // مصباح طاولة بسيط مضيء أو مطفأ.
  function lamp(x, y, on) {
    return '<g transform="translate(' + x + ',' + y + ')">' +
      (on ? '<circle cx="0" cy="-6" r="30" fill="#ffe27a" opacity="0.5"/>' : '') +
      '<path d="M-22,-10 L22,-10 L12,-38 L-12,-38 z" fill="' + (on ? '#ffd23f' : '#c9c9c9') + '" stroke="' + OUT + '" stroke-width="2.5"/>' +
      '<circle cx="0" cy="-4" r="7" fill="' + (on ? '#fff3b0' : '#e5e5e5') + '" stroke="' + OUT + '" stroke-width="2"/>' +
      '<rect x="-3" y="-10" width="6" height="34" fill="#666"/>' +
      '<rect x="-20" y="24" width="40" height="7" rx="3" fill="#666"/></g>';
  }

  function star(cx, cy, r, color) {
    var pts = [];
    for (var i = 0; i < 10; i++) {
      var a = -Math.PI / 2 + i * Math.PI / 5;
      var rr = i % 2 === 0 ? r : r * 0.45;
      pts.push((cx + Math.cos(a) * rr).toFixed(1) + ',' + (cy + Math.sin(a) * rr).toFixed(1));
    }
    return '<polygon points="' + pts.join(' ') + '" fill="' + color + '" stroke="#ffffff" stroke-width="1.5"/>';
  }

  function dotMark(cx, cy, r, color) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + color + '" stroke="#ffffff" stroke-width="2.5"/>';
  }

  // وسم حرف (أ، ب) داخل دائرة، أو كلمة داخل مستطيل إذا كان النص أطول.
  function letterTag(x, y, t) {
    // علامتا الجهتين باللون بدل الحروف، حتى لا تختلطا بحروف الخيارات (أ، ب، ج).
    if (t === 'red') return '<circle cx="' + x + '" cy="' + y + '" r="15" fill="#e53935" stroke="' + OUT + '" stroke-width="2.5"/>';
    if (t === 'blue') return '<rect x="' + (x - 14) + '" y="' + (y - 14) + '" width="28" height="28" rx="5" fill="#1e66f5" stroke="' + OUT + '" stroke-width="2.5"/>';
    if (t.length > 1) {
      var w = t.length * 11 + 16;
      return '<rect x="' + (x - w / 2) + '" y="' + (y - 15) + '" width="' + w + '" height="30" rx="12" fill="#ffffff" stroke="' + OUT + '" stroke-width="2.5"/>' + text(x, y + 6, t, 16);
    }
    return '<circle cx="' + x + '" cy="' + y + '" r="15" fill="#ffffff" stroke="' + OUT + '" stroke-width="2.5"/>' + text(x, y + 6, t, 18);
  }

  var A = {};

  // ===== أشياء مألوفة =====
  A.ballPlain = function () { return svg(120, 100, ball(60, 52, 32, 'none', '#ff8a65') + '<path d="M30,48 Q60,30 90,48" fill="none" stroke="#fff" stroke-width="3"/>', 'كرة'); };
  A.lampOn = function () { return svg(120, 100, lamp(60, 62, true), 'مصباح مضاء'); };
  A.book = function () {
    return svg(120, 100, '<rect x="30" y="22" width="60" height="62" rx="4" fill="#4caf50" stroke="' + OUT + '" stroke-width="3"/><rect x="38" y="22" width="6" height="62" fill="#2e7d32"/><rect x="52" y="36" width="30" height="6" fill="#fff"/>', 'كتاب');
  };
  A.sunIcon = function () { return svg(120, 100, sun(60, 50, 22), 'الشمس'); };
  A.moonIcon = function () {
    return svg(120, 100, '<path d="M72,18 A34,34 0 1,0 78,82 A27,27 0 1,1 72,18 z" fill="#e8e3c8" stroke="' + OUT + '" stroke-width="3"/>', 'القمر');
  };
  A.cloudIcon = function () {
    return svg(120, 100, '<path d="M30,70 Q14,70 16,56 Q18,42 34,44 Q38,26 58,28 Q76,30 80,44 Q100,42 102,58 Q102,72 86,72 z" fill="#e3e9f2" stroke="' + OUT + '" stroke-width="3"/>', 'غيمة');
  };

  // ===== طريق الضوء =====
  A.beamPick = function (kind, source) {
    var id = uid('ar');
    var src = source === 'sun' ? sun(24, 50, 15) : flashlight(34, 50, 1, false);
    var target = source === 'sun' ? earth(98, 50, 18, 'none') : ball(98, 50, 18, 'none');
    var arrows = '';
    [34, 50, 66].forEach(function (y) {
      if (kind === 'toward') arrows += arrow(54, y, 74, y, BEAM, id);
      if (kind === 'back') arrows += arrow(74, y, 54, y, BEAM, id);
      if (kind === 'away') arrows += arrow(source === 'sun' ? 8 : 14, y, source === 'sun' ? -6 : 0, y, BEAM, id);
      if (kind === 'up') arrows += arrow(40 + (y - 34), 38, 40 + (y - 34), 10, BEAM, id);
    });
    return svg(120, 100, arrowDefs(id, BEAM) + src + target + arrows, 'طريق الضوء');
  };

  // ===== مصدر ضوء وكرة بجهتين =====
  // side: موقع مصدر الضوء 'left' أو 'right'
  A.lampBallSides = function (side, shaded, labelNear, labelFar) {
    var id = uid('ar');
    var lx = side === 'left' ? 50 : 270;
    var bx = 160;
    var beams = '';
    [-22, 0, 22].forEach(function (dy) {
      beams += side === 'left' ? arrow(78, 90 + dy, 108, 90 + dy, BEAM, id) : arrow(242, 90 + dy, 212, 90 + dy, BEAM, id);
    });
    var src = flashlight(lx, 90, side === 'left' ? 1 : -1, true);
    var b = ball(bx, 90, 46, shaded ? side : 'none');
    var near = side === 'left' ? bx - 46 : bx + 46;
    var far = side === 'left' ? bx + 46 : bx - 46;
    var tags = '';
    if (labelNear) tags += letterTag(near + (side === 'left' ? 4 : -4), 34, labelNear);
    if (labelFar) tags += letterTag(far + (side === 'left' ? -4 : 4), 34, labelFar);
    var guide = labelNear ? '<line x1="' + near + '" y1="50" x2="' + near + '" y2="90" stroke="' + OUT + '" stroke-dasharray="4 4" stroke-width="2"/><line x1="' + far + '" y1="50" x2="' + far + '" y2="90" stroke="' + OUT + '" stroke-dasharray="4 4" stroke-width="2"/>' : '';
    return svg(320, 170, arrowDefs(id, BEAM) + src + b + beams + guide + tags, 'مصباح وكرة');
  };

  A.sunEarthSides = function (side, shaded, labelNear, labelFar) {
    var id = uid('ar');
    var sx = side === 'left' ? 42 : 278;
    var ex = 170;
    var beams = '';
    [-22, 0, 22].forEach(function (dy) {
      beams += side === 'left' ? arrow(80, 90 + dy, 110, 90 + dy, BEAM, id) : arrow(240, 90 + dy, 210, 90 + dy, BEAM, id);
    });
    var near = side === 'left' ? ex - 46 : ex + 46;
    var far = side === 'left' ? ex + 46 : ex - 46;
    var tags = '';
    if (labelNear) tags += letterTag(near, 30, labelNear) + '<line x1="' + near + '" y1="46" x2="' + near + '" y2="88" stroke="#fff" stroke-dasharray="4 4" stroke-width="2"/>';
    if (labelFar) tags += letterTag(far, 30, labelFar) + '<line x1="' + far + '" y1="46" x2="' + far + '" y2="88" stroke="#fff" stroke-dasharray="4 4" stroke-width="2"/>';
    return svg(320, 170, '<rect width="320" height="170" rx="14" fill="#101a3a"/>' + arrowDefs(id, BEAM) + sun(sx, 90, 26) + beams + earth(ex, 90, 46, shaded ? side : 'none') + tags, 'الشمس والأرض');
  };

  // كرة مظلّلة من جهة وثلاثة أماكن محتملة للمصباح مرقّمة.
  A.whereIsLamp = function (litSide) {
    var b = ball(160, 95, 44, litSide);
    var spots = [[60, 95, '١'], [160, 28, '٢'], [260, 95, '٣']];
    var tags = spots.map(function (s) {
      return '<rect x="' + (s[0] - 22) + '" y="' + (s[1] - 22) + '" width="44" height="44" rx="10" fill="#fff" stroke="' + OUT + '" stroke-width="2.5" stroke-dasharray="5 4"/>' + text(s[0], s[1] + 7, s[2], 22);
    }).join('');
    return svg(320, 160, b + tags, 'أين المصباح');
  };

  // مصدر ضوء وكرة عليها علامة. markAt: 'near' | 'far'. marks: مصفوفة علامات [{at, color, shape}]
  A.lampBallMarks = function (side, marks, source) {
    var id = uid('ar');
    var bx = 165, r = 46;
    var sx = side === 'left' ? 48 : 282;
    var beams = '';
    [-22, 0, 22].forEach(function (dy) {
      beams += side === 'left' ? arrow(80, 88 + dy, 108, 88 + dy, BEAM, id) : arrow(250, 88 + dy, 222, 88 + dy, BEAM, id);
    });
    var src = source === 'sun' ? sun(sx, 88, 24) : flashlight(sx, 88, side === 'left' ? 1 : -1, true);
    var body = source === 'sun' ? earth(bx, 88, r, 'none') : ball(bx, 88, r, 'none');
    var mk = marks.map(function (m) {
      var nearX = side === 'left' ? bx - r * 0.72 : bx + r * 0.72;
      var farX = side === 'left' ? bx + r * 0.72 : bx - r * 0.72;
      var x = m.at === 'near' ? nearX : farX;
      return m.shape === 'dot' ? dotMark(x, 88, 10, m.color) : star(x, 88, 14, m.color);
    }).join('');
    var bg = source === 'sun' ? '<rect width="330" height="170" rx="14" fill="#101a3a"/>' : '';
    return svg(330, 170, bg + arrowDefs(id, BEAM) + src + beams + body + mk, 'علامة على الكرة');
  };

  // ===== الدوران =====
  A.spinningTop = function (withArrow) {
    var id = uid('ar');
    var top = '<path d="M60,84 L38,52 Q60,36 82,52 z" fill="#e53935" stroke="' + OUT + '" stroke-width="3"/><rect x="56" y="30" width="8" height="12" fill="' + OUT + '"/><ellipse cx="60" cy="50" rx="22" ry="7" fill="#ff8a80" stroke="' + OUT + '" stroke-width="2"/>';
    var arr = withArrow ? arrowDefs(id, '#1e66f5') + '<path d="M28,30 A34,12 0 1,0 92,30" fill="none" stroke="#1e66f5" stroke-width="4" marker-end="url(#' + id + ')"/>' : '';
    return svg(120, 100, arr + top, 'دوّامة');
  };
  A.carRoad = function () {
    var id = uid('ar');
    return svg(120, 100, arrowDefs(id, '#1e66f5') + '<rect x="0" y="70" width="120" height="16" fill="#777"/><rect x="26" y="44" width="60" height="22" rx="6" fill="#ffb300" stroke="' + OUT + '" stroke-width="3"/><rect x="38" y="34" width="34" height="14" rx="4" fill="#ffe082" stroke="' + OUT + '" stroke-width="2"/><circle cx="40" cy="68" r="8" fill="' + OUT + '"/><circle cx="74" cy="68" r="8" fill="' + OUT + '"/>' + arrow(90, 20, 112, 20, '#1e66f5', id, 4), 'سيارة تسير');
  };
  A.childWalking = function () {
    var id = uid('ar');
    return svg(120, 100, arrowDefs(id, '#1e66f5') + '<circle cx="56" cy="20" r="10" fill="#ffcc99" stroke="' + OUT + '" stroke-width="2.5"/><line x1="56" y1="30" x2="56" y2="60" stroke="' + OUT + '" stroke-width="4"/><line x1="56" y1="40" x2="40" y2="52" stroke="' + OUT + '" stroke-width="4"/><line x1="56" y1="40" x2="72" y2="50" stroke="' + OUT + '" stroke-width="4"/><line x1="56" y1="60" x2="42" y2="86" stroke="' + OUT + '" stroke-width="4"/><line x1="56" y1="60" x2="70" y2="86" stroke="' + OUT + '" stroke-width="4"/>' + arrow(84, 22, 110, 22, '#1e66f5', id, 4), 'ولد يمشي');
  };

  // عجلة عليها نقطة حمراء وسهم دوران عكس عقارب الساعة. dotAt: 'top' | 'left' | 'right'
  A.wheel = function (dotAt, withArrow, w) {
    var id = uid('ar');
    var size = w || 120, c = size / 2, r = size * 0.3;
    var spokes = '';
    for (var i = 0; i < 4; i++) {
      var a = i * Math.PI / 4;
      spokes += '<line x1="' + (c + Math.cos(a) * r) + '" y1="' + (c + Math.sin(a) * r) + '" x2="' + (c - Math.cos(a) * r) + '" y2="' + (c - Math.sin(a) * r) + '" stroke="#90a4ae" stroke-width="3"/>';
    }
    var pos = { top: [c, c - r], left: [c - r, c], right: [c + r, c] }[dotAt];
    var arr = '';
    if (withArrow) {
      // قوس عكس عقارب الساعة من أعلى اليمين إلى أعلى اليسار
      arr = arrowDefs(id, '#1e66f5') + '<path d="M' + (c + r * 0.9) + ',' + (c - r * 1.15) + ' A' + (r * 1.45) + ',' + (r * 1.45) + ' 0 0,0 ' + (c - r * 0.9) + ',' + (c - r * 1.15) + '" fill="none" stroke="#1e66f5" stroke-width="4" marker-end="url(#' + id + ')"/>';
    }
    return svg(size, size, arr + '<circle cx="' + c + '" cy="' + c + '" r="' + r + '" fill="#eceff1" stroke="' + OUT + '" stroke-width="4"/>' + spokes + dotMark(pos[0], pos[1], size * 0.07, '#e53935'), 'عجلة');
  };

  // منظر من أعلى: كرة عليها نجمة و«أنت» تنظر إليها. starAt: 'near' (جهتك) | 'far' | 'side'
  A.topViewBall = function (starAt) {
    var c = 60, r = 26;
    var p = { near: [c, c + r - 8 + 6], far: [c, c - r + 8 - 6], side: [c + r - 8, c] }[starAt];
    var eye = '<g transform="translate(60,104)"><ellipse cx="0" cy="0" rx="14" ry="8" fill="#fff" stroke="' + OUT + '" stroke-width="2.5"/><circle cx="0" cy="0" r="4" fill="' + OUT + '"/></g>' + text(60, 128, 'أنت', 14);
    return svg(120, 132, '<circle cx="' + c + '" cy="' + c + '" r="' + r + '" fill="#ffccbc" stroke="' + OUT + '" stroke-width="3"/>' + star(p[0], p[1], 9, '#e53935') + eye, 'منظر من أعلى');
  };

  A.swivelChair = function () {
    var id = uid('ar');
    return svg(320, 178, arrowDefs(id, '#1e66f5') +
      '<rect x="20" y="10" width="280" height="22" rx="4" fill="#2e5d3a" stroke="' + OUT + '" stroke-width="3"/>' + text(160, 27, 'السبّورة', 15, '#ffffff') +
      '<circle cx="160" cy="98" r="26" fill="#90caf9" stroke="' + OUT + '" stroke-width="3"/>' +
      '<circle cx="160" cy="98" r="10" fill="#ffcc99" stroke="' + OUT + '" stroke-width="2"/>' +
      arrow(160, 74, 160, 44, '#e53935', id, 4) +
      '<path d="M196,120 A40,40 0 0,1 196,76" fill="none" stroke="#1e66f5" stroke-width="4" marker-end="url(#' + id + ')"/>' +
      '<rect x="20" y="146" width="280" height="8" fill="#bdbdbd"/>' + text(160, 172, 'الجدار الخلفي', 14), 'كرسي دوّار من أعلى');
  };

  // كرة من أعلى بملصقين ونافذة.
  A.windowBall = function () {
    return svg(320, 150,
      '<rect x="110" y="8" width="100" height="26" fill="#bbdefb" stroke="' + OUT + '" stroke-width="3"/>' + text(160, 27, 'النافذة', 14) +
      '<circle cx="160" cy="92" r="40" fill="#fff3e0" stroke="' + OUT + '" stroke-width="3"/>' +
      dotMark(160, 60, 11, '#e53935') + dotMark(160, 124, 11, '#1e66f5'), 'كرة بملصقين من أعلى');
  };

  A.exampleLampBall = function () { return A.lampBallSides('left', true, 'مضيئة', 'مظلمة'); };

  window.Art = A;
})();
