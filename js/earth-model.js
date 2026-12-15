/*
 * نموذج الشمس والأرض المشترك بين وضع الواقع المعزّز ووضع «عرض النموذج من دون كاميرا».
 *
 * قرارات علمية في النموذج:
 * - الشمس ثابتة في مكانها دائمًا، والأرض وحدها تدور حول محورها.
 * - الإضاءة ضوء موجّه (directional) قادم من جهة الشمس، فيكون نصف الأرض المواجه
 *   للشمس مضاءً والنصف الآخر مظلمًا. الضوء النقطي كان سيجعل الجزء المضاء أصغر من نصف الكرة.
 * - محور الأرض رأسي (من دون ميل 23.5°) تبسيطًا لتلميذ الصف الثاني؛ الميل لا يغيّر فكرة الدرس.
 * - الأرض تدور عكس عقارب الساعة إذا نظرنا إليها من فوق القطب الشمالي، كما في الواقع.
 *
 * نظام الإحداثيات: الشمس في جهة -x. موقع العلامة يُحدَّد بزاوية phi على خط الاستواء:
 * phi = 0 يعني أن العلامة تواجه الشمس تمامًا، وphi = 180 يعني الجهة المقابلة.
 * بعد دوران الأرض بزاوية spin تصبح الزاوية الفعلية phi + spin.
 */
