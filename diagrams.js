/* ==========================================================================
   Inline SVG Scientific Diagrams (100% offline & GitHub Pages friendly)
   ========================================================================== */

window.DIAGRAMS = {
  caprolactam: `
    <svg viewBox="0 0 620 150" width="560" xmlns="http://www.w3.org/2000/svg" font-family="Inter, Arial, sans-serif">
      <rect width="620" height="150" rx="8" fill="#ffffff"/>
      <!-- n -->
      <text x="20" y="88" font-size="22" font-weight="600" fill="#0f172a">n</text>
      <!-- 7-membered caprolactam ring -->
      <polygon points="62,62 96,42 136,52 152,85 130,118 86,122 58,95" fill="none" stroke="#0f172a" stroke-width="2.4" stroke-linejoin="round"/>
      <!-- C=O double bond at top right -->
      <line x1="133" y1="51" x2="154" y2="28" stroke="#0f172a" stroke-width="2.2"/>
      <line x1="139" y1="56" x2="160" y2="33" stroke="#0f172a" stroke-width="2.2"/>
      <text x="157" y="29" font-size="20" font-weight="700" fill="#0f172a">O</text>
      <!-- NH label masking vertex -->
      <rect x="136" y="72" width="38" height="24" fill="#ffffff"/>
      <text x="140" y="91" font-size="19" font-weight="700" fill="#1e56f0">NH</text>
      <!-- Reaction arrow -->
      <line x1="200" y1="84" x2="310" y2="84" stroke="#0f172a" stroke-width="2.2"/>
      <polygon points="310,84 298,78 298,90" fill="#0f172a"/>
      <text x="255" y="72" font-size="15" text-anchor="middle" fill="#475569">xúc tác, t°</text>
      <!-- Polymer product -->
      <line x1="335" y1="84" x2="365" y2="84" stroke="#0f172a" stroke-width="2.2"/>
      <path d="M 358 56 Q 346 84 358 112" fill="none" stroke="#0f172a" stroke-width="2.4"/>
      <text x="370" y="91" font-size="20" font-weight="600" fill="#0f172a">HN—[CH<tspan dy="5" font-size="14">2</tspan><tspan dy="-5">]</tspan><tspan dy="5" font-size="14">5</tspan><tspan dy="-5">—CO</tspan></text>
      <path d="M 548 56 Q 560 84 548 112" fill="none" stroke="#0f172a" stroke-width="2.4"/>
      <line x1="541" y1="84" x2="574" y2="84" stroke="#0f172a" stroke-width="2.2"/>
      <text x="559" y="116" font-size="17" font-weight="700" fill="#0f172a">n</text>
      <text x="590" y="90" font-size="16" fill="#475569">(1)</text>
    </svg>
  `,

  recycling: `
    <svg viewBox="0 0 660 155" width="640" xmlns="http://www.w3.org/2000/svg" font-family="Inter, Arial, sans-serif">
      <rect width="660" height="155" rx="10" fill="#fefce8" stroke="#fde68a"/>
      <text x="330" y="25" text-anchor="middle" font-size="14" font-weight="800" fill="#1e40af">KÍ HIỆU NHẬN DẠNG POLYMER TÁI CHẾ</text>
      ${[
        { n: 1, code: 'PET', name1: 'Poly(ethylene', name2: 'terephthalate)' },
        { n: 2, code: 'HDPE', name1: 'High density', name2: 'polyethylene' },
        { n: 3, code: 'PVC', name1: 'Poly(vinyl', name2: 'chloride)' },
        { n: 4, code: 'LDPE', name1: 'Low density', name2: 'polyethylene' },
        { n: 5, code: 'PP', name1: 'Polypropylene', name2: '' },
        { n: 6, code: 'PS', name1: 'Polystyrene', name2: '' }
      ].map((item, idx) => {
        const cx = 60 + idx * 108;
        return `
          <g transform="translate(${cx}, 68)">
            <polygon points="0,-24 22,14 -22,14" fill="none" stroke="#0f172a" stroke-width="3.2" stroke-linejoin="round"/>
            <text x="0" y="8" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">${item.n}</text>
            <text x="0" y="34" text-anchor="middle" font-size="13" font-weight="800" fill="#dc2626">${item.code}</text>
            <text x="0" y="50" text-anchor="middle" font-size="10.5" fill="#1e293b">${item.name1}</text>
            <text x="0" y="63" text-anchor="middle" font-size="10.5" fill="#1e293b">${item.name2}</text>
          </g>
        `;
      }).join('')}
    </svg>
  `,

  boat: `
    <svg viewBox="0 0 460 140" width="420" xmlns="http://www.w3.org/2000/svg" font-family="Inter, Arial, sans-serif">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#e0f2fe"/>
          <stop offset="100%" stop-color="#f0f9ff"/>
        </linearGradient>
      </defs>
      <rect width="460" height="140" rx="8" fill="url(#sky)"/>
      <rect x="0" y="96" width="460" height="44" fill="#38bdf8" opacity="0.35"/>
      <!-- Boat hull -->
      <path d="M 65 88 L 385 84 L 352 110 L 82 110 Z" fill="#ffffff" stroke="#1e293b" stroke-width="2"/>
      <line x1="76" y1="98" x2="368" y2="96" stroke="#1e56f0" stroke-width="3"/>
      <!-- Cabin -->
      <path d="M 180 86 L 195 52 L 265 52 L 278 85 Z" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
      <rect x="200" y="58" width="54" height="18" rx="3" fill="#0284c7" opacity="0.75"/>
      <rect x="165" y="45" width="115" height="7" rx="3" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
      <!-- Engine -->
      <rect x="46" y="76" width="22" height="30" rx="4" fill="#1e293b"/>
      <text x="230" y="130" text-anchor="middle" font-size="11.5" font-weight="600" fill="#0369a1">Ứng dụng vật liệu sợi thủy tinh trong đóng tàu, thuyền</text>
    </svg>
  `,

  galvani_zncu: `
    <svg viewBox="0 0 560 250" width="520" xmlns="http://www.w3.org/2000/svg" font-family="Inter, Arial, sans-serif">
      <rect width="560" height="250" rx="10" fill="#ffffff"/>
      <!-- Wire & Voltmeter -->
      <polyline points="175,92 175,28 258,28" fill="none" stroke="#0f172a" stroke-width="2.5"/>
      <polyline points="302,28 385,28 385,92" fill="none" stroke="#9d174d" stroke-width="2.5"/>
      <circle cx="280" cy="28" r="18" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>
      <text x="280" y="34" text-anchor="middle" font-size="18" font-weight="800" fill="#0f172a">V</text>

      <!-- Left Beaker (ZnSO4) -->
      <rect x="130" y="140" width="110" height="86" fill="#e2e8f0" opacity="0.7"/>
      <polyline points="126,105 130,226 240,226 244,105" fill="none" stroke="#475569" stroke-width="2.5"/>
      <!-- Zn Electrode -->
      <rect x="165" y="88" width="20" height="122" fill="#94a3b8" stroke="#334155" stroke-width="1.8"/>
      <text x="150" y="128" font-size="15" font-weight="800" fill="#0f172a">Zn</text>
      <text x="64" y="64" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">cực âm</text>
      <text x="64" y="82" text-anchor="middle" font-size="13" font-weight="600" fill="#475569">(anode)</text>
      <text x="62" y="176" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">Dung dịch</text>
      <text x="62" y="194" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">ZnSO<tspan dy="4" font-size="10">4</tspan></text>
      <line x1="104" y1="184" x2="136" y2="184" stroke="#0f172a" stroke-width="2"/>

      <!-- Right Beaker (CuSO4) -->
      <rect x="320" y="140" width="110" height="86" fill="#bae6fd" opacity="0.8"/>
      <polyline points="316,105 320,226 430,226 434,105" fill="none" stroke="#475569" stroke-width="2.5"/>
      <!-- Cu Electrode -->
      <rect x="375" y="88" width="20" height="122" fill="#d97757" stroke="#7c2d12" stroke-width="1.8"/>
      <text x="350" y="128" font-size="15" font-weight="800" fill="#0f172a">Cu</text>
      <text x="494" y="64" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">cực dương</text>
      <text x="494" y="82" text-anchor="middle" font-size="13" font-weight="600" fill="#475569">(cathode)</text>
      <text x="498" y="176" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">Dung dịch</text>
      <text x="498" y="194" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">CuSO<tspan dy="4" font-size="10">4</tspan></text>
      <line x1="424" y1="184" x2="454" y2="184" stroke="#0f172a" stroke-width="2"/>

      <!-- Salt Bridge KCl -->
      <path d="M 218 168 L 218 100 Q 218 86 232 86 L 328 86 Q 342 86 342 100 L 342 168" fill="none" stroke="#94a3b8" stroke-width="14" stroke-linecap="round"/>
      <path d="M 218 168 L 218 100 Q 218 86 232 86 L 328 86 Q 342 86 342 100 L 342 168" fill="none" stroke="#e2e8f0" stroke-width="9" stroke-linecap="round"/>
      <text x="280" y="74" text-anchor="middle" font-size="15" font-weight="800" fill="#0369a1">KCl</text>
    </svg>
  `,

  galvani_abcde: `
    <svg viewBox="0 0 500 230" width="460" xmlns="http://www.w3.org/2000/svg" font-family="Inter, Arial, sans-serif">
      <rect width="500" height="230" rx="10" fill="#ffffff"/>
      <!-- Voltmeter -->
      <rect x="195" y="14" width="110" height="30" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
      <text x="250" y="34" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Voltmeter</text>
      <polyline points="78,66 78,29 195,29" fill="none" stroke="#0f172a" stroke-width="2.2"/>
      <polyline points="305,29 422,29 422,66" fill="none" stroke="#0f172a" stroke-width="2.2"/>

      <!-- Left beaker (B) -->
      <rect x="44" y="114" width="166" height="96" fill="#bfdbfe" opacity="0.65"/>
      <polyline points="40,94 44,210 210,210 214,94" fill="none" stroke="#475569" stroke-width="2.2"/>
      <rect x="66" y="64" width="24" height="122" fill="#cbd5e1" stroke="#334155" stroke-width="1.8"/>
      <text x="78" y="88" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">A</text>
      <text x="165" y="190" font-size="16" font-weight="800" fill="#1e293b">B</text>

      <!-- Right beaker (D) -->
      <rect x="290" y="114" width="166" height="96" fill="#bfdbfe" opacity="0.65"/>
      <polyline points="286,94 290,210 456,210 460,94" fill="none" stroke="#475569" stroke-width="2.2"/>
      <rect x="410" y="64" width="24" height="122" fill="#cbd5e1" stroke="#334155" stroke-width="1.8"/>
      <text x="422" y="88" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">E</text>
      <text x="335" y="190" font-size="16" font-weight="800" fill="#1e293b">D</text>

      <!-- Salt bridge C -->
      <path d="M 164 148 L 164 88 Q 164 74 180 74 L 320 74 Q 336 74 336 88 L 336 148" fill="none" stroke="#94a3b8" stroke-width="22" stroke-linecap="round"/>
      <text x="250" y="80" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">C</text>
    </svg>
  `,

  al_electrolysis: `
    <svg viewBox="0 0 600 250" width="560" xmlns="http://www.w3.org/2000/svg" font-family="Inter, Arial, sans-serif">
      <rect width="600" height="250" rx="10" fill="#f0fdf4" stroke="#bbf7d0"/>
      <!-- Power signs -->
      <text x="28" y="54" font-size="22" font-weight="900" fill="#dc2626">+</text>
      <text x="28" y="96" font-size="24" font-weight="900" fill="#1e56f0">−</text>
      <!-- Top Anode Bar (+) -->
      <rect x="52" y="42" width="380" height="12" fill="#e2e8f0" stroke="#334155" stroke-width="1.8"/>
      <!-- 5 Graphite Anode Rods (1) -->
      ${[125, 195, 265, 335, 405].map(x => `
        <rect x="${x}" y="54" width="24" height="92" fill="#64748b" stroke="#1e293b" stroke-width="1.6"/>
      `).join('')}

      <!-- Tank outer wall & Cathode lining (2) -->
      <polygon points="88,78 106,78 106,184 446,196 446,214 88,214" fill="#475569" stroke="#1e293b" stroke-width="1.8"/>
      <line x1="52" y1="88" x2="88" y2="88" stroke="#1e56f0" stroke-width="3"/>

      <!-- Molten Layer X (top - Al2O3 + cryolite) -->
      <rect x="106" y="84" width="340" height="72" fill="#bbf7d0" stroke="#15803d" stroke-width="1.2" opacity="0.85"/>
      <!-- Molten Layer Y (bottom - Al) -->
      <polygon points="106,156 446,156 446,196 106,184" fill="#cbd5e1" stroke="#334155" stroke-width="1.2"/>

      <!-- Tap pipe (Cửa tháo) -->
      <rect x="446" y="182" width="54" height="12" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.5"/>
      <text x="510" y="192" font-size="13" font-weight="700" fill="#0f172a">Cửa tháo</text>

      <!-- Labels & Callout lines -->
      <text x="16" y="22" font-size="13" font-weight="700" fill="#0f172a">Cực ...(1)... bằng than chì</text>
      <line x1="110" y1="26" x2="136" y2="68" stroke="#0f172a" stroke-width="1.5"/>

      <text x="415" y="22" font-size="13" font-weight="700" fill="#0f172a">Chất X nóng chảy</text>
      <line x1="468" y1="27" x2="430" y2="112" stroke="#0f172a" stroke-width="1.5"/>

      <text x="14" y="236" font-size="13" font-weight="700" fill="#0f172a">Chất Y nóng chảy</text>
      <line x1="88" y1="221" x2="162" y2="170" stroke="#0f172a" stroke-width="1.5"/>

      <rect x="200" y="216" width="186" height="24" rx="4" fill="#ffffff" stroke="#84cc16" stroke-width="1.5"/>
      <text x="293" y="233" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Cực ...(2)... bằng than chì</text>
      <line x1="255" y1="216" x2="255" y2="198" stroke="#0f172a" stroke-width="1.5"/>
    </svg>
  `
};
