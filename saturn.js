// Arka plan süsü: sağ altta, ekrandan taşan büyük bir Satürn silueti.
// Gezegen arkadan aydınlanmış gibi karanlık bir siluet: gövde arka plandan da koyu,
// şekli ışık tarafındaki ince kenar ışığı, çevresindeki hafif atmosfer ışıması ve
// soluk aydınlanan halkalarla belli olur.
// Gerçekçilik için:
//  - basık gezegen (kutup yarıçapı ekvatorunkinin ~%90'ı)
//  - enlem çizgilerine göre kıvrılan, çok düşük kontrastlı atmosfer bantları
//  - C / B / A halkaları, Cassini boşluğu, Encke aralığı ve ince F halkası
//  - halkanın arka yarısı gezegenin arkasında, ön yarısı önünde
//  - gezegenin halkalara düşen gölgesi (ışığın karşı tarafında, arkadaki halkada)
// Renkler CSS değişkenlerinden (--sat-*) gelir; gece/gündüz modunda kendiliğinden değişir.
// <div class="bg-saturn" aria-hidden="true"></div> içine yerleşir.
(function () {
  const host = document.querySelector(".bg-saturn");
  if (!host) return;

  const CX = 500, CY = 500;     // gezegen merkezi (viewBox 1000×1000)
  const R = 215;                // ekvator yarıçapı
  const RP = R * 0.9;           // kutup yarıçapı (basıklık)
  const K = 0.3;                // halka düzleminin izdüşüm basıklığı (görüş eğimi: sin i)
  const COSI = Math.sqrt(1 - K * K);
  const ROT = -16;              // tüm sistemin ekrandaki yatıklığı (derece)

  // halkalar: [iç yarıçap, dış yarıçap, opaklık] — gezegen yarıçapı cinsinden
  const RINGS = [
    [1.24, 1.53, 0.25],   // C halkası (soluk)
    [1.53, 1.95, 0.8],    // B halkası (en yoğun)
    [1.99, 2.24, 0.55],   // A halkası (Cassini boşluğundan sonra)
  ];
  const ENCKE = 2.21, F_RING = 2.33;

  const v = n => `var(--sat-${n})`;
  const ring = (r1, r2, op) => {
    const r = (r1 + r2) / 2 * R, w = (r2 - r1) * R;
    return `<circle r="${r.toFixed(1)}" fill="none" stroke="${v("ring")}" stroke-opacity="${op}" stroke-width="${w.toFixed(1)}"/>`;
  };
  // halka içi ince yoğunluk dalgaları: halkalara doku verir
  let ringlets = "";
  for (let i = 0; i < 16; i++) {
    const t = 1.55 + i * 0.026;
    ringlets += `<circle r="${(t * R).toFixed(1)}" fill="none" stroke="${v("body")}" stroke-opacity="${(0.12 + 0.12 * ((i * 7) % 3) / 2).toFixed(2)}" stroke-width="1.6"/>`;
  }
  for (let i = 0; i < 8; i++) {
    const t = 2.01 + i * 0.026;
    ringlets += `<circle r="${(t * R).toFixed(1)}" fill="none" stroke="${v("body")}" stroke-opacity="0.12" stroke-width="1.2"/>`;
  }
  const rings = RINGS.map(r => ring(...r)).join("") + ringlets +
    `<circle r="${(ENCKE * R).toFixed(1)}" fill="none" stroke="${v("body")}" stroke-opacity="0.6" stroke-width="2.5"/>` +
    `<circle r="${(F_RING * R).toFixed(1)}" fill="none" stroke="${v("ring")}" stroke-opacity="0.35" stroke-width="1.6"/>`;

  // atmosfer bantları: enlem φ'deki çember ekranda yukarı kaymış, basık bir elips olur.
  // Yalnızca ön yarısı (alt yay) görünür. Kutba yaklaştıkça bantlar incelir ve söner,
  // böylece tepe düz bir başlık gibi değil, yuvarlak bir küre gibi kapanır.
  const BANDS = [
    [-0.55, 16, 0.5], [-0.36, 22, 0.6], [-0.2, 14, 0.45], [-0.06, 26, 0.35],
    [0.12, 30, 0.55], [0.3, 18, 0.6], [0.47, 16, 0.45], [0.62, 10, 0.3], [0.74, 6, 0.18],
  ];
  const bands = BANDS.map(([phi, w, op]) => {
    const rx = R * Math.cos(phi), ry = rx * K, cy = CY - RP * Math.sin(phi) * COSI;
    return `<path d="M${(CX - rx).toFixed(1)},${cy.toFixed(1)} A${rx.toFixed(1)},${ry.toFixed(1)} 0 0 0 ${(CX + rx).toFixed(1)},${cy.toFixed(1)}" fill="none" stroke="${v("band")}" stroke-opacity="${op}" stroke-width="${w}"/>`;
  }).join("");

  const ringT = `translate(${CX},${CY}) scale(1,${K})`;
  const svg = `
<svg viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg" focusable="false">
  <defs>
    <!-- gezegenin çevresindeki ince atmosfer ışıması: siluetin kenarını belli eder -->
    <radialGradient id="satGlow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0.78" stop-color="${v("glow")}" stop-opacity="0.12"/>
      <stop offset="0.86" stop-color="${v("glow")}" stop-opacity="0.04"/>
      <stop offset="1" stop-color="${v("glow")}" stop-opacity="0"/>
    </radialGradient>
    <!-- kenar ışığı: sol üstte en parlak, sağ alta doğru söner -->
    <linearGradient id="satRim" x1="0.15" y1="0.1" x2="0.85" y2="0.9">
      <stop offset="0" stop-color="${v("rim")}" stop-opacity="0.45"/>
      <stop offset="0.25" stop-color="${v("rim")}" stop-opacity="0.15"/>
      <stop offset="0.44" stop-color="${v("rim")}" stop-opacity="0"/>
    </linearGradient>
    <!-- gövdenin ışık tarafında çok hafif yansıma: küreye hacim verir -->
    <radialGradient id="satVol" cx="0.3" cy="0.25" r="0.75">
      <stop offset="0" stop-color="${v("band")}" stop-opacity="0.9"/>
      <stop offset="1" stop-color="${v("body")}" stop-opacity="0"/>
    </radialGradient>
    <clipPath id="satBody"><ellipse cx="${CX}" cy="${CY}" rx="${R}" ry="${RP}"/></clipPath>
    <clipPath id="satBack"><rect x="-1200" y="-1200" width="2400" height="1200"/></clipPath>
    <clipPath id="satFront"><rect x="-1200" y="0" width="2400" height="1200"/></clipPath>
    <clipPath id="satRingArea"><g transform="${ringT}"><circle r="${(2.36 * R).toFixed(1)}"/></g></clipPath>
  </defs>

  <g transform="rotate(${ROT} ${CX} ${CY})">
    <!-- atmosfer ışıması (gezegenin arkasında) -->
    <ellipse cx="${CX}" cy="${CY}" rx="${R * 1.16}" ry="${RP * 1.16}" fill="url(#satGlow)"/>

    <!-- halkanın arka yarısı (gezegenin arkasında) -->
    <g transform="${ringT}" clip-path="url(#satBack)">${rings}</g>

    <!-- gezegenin halkalara düşen gölgesi: ışığın karşı tarafında, arkadaki halkanın sağı.
         Gezegenden önce çizilir; gezegen gövdesi onu örter, yalnızca halkada kalır. -->
    <g clip-path="url(#satRingArea)">
      <path d="M${CX + R * 0.15},${CY - RP * 0.98} L${CX + R * 2.6},${CY - R * 0.55} L${CX + R * 2.6},${CY - R * 0.05} L${CX + R * 0.55},${CY - RP * 0.2} Z"
        fill="${v("body")}" fill-opacity="0.85"/>
    </g>

    <!-- gezegen gövdesi: karanlık siluet -->
    <ellipse cx="${CX}" cy="${CY}" rx="${R}" ry="${RP}" fill="${v("body")}"/>
    <g clip-path="url(#satBody)">
      <ellipse cx="${CX}" cy="${CY}" rx="${R}" ry="${RP}" fill="url(#satVol)" opacity="0.5"/>
      ${bands}
    </g>
    <!-- kenar ışığı -->
    <ellipse cx="${CX}" cy="${CY}" rx="${R - 1}" ry="${RP - 1}" fill="none" stroke="url(#satRim)" stroke-width="2.2"/>

    <!-- halkanın ön yarısı (gezegenin önünde) -->
    <g transform="${ringT}" clip-path="url(#satFront)">${rings}</g>
  </g>
</svg>`;
  host.innerHTML = svg;
})();