(function () {
  'use strict';

  var EARTH_RADIUS = 0.42;
  var SUN_POSITION = { x: -1.15, y: 0, z: 0 };
  var EARTH_POSITION = { x: 0.32, y: 0, z: 0 };
  var SITE_LATITUDE = 35;

  function degToRad(d) { return d * Math.PI / 180; }

  // يكون الموقع في النهار إذا كانت زاويته الفعلية أقل من 90° عن اتجاه الشمس.
  function isFacingSun(phiDeg, spinDeg) {
    return Math.cos(degToRad(phiDeg + spinDeg)) > 0;
  }

  // خريطة مبسّطة مرسومة بالكود (ليست خريطة جغرافية دقيقة) حتى لا نعتمد على صور خارجية.
  function makeEarthTexture() {
    var canvas = document.createElement('canvas');
    canvas.width = 1024; canvas.height = 512;
    var ctx = canvas.getContext('2d');
    var sea = ctx.createLinearGradient(0, 0, 0, 512);
    sea.addColorStop(0, '#2a7fd4'); sea.addColorStop(0.5, '#1f6fc4'); sea.addColorStop(1, '#2a7fd4');
    ctx.fillStyle = sea; ctx.fillRect(0, 0, 1024, 512);
    var lands = [
      [140, 170, 95, 70, -0.3], [215, 300, 55, 95, 0.2], [470, 150, 70, 45, 0.1],
      [505, 290, 75, 105, -0.1], [640, 170, 150, 70, 0.05], [790, 330, 60, 40, 0.3],
      [600, 250, 30, 22, 0.4], [930, 140, 45, 30, 0], [330, 90, 50, 25, 0.2]
    ];
    lands.forEach(function (l) {
      ctx.save(); ctx.translate(l[0], l[1]); ctx.rotate(l[4]);
      ctx.fillStyle = '#3fae5a';
      ctx.beginPath(); ctx.ellipse(0, 0, l[2], l[3], 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#c9b36b';
      ctx.beginPath(); ctx.ellipse(l[2] * 0.2, l[3] * 0.1, l[2] * 0.45, l[3] * 0.35, 0.4, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    });
    ctx.fillStyle = '#f4f8ff';
    ctx.fillRect(0, 0, 1024, 26); ctx.fillRect(0, 486, 1024, 26);
    return canvas;
  }

  // لافتة نصية عربية: نرسم النص على canvas لأن خطوط A-Frame لا تدعم تشكيل الحروف العربية.
  function makeLabelCanvas(text, bg, fg) {
    var canvas = document.createElement('canvas');
    canvas.width = 512; canvas.height = 192;
    var ctx = canvas.getContext('2d');
    ctx.fillStyle = bg;
    var r = 60;
    ctx.beginPath();
    ctx.moveTo(r, 8); ctx.lineTo(512 - r, 8); ctx.quadraticCurveTo(504, 8, 504, r);
    ctx.lineTo(504, 192 - r); ctx.quadraticCurveTo(504, 184, 512 - r, 184);
    ctx.lineTo(r, 184); ctx.quadraticCurveTo(8, 184, 8, 192 - r);
    ctx.lineTo(8, r); ctx.quadraticCurveTo(8, 8, r, 8); ctx.fill();
    ctx.fillStyle = fg;
    var size = 120;
    ctx.font = 'bold ' + size + 'px "Segoe UI", Tahoma, "Noto Naskh Arabic", Arial, sans-serif';
    // نصغّر الخط إذا كان النص أطول من اللافتة.
    while (ctx.measureText(text).width > 460 && size > 40) {
      size -= 6;
      ctx.font = 'bold ' + size + 'px "Segoe UI", Tahoma, "Noto Naskh Arabic", Arial, sans-serif';
    }
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.direction = 'rtl';
    ctx.fillText(text, 256, 100);
    return canvas;
  }

  // يجعل اللافتة تواجه الكاميرا دائمًا مهما تغيّرت زاوية الهاتف.
  if (!AFRAME.components.billboard) {
    AFRAME.registerComponent('billboard', {
      init: function () {
        this.camQuat = new THREE.Quaternion();
        this.parentQuat = new THREE.Quaternion();
      },
      tick: function () {
        var cam = this.el.sceneEl.camera;
        if (!cam || !this.el.object3D.parent) return;
        cam.getWorldQuaternion(this.camQuat);
        this.el.object3D.parent.getWorldQuaternion(this.parentQuat);
        this.el.object3D.quaternion.copy(this.parentQuat.invert().multiply(this.camQuat));
      }
    });
  }

  function el(tag, attrs, parent) {
    var e = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    if (parent) parent.appendChild(e);
    return e;
  }

  var uid = 0;

  /**
   * يبني النموذج داخل rootEl ويعيد واجهة للتحكم به.
   */
  function buildModel(rootEl) {
    uid += 1;
    var targetId = 'earth-light-target-' + uid;

    // الإضاءة: ضوء محيط خافت مائل للأزرق حتى يبقى الجانب الليلي مرئيًا قليلًا، وضوء موجّه من الشمس.
    el('a-entity', { light: 'type: ambient; color: #6f86c9; intensity: 0.07' }, rootEl);
    el('a-entity', {
      id: targetId,
      position: EARTH_POSITION.x + ' ' + EARTH_POSITION.y + ' ' + EARTH_POSITION.z
    }, rootEl);
    el('a-entity', {
      light: 'type: directional; color: #fff6dc; intensity: 2.1; target: #' + targetId,
      position: SUN_POSITION.x + ' ' + SUN_POSITION.y + ' ' + SUN_POSITION.z
    }, rootEl);

    // الشمس: كرة مضيئة لا تتأثر بالإضاءة.
    el('a-sphere', {
      radius: 0.26, segments: 32,
      position: SUN_POSITION.x + ' ' + SUN_POSITION.y + ' ' + SUN_POSITION.z,
      material: 'shader: flat; color: #ffc62e'
    }, rootEl);

    // أسهم ثابتة تبيّن اتجاه ضوء الشمس نحو الأرض.
    [-0.2, 0, 0.2].forEach(function (dy) {
      el('a-cylinder', {
        radius: 0.018, height: 0.36,
        position: '-0.6 ' + dy + ' 0', rotation: '0 0 90',
        material: 'shader: flat; color: #ffd84a'
      }, rootEl);
      el('a-cone', {
        'radius-bottom': 0.05, 'radius-top': 0, height: 0.1,
        position: '-0.38 ' + dy + ' 0', rotation: '0 0 -90',
        material: 'shader: flat; color: #ffd84a'
      }, rootEl);
    });

    var pivot = el('a-entity', {
      position: EARTH_POSITION.x + ' ' + EARTH_POSITION.y + ' ' + EARTH_POSITION.z
    }, rootEl);

    // المحور ثابت لا يدور، ليرى التلميذ أن الأرض تدور حوله.
    el('a-cylinder', {
      radius: 0.008, height: EARTH_RADIUS * 2.7,
      material: 'shader: flat; color: #d9dde8'
    }, pivot);

    var spinEl = el('a-entity', { rotation: '0 0 0' }, pivot);
    var earth = el('a-sphere', {
      radius: EARTH_RADIUS, segments: 48,
      material: 'roughness: 1; metalness: 0'
    }, spinEl);
    earth.addEventListener('loaded', function () {
      var tex = new THREE.CanvasTexture(makeEarthTexture());
      if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
      var mesh = earth.getObject3D('mesh');
      if (mesh) { mesh.material.map = tex; mesh.material.needsUpdate = true; }
    });

    var state = { spin: 0, sites: {}, labels: [] };

    function setSpin(deg) {
      state.spin = deg;
      spinEl.object3D.rotation.y = degToRad(deg);
    }

    function animateSpin(deltaDeg, ms) {
      var start = state.spin;
      var duration = ms || 2600;
      return new Promise(function (resolve) {
        var t0 = performance.now();
        function step(now) {
          var t = Math.min(1, (now - t0) / duration);
          var eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
          setSpin(start + deltaDeg * eased);
          if (t < 1) requestAnimationFrame(step); else resolve();
        }
        requestAnimationFrame(step);
      });
    }

    // العلامة ابنٌ لجسم الأرض الدوّار، فتتحرك معها. رأسها بلون مسطّح لتبقى مرئية في الليل أيضًا.
    function addSite(id, color, phiDeg) {
      removeSite(id);
      var phi = degToRad(phiDeg);
      // العلامات على خط عرض 35° شمالًا حتى تبقى ظاهرة من زاوية نظر مائلة في كل الوضعيات.
      // حالة الليل/النهار لا تتغير بخط العرض لأن محور النموذج رأسي: يكفي cos(phi) > 0.
      var lat = degToRad(SITE_LATITUDE);
      var dir = new THREE.Vector3(-Math.cos(phi) * Math.cos(lat), Math.sin(lat), Math.sin(phi) * Math.cos(lat));
      var holder = el('a-entity', {}, spinEl);
      var stemPos = dir.clone().multiplyScalar(EARTH_RADIUS + 0.035);
      var headPos = dir.clone().multiplyScalar(EARTH_RADIUS + 0.09);
      var stem = el('a-cylinder', {
        radius: 0.012, height: 0.08,
        position: stemPos.x + ' ' + stemPos.y + ' ' + stemPos.z,
        material: 'shader: flat; color: #ffffff'
      }, holder);
      // نوجّه الساق على امتداد نصف القطر.
      stem.addEventListener('loaded', function () {
        stem.object3D.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
      });
      el('a-sphere', {
        radius: 0.05, segments: 16,
        position: headPos.x + ' ' + headPos.y + ' ' + headPos.z,
        material: 'shader: flat; color: ' + color
      }, holder);
      state.sites[id] = { el: holder, phi: phiDeg, color: color };
    }

    function removeSite(id) {
      var s = state.sites[id];
      if (s && s.el.parentNode) s.el.parentNode.removeChild(s.el);
      delete state.sites[id];
    }

    function clearSites() { Object.keys(state.sites).forEach(removeSite); }

    function siteIsDay(id) {
      var s = state.sites[id];
      return s ? isFacingSun(s.phi, state.spin) : null;
    }

    // لافتة ثابتة بجانب الأرض (لا تدور معها)؛ المواقع نسبةً إلى مركز الأرض.
    function addLabel(text, bg, fg, x, y, z) {
      var holder = el('a-entity', { position: x + ' ' + y + ' ' + z, billboard: '' }, pivot);
      var plane = el('a-plane', { width: 0.52, height: 0.195, material: 'shader: flat; transparent: true; side: double' }, holder);
      plane.addEventListener('loaded', function () {
        var tex = new THREE.CanvasTexture(makeLabelCanvas(text, bg, fg));
        if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
        var mesh = plane.getObject3D('mesh');
        mesh.material.map = tex; mesh.material.needsUpdate = true;
      });
      state.labels.push(holder);
    }

    function clearLabels() {
      state.labels.forEach(function (h) { if (h.parentNode) h.parentNode.removeChild(h); });
      state.labels = [];
    }

    return {
      setSpin: setSpin,
      animateSpin: animateSpin,
      getSpin: function () { return state.spin; },
      addSite: addSite,
      removeSite: removeSite,
      clearSites: clearSites,
      siteIsDay: siteIsDay,
      addLabel: addLabel,
      clearLabels: clearLabels
    };
  }

  window.DayNightModel = { build: buildModel, isFacingSun: isFacingSun };
})();
