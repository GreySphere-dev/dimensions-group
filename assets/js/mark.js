/* Dimensions Group: the logo as a real 3D object (WebGL, no dependencies).
   The mark is six parts, one per vertical, and every part has a line of its own in the
   drawing behind it (.lines). The opening, played once:
     1. the lines draw in (CSS),
     2. each part travels along its line: arcs and rings turn around their own centre,
        the uprights rise, and the diagonal comes down last and locks the logo,
     3. the layers close up and one sweep of light crosses the finished mark.
   Then it holds still. After that it only moves when the visitor does: it turns with the
   pointer (or with scroll on touch), the layers open slightly, the light follows, and a
   vertical's part lifts forward in its own colour when that vertical is hovered or focused.
   Without WebGL the flat SVG logo inside [data-mark] stays in place.
   With prefers-reduced-motion the finished mark is drawn once and never moves. */
(function () {
  "use strict";
  var host = document.querySelector("[data-mark]");
  if (!host) return;

  /* Each part is a list of bars; each bar is [outer edge, inner edge] as x,y pairs.
     Order: upper arc, lower arc, right ring, left ring, diagonal, monogram. */
  var PARTS = [
    [[[-.641,.6501,-.623,.6731,-.6061,.6967,-.5883,.7195,-.5696,.7417,-.55,.7632,-.5297,.7839,-.5086,.8038,-.4867,.8229,-.4641,.8411,-.4409,.8584,-.417,.8749,-.3924,.8904,-.3673,.9049,-.3417,.9185,-.3155,.9311,-.2889,.9427,-.2619,.9533,-.2345,.9628,-.2067,.9712,-.1787,.9786,-.1504,.9849,-.1218,.9901,-.0931,.9943,-.0642,.9973,-.0353,.9992,-.0063,1,.0227,.9997,.0517,.9982,.0806,.9957,.1094,.9921,.138,.9873,.1665,.9815,.1946,.9746,.2225,.9666,.2501,.9575,.2773,.9474,.3041,.9363,.3304,.9241,.3563,.9109,.3816,.8968,.4064,.8817,.4306,.8656,.4541,.8487,.477,.8308,.4992,.8121,.5206,.7926,.5413,.7722,.5612,.7511,.5803,.7292,.5985,.7066,.6158,.6834,.6323,.6594,.6478,.6349,.6623,.6098,.6759,.5842,.6885,.558],[-.547,.6501,-.5436,.6182,-.5288,.6388,-.5132,.6587,-.4969,.6781,-.4799,.6968,-.4621,.7149,-.4437,.7322,-.4246,.7488,-.4049,.7647,-.3846,.7799,-.3638,.7942,-.3424,.8078,-.3205,.8205,-.2981,.8323,-.2753,.8433,-.2521,.8534,-.2285,.8626,-.2046,.8709,-.1804,.8783,-.1559,.8847,-.1312,.8902,-.1063,.8948,-.0812,.8984,-.056,.901,-.0308,.9027,-.0055,.9034,.0198,.9031,.0451,.9019,.0703,.8996,.0955,.8965,.1204,.8923,.1452,.8872,.1698,.8812,.1941,.8742,.2182,.8663,.2419,.8575,.2653,.8478,.2883,.8372,.3108,.8257,.3329,.8134,.3546,.8002,.3757,.7862,.3962,.7714,.4162,.7558,.4355,.7395,.4542,.7224,.4723,.7047,.4896,.6863,.5062,.6672,.5221,.6475,.5373,.6272,.5516,.6063,.5651,.5849,.5778,.563,.5896,.5406,.6006,.5178]]],
    [[[.6436,-.6214,.6328,-.6538,.6159,-.6793,.598,-.704,.5791,-.728,.5592,-.7512,.5385,-.7736,.5168,-.7951,.4944,-.8157,.4711,-.8353,.447,-.854,.4222,-.8718,.3968,-.8884,.3706,-.9041,.3439,-.9186,.3166,-.9321,.2888,-.9444,.2605,-.9556,.2318,-.9657,.2028,-.9745,.1733,-.9822,.1436,-.9886,.1137,-.9939,.0836,-.9979,.0534,-1.0007,.023,-1.0023,-.0074,-1.0026,-.0377,-1.0017,-.068,-.9995,-.0982,-.9961,-.1282,-.9915,-.1581,-.9857,-.1876,-.9786,-.2169,-.9704,-.2458,-.961,-.2743,-.9504,-.3023,-.9386,-.3299,-.9257,-.3569,-.9117,-.3834,-.8966,-.4092,-.8805,-.4343,-.8633,-.4587,-.8451,-.4824,-.8259,-.5053,-.8058,-.5274,-.7848,-.5486,-.7628,-.569,-.7401,-.5883,-.7165,-.6068,-.6921,-.6242,-.667,-.6406,-.6413,-.656,-.6148,-.6703,-.5878,-.6835,-.5602,-.6956,-.5321,-.7066,-.5035],[.5522,-.6214,.5537,-.6009,.5389,-.6231,.5232,-.6446,.5067,-.6655,.4893,-.6857,.4712,-.7052,.4522,-.7239,.4326,-.7419,.4122,-.759,.3911,-.7753,.3694,-.7907,.3472,-.8053,.3243,-.8189,.3009,-.8316,.277,-.8433,.2527,-.854,.228,-.8638,.2029,-.8725,.1774,-.8802,.1517,-.8869,.1257,-.8925,.0995,-.8971,.0732,-.9006,.0467,-.903,.0201,-.9044,-.0064,-.9047,-.033,-.9039,-.0595,-.902,-.0859,-.899,-.1122,-.895,-.1383,-.8899,-.1642,-.8838,-.1898,-.8766,-.2151,-.8684,-.24,-.8592,-.2645,-.849,-.2887,-.8377,-.3123,-.8255,-.3354,-.8124,-.358,-.7983,-.38,-.7834,-.4014,-.7675,-.4221,-.7508,-.4422,-.7333,-.4615,-.715,-.4801,-.6959,-.4978,-.676,-.5148,-.6555,-.5309,-.6343,-.5462,-.6124,-.5606,-.59,-.574,-.567,-.5865,-.5434,-.5981,-.5194,-.6087,-.4949,-.6183,-.4701]]],
    [[[-.4399,.5431,-.4081,.5734,-.3818,.5918,-.3547,.609,-.3269,.6249,-.2984,.6395,-.2693,.6527,-.2396,.6645,-.2095,.675,-.1789,.684,-.1479,.6916,-.1166,.6977,-.0851,.7024,-.0534,.7056,-.0216,.7073,.0102,.7075,.042,.7062,.0738,.7034,.1053,.6992,.1367,.6934,.1678,.6863,.1985,.6776,.2288,.6676,.2586,.6561,.2878,.6433,.3165,.629,.3445,.6135,.3718,.5967,.3983,.5786,.424,.5593,.4487,.5388,.4726,.5172,.4954,.4945,.5173,.4707,.538,.446,.5576,.4203,.576,.3937,.5933,.3663,.6093,.3381,.624,.3091,.6374,.2796,.6495,.2494,.6602,.2187,.6696,.1875,.6775,.1559,.6841,.124,.6892,.0918,.6928,.0594,.6951,.0268,.6958,-.0058,.6951,-.0384,.693,-.0709,.6894,-.1033,.6844,-.1355,.6779,-.1675,.67,-.1991,.6607,-.2303,.65,-.261,.638,-.2912,.6247,-.3208,.61,-.3498,.5941,-.378,.5769,-.4055,.5585,-.4321,.5389,-.4579],[-.393,.5013,-.3593,.5045,-.3362,.5207,-.3124,.5359,-.2879,.5499,-.2628,.5627,-.2372,.5744,-.2111,.5848,-.1845,.594,-.1576,.602,-.1303,.6086,-.1028,.614,-.0751,.6182,-.0472,.621,-.0192,.6224,.0088,.6226,.0368,.6215,.0648,.6191,.0926,.6153,.1202,.6103,.1475,.6039,.1745,.5963,.2012,.5875,.2274,.5774,.2532,.566,.2784,.5535,.3031,.5398,.3271,.525,.3504,.5091,.373,.4921,.3948,.474,.4158,.455,.4359,.435,.4551,.414,.4734,.3922,.4906,.3696,.5069,.3461,.522,.322,.5361,.2971,.5491,.2716,.5609,.2456,.5715,.219,.581,.1919,.5892,.1644,.5962,.1366,.6019,.1085,.6064,.0801,.6097,.0515,.6116,.0229,.6123,-.0059,.6117,-.0346,.6098,-.0633,.6066,-.0918,.6022,-.1202,.5965,-.1484,.5895,-.1762,.5814,-.2037,.572,-.2308,.5614,-.2574,.5496,-.2835,.5367,-.309,.5227,-.3339,.5076,-.3581,.4914,-.3815,.4742,-.4042]]],
    [[[-.5195,.4712,-.5382,.4489,-.5561,.4259,-.573,.4021,-.589,.3776,-.6039,.3525,-.6178,.3268,-.6307,.3005,-.6425,.2736,-.6533,.2463,-.6629,.2186,-.6714,.1905,-.6787,.1621,-.6849,.1333,-.69,.1044,-.6939,.0752,-.6966,.0459,-.6981,.0165,-.6984,-.0129,-.6976,-.0423,-.6955,-.0716,-.6923,-.1009,-.6879,-.13,-.6824,-.1588,-.6757,-.1874,-.6678,-.2157,-.6589,-.2437,-.6488,-.2712,-.6376,-.2983,-.6253,-.3249,-.612,-.351,-.5976,-.3765,-.5822,-.4013,-.5658,-.4255,-.5485,-.449,-.5303,-.4717,-.5111,-.4936,-.4911,-.5147,-.4702,-.5349,-.4486,-.5543,-.4262,-.5727,-.403,-.5901,-.3792,-.6066,-.3548,-.622,-.3297,-.6364,-.3041,-.6497,-.278,-.662,-.2514,-.6731,-.2244,-.6831,-.197,-.6919,-.1693,-.6996,-.1412,-.7061,-.113,-.7114,-.0845,-.7155,-.056,-.7184,-.0273,-.7201,.0014,-.7206,.0301,-.7199,.0588,-.718,.0874,-.7148,.1158,-.7105,.144,-.7049,.172,-.6982,.1996,-.6903,.227,-.6813,.2539,-.6711,.2804,-.6597,.3064,-.6473,.3319,-.6338,.3569,-.6192,.3812,-.6035,.4049,-.5869,.4279,-.5692],[-.4574,.4144,-.4739,.3948,-.4896,.3745,-.5045,.3535,-.5185,.332,-.5317,.3098,-.544,.2872,-.5553,.264,-.5657,.2403,-.5751,.2163,-.5836,.1919,-.5911,.1671,-.5975,.142,-.603,.1167,-.6074,.0912,-.6108,.0655,-.6132,.0397,-.6146,.0138,-.6149,-.0121,-.6141,-.038,-.6123,-.0639,-.6095,-.0897,-.6056,-.1153,-.6008,-.1407,-.5949,-.1659,-.588,-.1909,-.5801,-.2155,-.5712,-.2398,-.5613,-.2637,-.5505,-.2871,-.5388,-.3101,-.5261,-.3325,-.5126,-.3544,-.4982,-.3757,-.4829,-.3964,-.4669,-.4164,-.45,-.4357,-.4324,-.4543,-.414,-.4721,-.395,-.4892,-.3753,-.5054,-.3549,-.5208,-.3339,-.5353,-.3124,-.5489,-.2904,-.5616,-.2678,-.5733,-.2448,-.5841,-.2214,-.5939,-.1976,-.6027,-.1735,-.6105,-.1491,-.6172,-.1245,-.623,-.0996,-.6276,-.0746,-.6313,-.0494,-.6338,-.0242,-.6353,.0011,-.6358,.0264,-.6351,.0516,-.6334,.0767,-.6307,.1017,-.6268,.1266,-.622,.1512,-.616,.1755,-.6091,.1996,-.6011,.2233,-.5921,.2466,-.5821,.2695,-.5711,.292,-.5592,.3139,-.5464,.3354,-.5326,.3562,-.5179,.3765,-.5024]]],
    [[[-.641,.6501,-.547,.6501],[.547,-.6214,.6436,-.6214]],[[-.03,.0157,.017,-.0339],[-.4922,-.4595,-.4321,-.5144]]],
    [[[-.2546,.6162,-.1815,.6527],[-.2546,-.1723,-.1815,-.0992]],[[.1893,.6527,.2598,.6162],[.1893,-.1123,.2598,-.1854]],[[-.2441,.6527,-.1815,.5796],[0,.2846,0,.3786]],[[0,.3786,.1893,.5849],[.2389,.5352,.2389,.6423]],[[-.2546,-.2689,-.1815,-.1958],[-.2546,-.6319,-.1815,-.658]],[[.1893,-.188,.2598,-.2559],[.1893,-.658,.2598,-.6397]],[[-.1815,-.2611,-.1319,-.2063],[.1893,-.6423,.2598,-.6214]]]
  ];

  /* tint: vertical colour. at: resting depth. c + turn: centre and starting angle of the
     travel along an arc. from: starting offset (x, y, depth). wait/last: timing in ms. */
  var SETUP = [
    { tint: [.29, .37, .72], at: .05, c: [0, .243], turn: 2.5, from: [0, 0, .7], wait: 520, last: 1350 },
    { tint: [.76, .38, .25], at: .05, c: [0, -.244], turn: 2.5, from: [0, 0, .7], wait: 660, last: 1350 },
    { tint: [.76, .36, .48], at: 0, c: [0, -.007], turn: -3.3, from: [0, 0, -.5], wait: 260, last: 1500 },
    { tint: [.83, .60, .17], at: 0, c: [0, -.007], turn: -3.3, from: [0, 0, -.5], wait: 380, last: 1500 },
    { tint: [.18, .54, .50], at: .1, c: [0, 0], turn: 0, from: [-1.55, 1.54, .5], wait: 1500, last: 950 },
    { tint: [.48, .36, .71], at: -.09, c: [0, 0], turn: 0, from: [0, -1.25, -.35], wait: 900, last: 1200 }
  ];
  var LOCK = 2250, GLINT = 1150; /* when the diagonal is home; how long the light takes to cross */
  var HALF = .07, BEVEL = .01;

  var canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  var gl = canvas.getContext("webgl", { alpha: true, antialias: true, premultipliedAlpha: true });
  if (!gl) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------- Geometry: bevelled, extruded bars ---------- */
  function build(bars) {
    var out = [];
    var push = function (p, z, n, nz) {
      var l = Math.hypot(n[0], n[1], nz) || 1;
      out.push(p[0], p[1], z, n[0] / l, n[1] / l, nz / l);
    };
    bars.forEach(function (bar) {
      var pts = function (a) { var r = []; for (var i = 0; i < a.length; i += 2) r.push([a[i], a[i + 1]]); return r; };
      var o = pts(bar[0]), inn = pts(bar[1]), m = o.length;
      var loop = o.concat(inn.slice().reverse()), n = loop.length, area = 0, k;
      for (k = 0; k < n; k++) { var a = loop[k], b = loop[(k + 1) % n]; area += a[0] * b[1] - b[0] * a[1]; }
      var s = area > 0 ? 1 : -1;
      var edge = loop.map(function (p, i) {
        var q = loop[(i + 1) % n], dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy) || 1;
        return [s * dy / l, -s * dx / l];
      });
      var inset = loop.map(function (p, i) {
        var e0 = edge[(i + n - 1) % n], e1 = edge[i], d = Math.max(1 + e0[0] * e1[0] + e0[1] * e1[1], .3);
        return [p[0] - (e0[0] + e1[0]) / d * BEVEL, p[1] - (e0[1] + e1[1]) / d * BEVEL];
      });
      var smooth = function (e, other) {
        return e[0] * other[0] + e[1] * other[1] > .9 ? [(e[0] + other[0]) / 2, (e[1] + other[1]) / 2] : e;
      };
      var quad = function (A, za, B, zb, i, nz) {
        var j = (i + 1) % n, n0 = smooth(edge[i], edge[(i + n - 1) % n]), n1 = smooth(edge[i], edge[j]);
        push(A[i], za, n0, nz); push(A[j], za, n1, nz); push(B[j], zb, n1, nz);
        push(A[i], za, n0, nz); push(B[j], zb, n1, nz); push(B[i], zb, n0, nz);
      };
      for (k = 0; k < n; k++) {
        quad(loop, HALF - BEVEL, inset, HALF, k, 1);
        quad(loop, -HALF, loop, HALF - BEVEL, k, 0);
      }
      var flat = [0, 0];
      for (k = 0; k < m - 1; k++) {
        [[inset, HALF, 1], [loop, -HALF, -1]].forEach(function (f) {
          var P = f[0], a = P[k], b = P[k + 1], c = P[n - 2 - k], d = P[n - 1 - k];
          [a, b, c, a, c, d].forEach(function (p) { push(p, f[1], flat, f[2]); });
        });
      }
    });
    return new Float32Array(out);
  }

  /* ---------- Shaders: black lacquer under soft studio light ---------- */
  var VS = "attribute vec3 p;attribute vec3 n;uniform mat4 m;uniform mat4 v;varying vec3 N;varying vec3 P;varying float F;varying float D;" +
    "void main(){F=n.z;D=p.x+p.y;vec4 w=m*vec4(p,1.);N=mat3(m[0].xyz,m[1].xyz,m[2].xyz)*n;P=w.xyz;gl_Position=v*w;}";
  var FS = "precision highp float;varying vec3 N;varying vec3 P;varying float F;varying float D;uniform vec3 tint;uniform float amt;uniform float eye;uniform float fade;uniform float glint;uniform vec2 lamp;" +
    "float box(vec3 r,vec3 d,float a,float b){return smoothstep(a,b,dot(r,normalize(d)));}" +
    "void main(){vec3 n=normalize(N),e=normalize(vec3(0.,0.,eye)-P),r=reflect(-e,n);" +
    "float f=.05+.95*pow(1.-max(dot(n,e),0.),4.);" +
    "float key=box(r,vec3(-.55+lamp.x,.75+lamp.y,.5),.62,.97),side=box(r,vec3(.95,.1,.25),.7,.98),low=box(r,vec3(-.1,-.9,.35),.55,1.);" +
    "float sweep=smoothstep(-.9,1.1,P.y*.7-P.x*.35+r.y*1.4);" +
    "vec3 studio=vec3(1.,.985,.95)*(key*1.05+sweep*.16)+vec3(.95,.86,.72)*(side*.55+low*.3);" +
    "float bevel=smoothstep(.3,.6,F)*(1.-smoothstep(.8,.95,F)),wall=1.-smoothstep(.1,.4,abs(F));" +
    "vec3 ink=vec3(.05,.05,.057)+studio*(.12+f*.5)+vec3(1.,.93,.8)*bevel*(.1+.75*key+.3*side+.25*sweep);" +
    "float d=.42+.5*max(dot(n,normalize(vec3(-.4,.6,.8))),0.);" +
    "vec3 paint=tint*(d+sweep*.28)+studio*(.1+f*.25);" +
    "vec3 col=mix(ink,paint,max(amt,wall*.92));" +
    "float g=(D-glint)*4.2;col+=vec3(1.,.9,.7)*exp(-g*g)*(.16+.55*bevel+.25*wall);" +
    "gl_FragColor=vec4(col*fade,fade);}";
  var shader = function (type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  var prog = gl.createProgram();
  gl.attachShader(prog, shader(gl.VERTEX_SHADER, VS));
  gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);
  var U = {};
  ["m", "v", "tint", "amt", "eye", "fade", "glint", "lamp"].forEach(function (k) { U[k] = gl.getUniformLocation(prog, k); });
  var aP = gl.getAttribLocation(prog, "p"), aN = gl.getAttribLocation(prog, "n");
  gl.enableVertexAttribArray(aP);
  gl.enableVertexAttribArray(aN);
  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  var parts = PARTS.map(function (bars, i) {
    var data = build(bars), buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    return { buf: buf, count: data.length / 6, set: SETUP[i], lift: 0, liftTo: 0 };
  });

  /* ---------- Matrices (column-major) ---------- */
  var mul = function (a, b) {
    var o = new Array(16);
    for (var c = 0; c < 4; c++) for (var r = 0; r < 4; r++) {
      o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
    }
    return o;
  };
  var rotate = function (ax, t) {
    var l = Math.hypot(ax[0], ax[1], ax[2]), x = ax[0] / l, y = ax[1] / l, z = ax[2] / l, c = Math.cos(t), s = Math.sin(t), k = 1 - c;
    return [x * x * k + c, y * x * k + z * s, z * x * k - y * s, 0, x * y * k - z * s, y * y * k + c, z * y * k + x * s, 0,
      x * z * k + y * s, y * z * k - x * s, z * z * k + c, 0, 0, 0, 0, 1];
  };

  /* ---------- State and drawing ---------- */
  var EYE = 5.2, FOV = 2 * Math.atan(1.52 / EYE);
  var REST = { yaw: -.4, pitch: .16 };
  /* Everything the visitor drives is a critically damped spring: it follows closely and never wobbles. */
  var spring = function (x, speed) { return { x: x, to: x, v: 0, w: speed }; };
  var yaw = spring(REST.yaw, 6), pitch = spring(REST.pitch, 6), open = spring(1, 5), lampX = spring(0, 5), lampY = spring(0, 5);
  var springs = [yaw, pitch, open, lampX, lampY];
  var step = function (s, dt) {
    if (reduce) { s.x = s.to; return false; }
    s.v += (s.w * s.w * (s.to - s.x) - 2 * s.w * s.v) * dt;
    s.x += s.v * dt;
    if (Math.abs(s.to - s.x) + Math.abs(s.v) > .0012) return true;
    s.x = s.to; s.v = 0;
    return false;
  };
  var start = null, RATE = fine ? 1 : 1.35; /* a shorter opening on touch screens */
  var raf = 0, visible = true, last = 0;

  function resize() {
    var r = canvas.getBoundingClientRect(), d = Math.min(Math.max(window.devicePixelRatio || 1, 1.5), 2);
    var w = Math.max(1, Math.round(r.width * d)), h = Math.max(1, Math.round(r.height * d));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
  }

  function draw(now) {
    raf = 0;
    if (!visible) return;
    var dt = Math.min((now - last) / 1000 || .016, .05), busy = false;
    last = now;
    var ease = 1 - Math.pow(.0018, dt);
    springs.forEach(function (s) { if (step(s, dt)) busy = true; });
    resize();
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

    var t = 1 / Math.tan(FOV / 2), asp = canvas.width / canvas.height, near = 1, far = 12;
    var fit = Math.min(1, asp / .82);
    var proj = [t * fit / asp, 0, 0, 0, 0, t * fit, 0, 0, 0, 0, (far + near) / (near - far), -1, 0, 0, 2 * far * near / (near - far), 0];
    var view = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, -EYE, 1];
    gl.uniformMatrix4fv(U.v, false, mul(proj, view));
    gl.uniform1f(U.eye, EYE);

    if (start === null) start = now;
    var clock = reduce ? 1e6 : (now - start) * RATE;
    if (clock < LOCK + GLINT + 200) busy = true;
    var swing = Math.pow(1 - Math.min(1, clock / (LOCK + 500)), 3); /* the whole mark turns to face the visitor */
    var closing = Math.max(0, Math.min(1, (clock - LOCK + 150) / 600));
    var apart = open.x + 1.6 * (1 - closing * closing * (3 - 2 * closing)); /* layers close up when the logo locks */
    gl.uniform1f(U.glint, clock < LOCK ? -9 : -2 + 4 * Math.min(1, (clock - LOCK) / GLINT));
    gl.uniform2f(U.lamp, lampX.x, lampY.x);

    var spun = mul(rotate([1, 0, 0], pitch.x + swing * .3), rotate([0, 1, 0], yaw.x - swing * .8));
    parts.forEach(function (part, i) {
      var s = part.set, q = Math.max(0, Math.min(1, (clock - s.wait) / s.last));
      var away = Math.pow(1 - q, 4);
      if (reduce) part.lift = part.liftTo; else {
        part.lift += (part.liftTo - part.lift) * ease;
        if (Math.abs(part.liftTo - part.lift) > .002) busy = true; else part.lift = part.liftTo;
      }
      if (q <= 0) return;
      var m = rotate([0, 0, 1], s.turn * away), c = m[0], n = m[1];
      m[12] = s.c[0] - c * s.c[0] + n * s.c[1] + s.from[0] * away;
      m[13] = s.c[1] - n * s.c[0] - c * s.c[1] + s.from[1] * away;
      m[14] = s.at * apart + s.from[2] * away + part.lift * .34;
      gl.uniformMatrix4fv(U.m, false, mul(spun, m));
      gl.uniform3fv(U.tint, s.tint);
      gl.uniform1f(U.amt, Math.max(part.lift, Math.min(1, away * 6)));
      gl.uniform1f(U.fade, Math.min(1, q * 5));
      gl.bindBuffer(gl.ARRAY_BUFFER, part.buf);
      gl.vertexAttribPointer(aP, 3, gl.FLOAT, false, 24, 0);
      gl.vertexAttribPointer(aN, 3, gl.FLOAT, false, 24, 12);
      gl.drawArrays(gl.TRIANGLES, 0, part.count);
    });
    host.setAttribute("data-state", busy ? "moving" : "still");
    if (busy) request();
  }
  function request() { if (!raf && visible) raf = requestAnimationFrame(draw); }

  host.appendChild(canvas);
  host.classList.add("gl");
  request();

  canvas.addEventListener("webglcontextlost", function (e) {
    e.preventDefault();
    visible = false;
    host.classList.remove("gl");
    canvas.remove();
  });
  if ("ResizeObserver" in window) new ResizeObserver(request).observe(canvas);
  else window.addEventListener("resize", request);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (en) {
      visible = en[0].isIntersecting && canvas.isConnected;
      if (visible) request();
    }).observe(host);
  }

  /* ---------- The visitor turns it ---------- */
  var hero = host.closest("section") || host;
  if (!reduce && fine) {
    hero.addEventListener("pointermove", function (e) {
      var x = e.clientX / window.innerWidth - .5, y = e.clientY / window.innerHeight - .5;
      yaw.to = REST.yaw + x * .8;
      pitch.to = REST.pitch + y * .42;
      lampX.to = x * 1.5;
      lampY.to = -y * 1.1;
      open.to = 1.9;
      request();
    });
    hero.addEventListener("pointerleave", function () {
      yaw.to = REST.yaw; pitch.to = REST.pitch; lampX.to = lampY.to = 0; open.to = 1;
      request();
    });
  } else if (!reduce) {
    window.addEventListener("scroll", function () {
      var r = host.getBoundingClientRect();
      yaw.to = REST.yaw + Math.max(-.3, Math.min(1, 1 - (r.top + r.height / 2) / window.innerHeight * 1.4)) * .8;
      request();
    }, { passive: true });
  }

  /* ---------- A vertical in the index lifts its part and lights its line ---------- */
  document.querySelectorAll("[data-part]").forEach(function (link) {
    var key = link.getAttribute("data-part"), part = parts[+key];
    var line = host.querySelector('[data-line="' + key + '"]');
    var set = function (v) {
      return function () {
        part.liftTo = v;
        if (line) line.classList.toggle("on", !!v);
        request();
      };
    };
    link.addEventListener("pointerenter", set(1));
    link.addEventListener("pointerleave", set(0));
    link.addEventListener("focus", set(1));
    link.addEventListener("blur", set(0));
  });
})();
