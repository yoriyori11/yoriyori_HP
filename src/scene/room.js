import personUrl from '../assets/person.png';
import alienUrl from '../assets/alien.png';

// 宇宙人。元の絵（360×573）には足がないので、体の下から前に出した足を描き足す。
const alien = (x, y, w, cls) => `<g class="${cls}"><g transform="translate(${x} ${y}) scale(${w / 360})">
<image href="${alienUrl}" width="360" height="573"></image>
<ellipse cx="180" cy="590" rx="112" ry="12" fill="#000" opacity=".22"></ellipse>
<ellipse cx="180" cy="548" rx="40" ry="14" fill="#8c8b67"></ellipse>
<ellipse cx="146" cy="556" rx="24" ry="30" fill="#8c8b67"></ellipse><ellipse cx="214" cy="556" rx="24" ry="30" fill="#8c8b67"></ellipse>
<ellipse cx="142" cy="584" rx="30" ry="17" fill="#7e7d5b"></ellipse><ellipse cx="218" cy="584" rx="30" ry="17" fill="#7e7d5b"></ellipse>
<ellipse cx="142" cy="586" rx="18" ry="10" fill="#a3a27c"></ellipse><ellipse cx="218" cy="586" rx="18" ry="10" fill="#a3a27c"></ellipse>
</g></g>`;
// 部屋の中の絵（SVG）。room は rooms.json の部屋に照明の色などを足したもの。
export const roomBase = (room) => `<svg aria-hidden="true" viewBox="0 0 1000 625" preserveAspectRatio="xMidYMid slice" style="position: absolute; inset: 0; width: 100%; height: 100%">
<defs>
<radialGradient id="roomGlow" gradientUnits="userSpaceOnUse" cx="500" cy="150" r="640"><stop offset="0" stop-color="${room.glow}" stop-opacity="${room.glowOp}"></stop><stop offset="1" stop-color="${room.glow}" stop-opacity="0"></stop></radialGradient>
<linearGradient id="nightWin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1633"></stop><stop offset=".7" stop-color="#2d4a7c"></stop><stop offset="1" stop-color="#6d6a8c"></stop></linearGradient>
<linearGradient id="tatamiG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a89660"></stop><stop offset="1" stop-color="#6c603e"></stop></linearGradient>
<radialGradient id="vig" cx=".5" cy=".45" r=".75"><stop offset=".6" stop-color="#0a0806" stop-opacity="0"></stop><stop offset="1" stop-color="#0a0806" stop-opacity=".75"></stop></radialGradient>
<filter id="paint2" x="-3%" y="-3%" width="106%" height="106%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="5"></feTurbulence><feDisplacementMap in="SourceGraphic" scale="3"></feDisplacementMap></filter>
<filter id="soft2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9"></feGaussianBlur></filter>
</defs>
<g filter="url(#paint2)">
<polygon points="0,0 1000,0 880,60 120,60" fill="#3a2e26"></polygon>
<rect x="120" y="60" width="760" height="340" fill="#8d7c64"></rect>
<polygon points="0,0 120,60 120,400 0,625" fill="#76674f"></polygon>
<polygon points="1000,0 880,60 880,400 1000,625" fill="#706149"></polygon>
<polygon points="120,400 880,400 1000,625 0,625" fill="url(#tatamiG)"></polygon>
<path d="M120 400L0 625M880 400L1000 625M310 400L250 625M690 400L750 625M500 400V625M72 490H928" stroke="#3b4a2c" stroke-width="4" fill="none"></path>
<rect x="120" y="98" width="760" height="10" fill="#5a4330"></rect>
<polygon points="0,70 120,98 120,108 0,84" fill="#5a4330"></polygon>
<polygon points="1000,70 880,98 880,108 1000,84" fill="#5a4330"></polygon>
<rect x="114" y="60" width="10" height="340" fill="#5a4330"></rect><rect x="876" y="60" width="10" height="340" fill="#5a4330"></rect>
<line x1="120" y1="400" x2="880" y2="400" stroke="#4a3a2a" stroke-width="5"></line>
<polygon points="12,90 108,110 108,418 12,600" fill="#d6ccb2"></polygon>
<path d="M60 100V509" stroke="#8a7a5c" stroke-width="2"></path>
<ellipse cx="48" cy="300" rx="3" ry="7" fill="#6a5a40"></ellipse><ellipse cx="72" cy="300" rx="3" ry="7" fill="#6a5a40"></ellipse>
<polygon points="905,142 965,128 965,250 905,240" fill="#efe8d8"></polygon>
<polygon points="905,142 965,128 965,140 905,154" fill="#c94a3a"></polygon>
<path d="M915 170h40M915 190h40M915 210h40" stroke="#b8ae98" stroke-width="2"></path>
<rect x="600" y="130" width="220" height="200" fill="url(#nightWin)"></rect>
<circle cx="770" cy="178" r="16" fill="#f6efd6"></circle>
<rect x="600" y="298" width="220" height="32" fill="#111a30"></rect>
<path d="M612 308h3v4h-3zM640 314h3v4h-3zM668 306h3v4h-3zM700 318h3v4h-3zM736 310h3v4h-3zM770 304h3v4h-3zM796 316h3v4h-3z" fill="#ffd28a"></path>
<rect x="600" y="130" width="220" height="200" fill="none" stroke="#c9c3b5" stroke-width="6"></rect>
<line x1="710" y1="130" x2="710" y2="330" stroke="#c9c3b5" stroke-width="4"></line>
<rect x="594" y="330" width="232" height="8" fill="#b8b2a4"></rect>
<rect x="568" y="118" width="40" height="236" fill="${room.curtain}"></rect>
<path d="M578 120v232M590 120v232M600 120v232" stroke="#00000033" stroke-width="3"></path>
<line x1="500" y1="0" x2="500" y2="108" stroke="#1e1a17" stroke-width="2"></line>
<path d="M448 134Q500 92 552 134Z" fill="${room.shade}"></path>
<line x1="522" y1="132" x2="522" y2="178" stroke="#d8d2c4" stroke-width="1"></line>
</g>
</svg>`;
export const roomLight = (room) => `<svg aria-hidden="true" viewBox="0 0 1000 625" preserveAspectRatio="xMidYMid slice" style="position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none">
<rect x="0" y="0" width="1000" height="625" fill="url(#roomGlow)" style="mix-blend-mode: screen"></rect>
<circle cx="500" cy="128" r="28" fill="${room.glow}" opacity="${room.glowOp}" filter="url(#soft2)"></circle>
<rect x="0" y="0" width="1000" height="625" fill="url(#vig)"></rect>
</svg>`;
export const themeArt = {
  lab: `<svg aria-hidden="true" viewBox="0 0 1000 625" preserveAspectRatio="xMidYMid slice" style="position: absolute; inset: 0; width: 100%; height: 100%">
<g filter="url(#paint2)">
<ellipse cx="430" cy="360" rx="240" ry="170" fill="#3ef2ff" opacity=".2" filter="url(#soft2)"></ellipse>
<path d="M520 400C560 450 600 500 650 560" stroke="#1e1e22" stroke-width="3" fill="none"></path>
<rect x="190" y="160" width="40" height="40" fill="#f3e27a" transform="rotate(-6 210 180)"></rect>
<rect x="236" y="178" width="40" height="40" fill="#f6b3c8" transform="rotate(5 256 198)"></rect>
<polygon points="240,440 640,440 670,470 210,470" fill="#6b4a30"></polygon>
<polygon points="210,470 670,470 670,484 210,484" fill="#4e3422"></polygon>
<rect x="226" y="484" width="14" height="52" fill="#4e3422"></rect><rect x="642" y="484" width="14" height="52" fill="#4e3422"></rect>
<rect x="330" y="290" width="200" height="150" rx="12" fill="#d8d0bc" stroke="#a59c86" stroke-width="3"></rect>
<rect x="348" y="306" width="164" height="112" rx="8" fill="#08262e"></rect>
<rect x="500" y="426" width="10" height="5" fill="#7fd36b"></rect>
<polygon points="360,446 520,446 532,462 348,462" fill="#cfc6b0"></polygon>
<path d="M362 451h150M358 456h158" stroke="#a9a08a" stroke-width="2"></path>
<rect x="582" y="418" width="24" height="24" rx="3" fill="#e6e0d4"></rect>
<rect x="248" y="400" width="58" height="10" fill="#d9c27a"></rect><rect x="254" y="410" width="54" height="10" fill="#a0473a"></rect><rect x="250" y="420" width="60" height="12" fill="#3d5a80"></rect>
<polygon points="420,560 580,560 600,612 400,612" fill="#4f6382"></polygon>
<polygon points="186,590 348,590 362,614 172,614" fill="#3d4d68"></polygon>
${alien(186, 362, 142, 's-type')}
</g>
</svg>`,
  studio: `<svg aria-hidden="true" viewBox="0 0 1000 625" preserveAspectRatio="xMidYMid slice" style="position: absolute; inset: 0; width: 100%; height: 100%">
<g filter="url(#paint2)">
<ellipse cx="370" cy="290" rx="230" ry="200" fill="#ffb0c8" opacity=".14" filter="url(#soft2)"></ellipse>
<rect x="150" y="140" width="70" height="90" fill="#efe9dc" transform="rotate(-5 185 185)"></rect>
<path d="M162 170q20-18 40 0t30 10M165 200q15 10 35-4" stroke="#7a6a58" stroke-width="2" fill="none"></path>
<rect x="196" y="236" width="60" height="76" fill="#e9e1cf" transform="rotate(6 226 274)"></rect>
<polygon points="700,330 790,320 800,400 705,400" fill="#c9bfa8"></polygon><polygon points="730,340 820,336 826,400 734,400" fill="#b5a98e"></polygon>
<line x1="370" y1="150" x2="370" y2="560" stroke="#6b4a30" stroke-width="6"></line>
<line x1="300" y1="565" x2="352" y2="150" stroke="#7a5636" stroke-width="8"></line><line x1="440" y1="565" x2="388" y2="150" stroke="#7a5636" stroke-width="8"></line>
<rect x="262" y="162" width="216" height="246" fill="#3a2a20"></rect>
<rect x="270" y="170" width="200" height="230" fill="#f3ede0"></rect>
<rect x="255" y="404" width="230" height="12" fill="#7a5636"></rect>
<polygon points="560,470 680,470 690,485 550,485" fill="#6b4a30"></polygon>
<rect x="560" y="485" width="10" height="80" fill="#4e3422"></rect><rect x="670" y="485" width="10" height="80" fill="#4e3422"></rect>
<rect x="566" y="440" width="22" height="30" fill="#e05a7a"></rect><rect x="594" y="445" width="22" height="25" fill="#5ab0e0"></rect><rect x="622" y="440" width="22" height="30" fill="#f0c040"></rect>
<rect x="650" y="440" width="20" height="30" fill="#c9c3b5"></rect>
<path d="M655 440L645 400M660 440L663 395M665 440L679 402" stroke="#4e3422" stroke-width="3"></path>
<ellipse cx="430" cy="575" rx="34" ry="8" fill="#e05a7a" opacity=".45"></ellipse><ellipse cx="500" cy="590" rx="20" ry="5" fill="#5ab0e0" opacity=".4"></ellipse>
${alien(452, 388, 132, 's-sway')}
</g>
</svg>`,
  gallery: `<svg aria-hidden="true" viewBox="0 0 1000 625" preserveAspectRatio="xMidYMid slice" style="position: absolute; inset: 0; width: 100%; height: 100%">
<g filter="url(#paint2)">
<path d="M130 150Q355 175 580 150" stroke="#d8d0bc" stroke-width="1.5" fill="none"></path>
<rect x="150" y="160" width="64" height="46" fill="#6f8fb0" stroke="#f3ede0" stroke-width="4"></rect>
<rect x="232" y="166" width="64" height="46" fill="#c99a6a" stroke="#f3ede0" stroke-width="4"></rect>
<rect x="314" y="168" width="64" height="46" fill="#7aa07a" stroke="#f3ede0" stroke-width="4"></rect>
<rect x="396" y="166" width="64" height="46" fill="#b07a8a" stroke="#f3ede0" stroke-width="4"></rect>
<rect x="478" y="160" width="64" height="46" fill="#8a9ab8" stroke="#f3ede0" stroke-width="4"></rect>
<path d="M180 152h4v12h-4zM262 158h4v12h-4zM344 160h4v12h-4zM426 158h4v12h-4zM508 152h4v12h-4z" fill="#c9a36a"></path>
<rect x="200" y="225" width="280" height="175" fill="#2b2216"></rect>
<rect x="212" y="236" width="256" height="153" fill="#e8dfc8"></rect>
<rect x="226" y="248" width="228" height="128" fill="#3b3024"></rect>
<polygon points="560,470 760,470 780,490 540,490" fill="#6b4a30"></polygon>
<rect x="552" y="490" width="10" height="50" fill="#4e3422"></rect><rect x="760" y="490" width="10" height="50" fill="#4e3422"></rect>
<rect x="615" y="432" width="24" height="10" fill="#2a2a2e"></rect>
<rect x="600" y="440" width="70" height="34" rx="4" fill="#2a2a2e"></rect>
<circle cx="635" cy="457" r="13" fill="#111" stroke="#777" stroke-width="3"></circle>
<g class="s-sway"><image href="${personUrl}" x="430" y="398" width="136" height="212"></image></g>
</g>
</svg>`,
  profile: `<svg aria-hidden="true" viewBox="0 0 1000 625" preserveAspectRatio="xMidYMid slice" style="position: absolute; inset: 0; width: 100%; height: 100%">
<g filter="url(#paint2)">
<rect x="180" y="140" width="140" height="160" fill="#4a3424"></rect>
<rect x="190" y="152" width="120" height="138" fill="#2a2230"></rect>
<rect x="720" y="320" width="120" height="92" rx="6" fill="#4a4038"></rect>
<rect x="732" y="332" width="80" height="66" rx="6" fill="#22343c"></rect>
<circle cx="826" cy="348" r="4" fill="#222"></circle><circle cx="826" cy="366" r="4" fill="#222"></circle>
<path d="M760 320L740 285M790 320L815 282M740 412v20M820 412v20" stroke="#222" stroke-width="2"></path>
<ellipse cx="500" cy="602" rx="300" ry="60" fill="#ff7a3a" opacity=".45" filter="url(#soft2)"></ellipse>
<g><image href="${personUrl}" x="425" y="262" width="150" height="233"></image></g>
<polygon points="250,488 750,488 790,605 210,605" fill="#b5523f"></polygon>
<path d="M300 500L285 600M380 500L372 600M460 500L456 600M540 500L544 600M620 500L628 600M700 500L715 600" stroke="#d9785e" stroke-width="6" opacity=".6"></path>
<polygon points="300,450 700,450 745,488 255,488" fill="#8a5a36"></polygon>
<polygon points="255,488 745,488 745,496 255,496" fill="#6b4428"></polygon>
<ellipse cx="445" cy="452" rx="46" ry="12" fill="#a3763e"></ellipse>
<circle cx="424" cy="442" r="12" fill="#f08a24"></circle><circle cx="448" cy="436" r="12" fill="#f39a34"></circle><circle cx="470" cy="443" r="11" fill="#ec8420"></circle>
<rect x="560" y="430" width="20" height="20" rx="3" fill="#5d7a6a"></rect>
<ellipse cx="672" cy="430" rx="22" ry="22" fill="#3e3530"></ellipse>
<ellipse cx="664" cy="438" rx="10" ry="12" fill="#6a5a50"></ellipse>
<path class="s-tail" d="M692 448q22 -4 18 -32" stroke="#3e3530" stroke-width="6" fill="none" stroke-linecap="round"></path>
<g class="s-head"><circle cx="660" cy="402" r="15" fill="#3e3530"></circle><path d="M648 396L650 382L658 392ZM662 390L671 380L673 395Z" fill="#3e3530"></path><ellipse cx="655" cy="402" rx="2.2" ry="3" fill="#d9e86a"></ellipse><ellipse cx="666" cy="402" rx="2.2" ry="3" fill="#d9e86a"></ellipse></g>
</g>
</svg>`,
  vacant: `<svg aria-hidden="true" viewBox="0 0 1000 625" preserveAspectRatio="xMidYMid slice" style="position: absolute; inset: 0; width: 100%; height: 100%">
<rect x="0" y="0" width="1000" height="625" fill="#0b1020" opacity=".5"></rect>
<polygon points="600,130 820,130 900,560 560,560" fill="#b8cdf0" opacity=".06"></polygon>
<polygon points="600,400 820,400 900,560 560,560" fill="#b8cdf0" opacity=".22"></polygon>
<path d="M710 400L730 560" stroke="#0b1020" stroke-width="6" opacity=".35"></path>
<g filter="url(#paint2)">
<rect x="220" y="160" width="110" height="140" fill="#e6dfcc"></rect>
<rect x="216" y="154" width="30" height="12" fill="#f0e8c0" opacity=".8"></rect><rect x="304" y="154" width="30" height="12" fill="#f0e8c0" opacity=".8"></rect>
<g font-family="Zen Kaku Gothic New, sans-serif" font-weight="700" fill="#3a2a1c" text-anchor="middle"><text x="275" y="218" font-size="24">入居者</text><text x="275" y="252" font-size="24">募集</text><text x="275" y="284" font-size="10" font-weight="400">よりより荘 管理人</text></g>
</g>
<g fill="#dfe8ff" opacity=".55"><circle cx="640" cy="250" r="1.6"></circle><circle cx="690" cy="300" r="1.2"></circle><circle cx="722" cy="222" r="1.8"></circle><circle cx="760" cy="282" r="1.3"></circle><circle cx="662" cy="352" r="1.5"></circle></g>
</svg>`
};
// 作品の画像をはめ込む場所（16:10 の絵に対する %）
export const slots = {
  lab: { left: 34.8, top: 49, width: 16.4, height: 17.9, label: '作品のスクリーンショット', cls: 'slot-lab' },
  studio: { left: 27, top: 27.2, width: 20, height: 36.8, label: '作品画像', cls: 'slot-studio' },
  gallery: { left: 22.6, top: 39.7, width: 22.8, height: 20.5, label: '写真・映像', cls: 'slot-gallery' },
  profile: { left: 19, top: 24.3, width: 12, height: 22.1, label: 'プロフィール画像', cls: 'slot-profile' }
};
