// アパート外観の絵（SVG）。art は buildArt() が作る草・星・街並みなどのパス。
import personUrl from '../assets/person.png';
import alienUrl from '../assets/alien.png';
// 部屋ごとの窓。入居中は明かりと人影、空室は暗いまま。
const WIN = { 201: [290, 200, "#f6c983"], 202: [500, 200, "#f2bd7c"], 203: [710, 200, "#f6c983"], 101: [290, 430, "#f8d398"], 102: [500, 430, "#f6c983"], 103: [710, 430, "#f8d398"] };
const SIL = {
  201: `<g clip-path="url(#w201)"><g class="s-type"><image href="${alienUrl}" x="304" y="208" width="36" height="57" filter="url(#ink)"></image></g></g>`,
  202: `<g clip-path="url(#w202)"><g class="s-sway"><image href="${alienUrl}" x="522" y="210" width="34" height="54" filter="url(#ink)"></image></g></g>`,
  101: "<g clip-path=\"url(#w101)\"><ellipse cx=\"340\" cy=\"476\" rx=\"14\" ry=\"10\"></ellipse><g class=\"s-head\"><circle cx=\"330\" cy=\"462\" r=\"7\"></circle><path d=\"M324 458L325 449L330 456ZM331 456L336 449L337 458Z\"></path></g><path class=\"s-tail\" d=\"M353 480q12 -2 10 -16\" stroke=\"#4a3222\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"></path></g>",
  102: `<g clip-path="url(#w102)"><g class="s-walk"><image href="${personUrl}" x="512" y="438" width="34" height="53" filter="url(#ink)"></image></g></g>`
};
const windows = (vacant) => {
  const lit = Object.keys(WIN).filter((no) => !vacant.has(no));
  const glow = lit.map((no) => { const [x, y] = WIN[no]; return `<rect x="${x - 20}" y="${y - 15}" width="120" height="86" fill="#ffc77a" opacity=".5" filter="url(#soft)"></rect>`; }).join("\n");
  const panes = Object.entries(WIN).map(([no, [x, y, c]]) => `<rect x="${x}" y="${y}" width="80" height="56" fill="${vacant.has(no) ? "#2b3444" : c}" stroke="#3d3b36" stroke-width="4"></rect>`).join("\n");
  const clips = lit.map((no) => { const [x, y] = WIN[no]; return `<clipPath id="w${no}"><rect x="${x + 2}" y="${y + 2}" width="76" height="52"></rect></clipPath>`; }).join("\n");
  const people = lit.filter((no) => SIL[no]).map((no) => SIL[no]).join("\n");
  return `${glow}\n${panes}\n${clips}\n<g fill="#4a3222" opacity=".62" filter="url(#sil)">\n${people}\n</g>`;
};

// スマホの縦画面用の空。画面の上から屋根の後ろまで1枚でつながる（下端をそろえて敷く）
export const skyStars = (art) => `<svg class="skystars" aria-hidden="true" viewBox="0 0 1000 1600" preserveAspectRatio="xMidYMax slice" style="position: absolute; inset: 0; width: 100%; height: 100%">
<defs>
<linearGradient id="tallSkyG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#040a1c"></stop><stop offset=".4" stop-color="#0c1a3d"></stop><stop offset=".62" stop-color="#132a57"></stop><stop offset=".82" stop-color="#365989"></stop><stop offset="1" stop-color="#7d7a9c"></stop></linearGradient>
<radialGradient id="tallHalo"><stop offset="0" stop-color="#f7f0d8" stop-opacity=".45"></stop><stop offset=".4" stop-color="#cfd9f0" stop-opacity=".15"></stop><stop offset="1" stop-color="#cfd9f0" stop-opacity="0"></stop></radialGradient>
<linearGradient id="shootG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff" stop-opacity=".95"></stop><stop offset="1" stop-color="#ffffff" stop-opacity="0"></stop></linearGradient>
<linearGradient id="tallCloudG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c3d2ef"></stop><stop offset=".35" stop-color="#5873a6"></stop><stop offset="1" stop-color="#1a2b52"></stop></linearGradient>
</defs>
<rect width="1000" height="1600" fill="url(#tallSkyG)"></rect>
<g stroke-linecap="round">
<path d="${art.st2}" stroke="#ffffff" stroke-width="1.6" opacity=".5"></path><path d="${art.st1}" stroke="#fffbe8" stroke-width="2.6" opacity=".95"></path>
<g transform="translate(1000 330) scale(-1 1)"><path d="${art.st2}" stroke="#ffffff" stroke-width="1.6" opacity=".45"></path><path d="${art.st1}" stroke="#fffbe8" stroke-width="2.6" opacity=".8"></path></g>
<g transform="translate(0 660)"><path d="${art.st2}" stroke="#ffffff" stroke-width="1.4" opacity=".3"></path><path d="${art.st1}" stroke="#fffbe8" stroke-width="2.2" opacity=".55"></path></g>
</g>
<g aria-hidden="true"><circle class="tw" cx="40" cy="859" r="2.2" fill="#fffbe8" style="animation-delay: -0.8s; animation-duration: 4.3s"></circle><circle class="tw" cx="530" cy="326" r="3.3" fill="#fffbe8" style="animation-delay: -3.0s; animation-duration: 3.8s"></circle><circle class="tw" cx="670" cy="602" r="3.4" fill="#fffbe8" style="animation-delay: -1.0s; animation-duration: 3.4s"></circle><circle class="tw" cx="691" cy="658" r="1.7" fill="#fffbe8" style="animation-delay: -2.7s; animation-duration: 3.6s"></circle><circle class="tw" cx="889" cy="757" r="1.9" fill="#fffbe8" style="animation-delay: -2.1s; animation-duration: 4.8s"></circle><circle class="tw" cx="673" cy="609" r="2.9" fill="#fffbe8" style="animation-delay: -3.6s; animation-duration: 4.8s"></circle><circle class="tw" cx="382" cy="332" r="3.4" fill="#fffbe8" style="animation-delay: -1.3s; animation-duration: 2.8s"></circle><circle class="tw" cx="314" cy="416" r="2.2" fill="#fffbe8" style="animation-delay: -3.7s; animation-duration: 3.8s"></circle><circle class="tw" cx="711" cy="820" r="1.7" fill="#fffbe8" style="animation-delay: -1.1s; animation-duration: 3.9s"></circle><circle class="tw" cx="508" cy="409" r="2.0" fill="#fffbe8" style="animation-delay: -3.6s; animation-duration: 2.5s"></circle><circle class="tw" cx="376" cy="340" r="3.1" fill="#fffbe8" style="animation-delay: -3.7s; animation-duration: 3.7s"></circle><circle class="tw" cx="192" cy="395" r="2.2" fill="#fffbe8" style="animation-delay: -1.5s; animation-duration: 3.5s"></circle><circle class="tw" cx="346" cy="508" r="3.0" fill="#fffbe8" style="animation-delay: -0.9s; animation-duration: 4.8s"></circle><circle class="tw" cx="461" cy="807" r="3.0" fill="#fffbe8" style="animation-delay: -2.5s; animation-duration: 3.7s"></circle><circle class="tw" cx="505" cy="650" r="3.7" fill="#fffbe8" style="animation-delay: -1.6s; animation-duration: 4.2s"></circle><circle class="tw" cx="271" cy="558" r="2.4" fill="#fffbe8" style="animation-delay: -1.3s; animation-duration: 3.4s"></circle><circle class="tw" cx="771" cy="820" r="1.8" fill="#fffbe8" style="animation-delay: -3.3s; animation-duration: 2.6s"></circle><circle class="tw" cx="414" cy="168" r="1.8" fill="#fffbe8" style="animation-delay: -4.0s; animation-duration: 3.0s"></circle><circle class="tw" cx="622" cy="160" r="2.6" fill="#fffbe8" style="animation-delay: -2.4s; animation-duration: 2.8s"></circle><circle class="tw" cx="888" cy="826" r="3.6" fill="#fffbe8" style="animation-delay: -3.5s; animation-duration: 4.8s"></circle><circle class="tw" cx="740" cy="278" r="1.6" fill="#fffbe8" style="animation-delay: -1.0s; animation-duration: 2.6s"></circle><circle class="tw" cx="41" cy="585" r="2.1" fill="#fffbe8" style="animation-delay: -3.0s; animation-duration: 3.7s"></circle><circle class="tw" cx="673" cy="244" r="3.5" fill="#fffbe8" style="animation-delay: -0.9s; animation-duration: 3.4s"></circle><circle class="tw" cx="863" cy="137" r="2.7" fill="#fffbe8" style="animation-delay: -0.0s; animation-duration: 4.8s"></circle><circle class="tw" cx="626" cy="860" r="1.6" fill="#fffbe8" style="animation-delay: -3.6s; animation-duration: 2.9s"></circle><circle class="tw" cx="931" cy="539" r="3.1" fill="#fffbe8" style="animation-delay: -1.1s; animation-duration: 3.0s"></circle></g>
<g class="orion" aria-hidden="true">
<path d="M110 150L340 193M110 150L193 311M340 193L257 277M193 311L225 294M225 294L257 277M193 311L145 443M257 277L322 426" stroke="#cfd9f0" stroke-width="1.6" stroke-dasharray="2 6" stroke-linecap="round" opacity=".55" fill="none"></path>
<circle class="tw" cx="110" cy="150" r="5.5" fill="#ffb08a" style="animation-delay: -0.4s"></circle><circle cx="110" cy="150" r="16.5" fill="#ffb08a" opacity=".18"></circle><circle class="tw" cx="340" cy="193" r="4" fill="#e8eeff" style="animation-delay: -1.6s"></circle><circle cx="340" cy="193" r="12" fill="#e8eeff" opacity=".18"></circle><circle class="tw" cx="193" cy="311" r="4" fill="#f2f5ff" style="animation-delay: -2.2s"></circle><circle cx="193" cy="311" r="12" fill="#f2f5ff" opacity=".18"></circle><circle class="tw" cx="225" cy="294" r="4.4" fill="#f2f5ff" style="animation-delay: -0.9s"></circle><circle cx="225" cy="294" r="13.200000000000001" fill="#f2f5ff" opacity=".18"></circle><circle class="tw" cx="257" cy="277" r="3.8" fill="#f2f5ff" style="animation-delay: -3.1s"></circle><circle cx="257" cy="277" r="11.399999999999999" fill="#f2f5ff" opacity=".18"></circle><circle class="tw" cx="145" cy="443" r="3.8" fill="#e8eeff" style="animation-delay: -1.2s"></circle><circle cx="145" cy="443" r="11.399999999999999" fill="#e8eeff" opacity=".18"></circle><circle class="tw" cx="322" cy="426" r="5.5" fill="#cfe0ff" style="animation-delay: -2.7s"></circle><circle cx="322" cy="426" r="16.5" fill="#cfe0ff" opacity=".18"></circle>
</g>
<g class="shoot" style="animation-duration: 9s; animation-delay: 1.5s"><line x1="760" y1="120" x2="910" y2="30" stroke="url(#shootG)" stroke-width="3" stroke-linecap="round"></line><circle cx="760" cy="120" r="3.2" fill="#ffffff"></circle></g><g class="shoot" style="animation-duration: 13s; animation-delay: 6s"><line x1="560" y1="420" x2="710" y2="330" stroke="url(#shootG)" stroke-width="3" stroke-linecap="round"></line><circle cx="560" cy="420" r="3.2" fill="#ffffff"></circle></g><g class="shoot" style="animation-duration: 17s; animation-delay: 11s"><line x1="900" y1="700" x2="1050" y2="610" stroke="url(#shootG)" stroke-width="3" stroke-linecap="round"></line><circle cx="900" cy="700" r="3.2" fill="#ffffff"></circle></g>
<circle cx="720" cy="330" r="190" fill="url(#tallHalo)"></circle>
<circle cx="720" cy="330" r="40" fill="#f8f1da"></circle>
<g transform="translate(0 600)">
<path d="${art.cl1}" fill="url(#tallCloudG)" opacity=".92"></path>
<path d="${art.cl2}" fill="url(#tallCloudG)" opacity=".85"></path>
<path d="${art.cl3}" fill="url(#tallCloudG)" opacity=".7"></path>
</g>
<g transform="translate(260 180) scale(.8)" opacity=".55"><path d="${art.cl2}" fill="url(#tallCloudG)"></path></g>
<g class="ufo"><g transform="translate(-120 520) scale(1.4)">
<polygon class="beam" points="-12,8 12,8 34,40 -34,40" fill="#d4ff9a" opacity=".3"></polygon>
<ellipse cx="0" cy="-4" rx="15" ry="12" fill="#cfe8ff" opacity=".85"></ellipse>
<ellipse cx="0" cy="3" rx="38" ry="9" fill="#9aa7c0"></ellipse>
<ellipse cx="0" cy="1" rx="38" ry="3" fill="#dfe6f2" opacity=".6"></ellipse>
<g class="blink"><circle cx="-24" cy="5" r="2.4" fill="#ff7a6a"></circle><circle cx="0" cy="7" r="2.4" fill="#ffe27a"></circle><circle cx="24" cy="5" r="2.4" fill="#8ff7ff"></circle></g>
</g></g>
</svg>`;
export const sky = (art) => `<svg viewBox="0 0 1000 625" preserveAspectRatio="xMidYMid slice" style="width: 100%; height: 100%; display: block">
<defs>
<linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#060e24"></stop><stop offset=".45" stop-color="#132a57"></stop><stop offset=".78" stop-color="#365989"></stop><stop offset="1" stop-color="#7d7a9c"></stop></linearGradient>
<radialGradient id="halo"><stop offset="0" stop-color="#f7f0d8" stop-opacity=".45"></stop><stop offset=".4" stop-color="#cfd9f0" stop-opacity=".15"></stop><stop offset="1" stop-color="#cfd9f0" stop-opacity="0"></stop></radialGradient>
<linearGradient id="cloudG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c3d2ef"></stop><stop offset=".35" stop-color="#5873a6"></stop><stop offset="1" stop-color="#1a2b52"></stop></linearGradient>
</defs>
<rect width="1000" height="625" fill="url(#skyG)"></rect>
<path d="${art.st2}" stroke="#ffffff" stroke-width="1.3" stroke-linecap="round" opacity=".5"></path>
<path d="${art.st1}" stroke="#fffbe8" stroke-width="2.2" stroke-linecap="round" opacity=".95"></path>
<path d="${art.cl1}" fill="url(#cloudG)" opacity=".92"></path>
<path d="${art.cl2}" fill="url(#cloudG)" opacity=".85"></path>
<path d="${art.cl3}" fill="url(#cloudG)" opacity=".7"></path>
</svg>`;
export const city = (art) => `<svg viewBox="0 0 1000 625" preserveAspectRatio="xMidYMid slice" style="width: 100%; height: 100%; display: block">
<defs><linearGradient id="hazeG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2a07a" stop-opacity="0"></stop><stop offset="1" stop-color="#e2a07a" stop-opacity=".35"></stop></linearGradient></defs>
<rect x="0" y="400" width="1000" height="170" fill="url(#hazeG)"></rect>
<path d="${art.cb}" fill="#121b36"></path>
<path d="${art.cw}" fill="#ffd28a" opacity=".75"></path>
<rect x="946" y="300" width="8" height="260" fill="#121b36"></rect>
<circle cx="950" cy="298" r="3" fill="#ff5a4a"></circle>
<rect x="0" y="538" width="1000" height="22" fill="#1c2232"></rect>
<line x1="0" y1="538.5" x2="1000" y2="538.5" stroke="#3a4258" stroke-width="1.5"></line>
<line x1="0" y1="549" x2="1000" y2="549" stroke="#b8b08a" stroke-width="1.5" stroke-dasharray="14 12" opacity=".55"></line>
<g class="car back" style="animation-duration: 9s; animation-delay: 0s"><polygon points="1090,533 1026,526 1026,542" fill="#ffe9b0" opacity=".22"></polygon><rect x="1090" y="528" width="46" height="12" rx="4" fill="#161d30"></rect><rect x="1102" y="521" width="24" height="9" rx="3" fill="#161d30"></rect><circle cx="1091" cy="533" r="2.2" fill="#fff6d0"></circle><circle cx="1135" cy="533" r="1.8" fill="#ff4a3a"></circle></g>
<g class="car back" style="animation-duration: 12s; animation-delay: -6s"><polygon points="1090,533 1026,526 1026,542" fill="#ffe9b0" opacity=".22"></polygon><rect x="1090" y="528" width="46" height="12" rx="4" fill="#161d30"></rect><rect x="1102" y="521" width="24" height="9" rx="3" fill="#161d30"></rect><circle cx="1091" cy="533" r="2.2" fill="#fff6d0"></circle><circle cx="1135" cy="533" r="1.8" fill="#ff4a3a"></circle></g>
<g class="car back" style="animation-duration: 10.5s; animation-delay: -3.2s"><polygon points="1090,533 1026,526 1026,542" fill="#ffe9b0" opacity=".22"></polygon><rect x="1090" y="528" width="46" height="12" rx="4" fill="#161d30"></rect><rect x="1102" y="521" width="24" height="9" rx="3" fill="#161d30"></rect><circle cx="1091" cy="533" r="2.2" fill="#fff6d0"></circle><circle cx="1135" cy="533" r="1.8" fill="#ff4a3a"></circle></g>
<g class="car" style="animation-duration: 6.5s; animation-delay: 0s"><polygon points="-84,546 -20,539 -20,555" fill="#ffe9b0" opacity=".22"></polygon><rect x="-130" y="541" width="46" height="12" rx="4" fill="#1a2238"></rect><rect x="-120" y="534" width="24" height="9" rx="3" fill="#1a2238"></rect><line x1="-119" y1="534" x2="-97" y2="534" stroke="#8fa3c8" stroke-width="1" opacity=".6"></line><circle cx="-85" cy="546" r="2.2" fill="#fff6d0"></circle><circle cx="-129" cy="546" r="1.8" fill="#ff4a3a"></circle></g>
<g class="car" style="animation-duration: 8s; animation-delay: -3s"><polygon points="-84,546 -20,539 -20,555" fill="#ffe9b0" opacity=".22"></polygon><rect x="-130" y="541" width="46" height="12" rx="4" fill="#1a2238"></rect><rect x="-120" y="534" width="24" height="9" rx="3" fill="#1a2238"></rect><line x1="-119" y1="534" x2="-97" y2="534" stroke="#8fa3c8" stroke-width="1" opacity=".6"></line><circle cx="-85" cy="546" r="2.2" fill="#fff6d0"></circle><circle cx="-129" cy="546" r="1.8" fill="#ff4a3a"></circle></g>
<g class="car" style="animation-duration: 11s; animation-delay: -7.5s"><polygon points="-84,546 -20,539 -20,555" fill="#ffe9b0" opacity=".22"></polygon><rect x="-130" y="541" width="46" height="12" rx="4" fill="#1a2238"></rect><rect x="-120" y="534" width="24" height="9" rx="3" fill="#1a2238"></rect><line x1="-119" y1="534" x2="-97" y2="534" stroke="#8fa3c8" stroke-width="1" opacity=".6"></line><circle cx="-85" cy="546" r="2.2" fill="#fff6d0"></circle><circle cx="-129" cy="546" r="1.8" fill="#ff4a3a"></circle></g>
<g class="car" style="animation-duration: 7.2s; animation-delay: -5.2s"><polygon points="-84,546 -20,539 -20,555" fill="#ffe9b0" opacity=".22"></polygon><rect x="-130" y="541" width="46" height="12" rx="4" fill="#1a2238"></rect><rect x="-120" y="534" width="24" height="9" rx="3" fill="#1a2238"></rect><line x1="-119" y1="534" x2="-97" y2="534" stroke="#8fa3c8" stroke-width="1" opacity=".6"></line><circle cx="-85" cy="546" r="2.2" fill="#fff6d0"></circle><circle cx="-129" cy="546" r="1.8" fill="#ff4a3a"></circle></g>
<path d="M60 538V468h12M880 538V468h12M985 538V468h-12" stroke="#2a3248" stroke-width="3" fill="none"></path>
<g fill="#ffb35a"><circle cx="73" cy="470" r="3"></circle><circle cx="893" cy="470" r="3"></circle><circle cx="972" cy="470" r="3"></circle></g>
<g fill="#ffb35a" opacity=".16"><ellipse cx="73" cy="510" rx="40" ry="44"></ellipse><ellipse cx="893" cy="510" rx="40" ry="44"></ellipse><ellipse cx="972" cy="510" rx="40" ry="44"></ellipse></g>
</svg>`;
export const building = (art, vacant = new Set()) => `<svg aria-hidden="true" viewBox="0 0 1000 625" preserveAspectRatio="xMidYMid slice" style="position: absolute; inset: 0; width: 100%; height: 100%">
<defs>
<linearGradient id="wallG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a6778"></stop><stop offset=".5" stop-color="#7b7571"></stop><stop offset="1" stop-color="#585666"></stop></linearGradient>
<linearGradient id="shade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#121426" stop-opacity=".8"></stop><stop offset="1" stop-color="#121426" stop-opacity="0"></stop></linearGradient>
<linearGradient id="shadeUp" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#1d2a22" stop-opacity=".7"></stop><stop offset="1" stop-color="#1d2a22" stop-opacity="0"></stop></linearGradient>
<linearGradient id="groundG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#262c3c"></stop><stop offset="1" stop-color="#10131d"></stop></linearGradient>
<linearGradient id="leafG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a9874"></stop><stop offset=".35" stop-color="#2b4d3f"></stop><stop offset="1" stop-color="#10201b"></stop></linearGradient>
<radialGradient id="cool"><stop offset="0" stop-color="#e4f2ff" stop-opacity=".65"></stop><stop offset="1" stop-color="#e4f2ff" stop-opacity="0"></stop></radialGradient>
<radialGradient id="warm"><stop offset="0" stop-color="#ffd59a" stop-opacity=".75"></stop><stop offset="1" stop-color="#ffd59a" stop-opacity="0"></stop></radialGradient>
<radialGradient id="vend"><stop offset="0" stop-color="#e4f5ff" stop-opacity=".95"></stop><stop offset=".45" stop-color="#bfe3ff" stop-opacity=".4"></stop><stop offset="1" stop-color="#d9f0ff" stop-opacity="0"></stop></radialGradient>
<filter id="paint" x="-3%" y="-3%" width="106%" height="106%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="3"></feTurbulence><feDisplacementMap in="SourceGraphic" scale="3"></feDisplacementMap></filter>
<filter id="ink"><feFlood flood-color="#4a3222"></feFlood><feComposite in2="SourceAlpha" operator="in"></feComposite></filter>
<filter id="sil" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.6"></feGaussianBlur></filter>
<filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7"></feGaussianBlur></filter>
</defs>
<g filter="url(#paint)">
<rect x="0" y="555" width="1000" height="70" fill="url(#groundG)"></rect>
<rect x="14" y="40" width="12" height="520" fill="#232532"></rect><rect x="0" y="72" width="42" height="5" fill="#232532"></rect>
<rect x="96" y="300" width="14" height="260" fill="#2a2420"></rect>
<path d="${art.tree}" fill="url(#leafG)"></path>
<g class="hum"><ellipse cx="60" cy="478" rx="95" ry="70" fill="url(#vend)" opacity=".7"></ellipse></g>
<rect x="30" y="440" width="62" height="120" rx="3" fill="#8e979f"></rect><rect x="87" y="440" width="5" height="120" fill="#6d757c"></rect><rect x="30" y="440" width="62" height="8" rx="2" fill="#8a2a20"></rect><g class="hum"><rect x="29" y="445" width="62" height="64" fill="#e4f5ff" opacity=".65" filter="url(#soft)"></rect></g><rect x="35" y="451" width="50" height="52" fill="#f8fdff"></rect><path d="M38 454h6v11h-6zM70 470h6v11h-6zM54 486h6v11h-6z" fill="#d94a3a"></path><path d="M46 454h6v11h-6zM78 470h6v11h-6zM62 486h6v11h-6z" fill="#f0c040"></path><path d="M54 454h6v11h-6zM38 470h6v11h-6zM70 486h6v11h-6z" fill="#4aa35a"></path><path d="M62 454h6v11h-6zM46 470h6v11h-6zM78 486h6v11h-6z" fill="#3a7bd5"></path><path d="M70 454h6v11h-6zM54 470h6v11h-6zM38 486h6v11h-6z" fill="#8a5a36"></path><path d="M78 454h6v11h-6zM62 470h6v11h-6zM46 486h6v11h-6z" fill="#f4f4f4"></path><path d="M39.5 466.5h3v1.6h-3zM47.5 466.5h3v1.6h-3zM55.5 466.5h3v1.6h-3zM63.5 466.5h3v1.6h-3zM71.5 466.5h3v1.6h-3zM79.5 466.5h3v1.6h-3zM39.5 482.5h3v1.6h-3zM47.5 482.5h3v1.6h-3zM55.5 482.5h3v1.6h-3zM63.5 482.5h3v1.6h-3zM71.5 482.5h3v1.6h-3zM79.5 482.5h3v1.6h-3zM39.5 498.5h3v1.6h-3zM47.5 498.5h3v1.6h-3zM55.5 498.5h3v1.6h-3zM63.5 498.5h3v1.6h-3zM71.5 498.5h3v1.6h-3zM79.5 498.5h3v1.6h-3z" fill="#e05a4a"></path><rect x="35" y="503" width="25" height="5" fill="#2a6fd6"></rect><rect x="60" y="503" width="25" height="5" fill="#d9573f"></rect><rect x="36" y="512" width="32" height="22" fill="#2a3f60"></rect><path d="M40 518h24M40 523h18M40 528h21" stroke="#5f7ea8" stroke-width="2"></path><rect x="71" y="512" width="14" height="22" fill="#7d858d"></rect><rect x="76" y="515" width="4" height="8" fill="#2a2e33"></rect><circle cx="78" cy="528" r="2.2" fill="#7fd36b"></circle><rect x="36" y="540" width="50" height="13" rx="2" fill="#1d242c"></rect><rect x="38" y="542" width="46" height="7" fill="#3a434d"></rect><g class="hum"><rect x="33" y="449" width="54" height="56" fill="#ffffff" opacity=".45" filter="url(#soft)" style="mix-blend-mode: screen"></rect></g>

<rect x="140" y="121" width="680" height="439" fill="url(#wallG)"></rect>
<rect x="140" y="121" width="680" height="48" fill="url(#shade)"></rect>
<rect x="140" y="348" width="680" height="48" fill="url(#shade)"></rect>
<rect x="140" y="505" width="680" height="55" fill="url(#shadeUp)"></rect>
<path d="M378 262h6v64h-6zM590 262h5v52h-5zM798 140h7v120h-7zM378 492h5v44h-5zM592 492h7v58h-7zM255 330h4v40h-4z" fill="#2e2a2a" opacity=".3"></path>
<rect x="125" y="95" width="710" height="26" fill="#343a4f"></rect>
<line x1="125" y1="96" x2="835" y2="96" stroke="#bccdee" stroke-width="2" opacity=".8"></line>
<line x1="810" y1="121" x2="810" y2="560" stroke="#4e4a48" stroke-width="5"></line>

${windows(vacant)}

<path d="${art.wbars}" stroke="#3a3833" stroke-width="3"></path>
<path d="${art.frames}" fill="#24242a"></path>

<rect x="140" y="330" width="690" height="18" fill="#4a4d5c"></rect><rect x="130" y="330" width="10" height="18" fill="#4a4d5c"></rect>
<line x1="130" y1="331" x2="830" y2="331" stroke="#a3b3d2" stroke-width="1.5" opacity=".5"></line>

<g><ellipse cx="235" cy="160" rx="95" ry="75" fill="url(#cool)"></ellipse><rect x="212" y="138" width="46" height="6" rx="3" fill="#f2f8ff"></rect></g>
<g><ellipse cx="445" cy="160" rx="95" ry="75" fill="url(#cool)"></ellipse><rect x="422" y="138" width="46" height="6" rx="3" fill="#f2f8ff"></rect></g>
<g class="flick"><ellipse cx="655" cy="160" rx="95" ry="75" fill="url(#cool)"></ellipse><rect x="632" y="138" width="46" height="6" rx="3" fill="#f2f8ff"></rect></g>
<g><ellipse cx="235" cy="392" rx="100" ry="80" fill="url(#warm)"></ellipse><circle cx="235" cy="370" r="6" fill="#fff1cf"></circle></g>
<g><ellipse cx="445" cy="392" rx="100" ry="80" fill="url(#warm)"></ellipse><circle cx="445" cy="370" r="6" fill="#fff1cf"></circle></g>
<g><ellipse cx="655" cy="392" rx="100" ry="80" fill="url(#warm)"></ellipse><circle cx="655" cy="370" r="6" fill="#fff1cf"></circle></g>

<path d="M215 158h40v14h-40zM425 158h40v14h-40zM635 158h40v14h-40zM215 388h40v14h-40zM425 388h40v14h-40zM635 388h40v14h-40z" fill="#2a2824"></path>
<g font-family="Space Grotesk, sans-serif" font-size="10" fill="#e6dcc4" text-anchor="middle"><text x="235" y="169">201</text><text x="445" y="169">202</text><text x="655" y="169">203</text><text x="235" y="399">101</text><text x="445" y="399">102</text><text x="655" y="399">103</text></g>

<path d="${art.ivy1}" fill="#18322a"></path>
<path d="${art.ivy2}" fill="#2c5442"></path>
<path d="${art.ivy3}" fill="#5f8c61"></path>
<path d="${art.pots}" fill="#8a4f35"></path>
<path d="${art.potLeaves}" fill="url(#leafG)"></path>

<rect x="820" y="326" width="60" height="8" fill="#6b3a24"></rect>
<path d="${art.zig}" stroke="#7a4128" stroke-width="5" fill="none" stroke-linejoin="round"></path>
<line x1="874" y1="354" x2="980" y2="580" stroke="#5e3420" stroke-width="6"></line>
<path d="${art.sbal}" stroke="#6b3a24" stroke-width="2"></path>
<path d="M822 292H876.8L971.8 501" stroke="#8a4a2c" stroke-width="3" fill="none"></path>
<path d="M822 292H876.8L971.8 501" stroke="#c9d6f0" stroke-width="1" fill="none" opacity=".45"></path>
<path d="M822 292v36M850 292v36" stroke="#6b3a24" stroke-width="3"></path>

<ellipse cx="857" cy="470" rx="70" ry="60" fill="url(#warm)" opacity=".6"></ellipse>
<line x1="842" y1="500" x2="842" y2="560" stroke="#55534f" stroke-width="4"></line><line x1="872" y1="500" x2="872" y2="560" stroke="#55534f" stroke-width="4"></line>
<rect x="830" y="455" width="54" height="48" rx="2" fill="#8a8c84"></rect>
<path d="M834 459h14v10h-14zM852 459h14v10h-14zM870 459h10v10h-10zM834 474h14v10h-14zM870 474h10v10h-10zM834 489h14v10h-14zM852 489h14v10h-14zM870 489h10v10h-10z" fill="#6f716a"></path>
<rect x="852" y="474" width="14" height="10" fill="#c94a3a"></rect>
<path d="M846 430h22v4h-9v10h-4v-10h-9z" fill="#3a3833"></path><circle cx="857" cy="446" r="4" fill="#fff1cf"></circle>
<g class="poke"><rect x="851" y="466" width="16" height="11" fill="#f4ecd8" transform="rotate(-8 859 471)"></rect><path d="M852 467l7 5l7-6" stroke="#c8b88f" stroke-width="1" fill="none" transform="rotate(-8 859 471)"></path></g>

<circle cx="888" cy="543" r="15" stroke="#8193ab" stroke-width="3" fill="none"></circle><circle cx="934" cy="543" r="15" stroke="#8193ab" stroke-width="3" fill="none"></circle>
<path d="M888 543L906 520L934 543M906 520L900 510M920 520L924 509H933M906 520H922L934 543" stroke="#8193ab" stroke-width="3" fill="none" stroke-linecap="round"></path>

<path d="${art.b0}" stroke="#12261f" stroke-width="2.2" stroke-linecap="round" fill="none"></path>
<path d="${art.b1}" stroke="#1c3a30" stroke-width="2.6" stroke-linecap="round" fill="none"></path>
<path d="${art.b2}" stroke="#2a4f3e" stroke-width="2.4" stroke-linecap="round" fill="none"></path>
<path d="${art.b3}" stroke="#3f6a4d" stroke-width="2" stroke-linecap="round" fill="none"></path>
<path d="${art.bl}" stroke="#8fbf78" stroke-width="2" stroke-linecap="round" fill="none"></path>
</g>
</svg>`;
export const railing = (art) => `<svg aria-hidden="true" viewBox="0 0 1000 625" preserveAspectRatio="xMidYMid slice" style="position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none">
<g filter="url(#paint)">
<path d="${art.rbars}" stroke="#6b3a24" stroke-width="3"></path>
<rect x="130" y="258" width="700" height="7" fill="#7f4529"></rect>
<line x1="130" y1="258.5" x2="830" y2="258.5" stroke="#e0ab86" stroke-width="1.2" opacity=".55"></line>
<rect x="130" y="322" width="700" height="5" fill="#5e3420"></rect>
<rect x="455" y="252" width="92" height="50" rx="5" fill="#c46a5b"></rect>
<path d="M466 254v46M480 254v46M494 254v46M508 254v46M522 254v46M536 254v46" stroke="#e7a896" stroke-width="3" opacity=".55"></path>
<rect x="455" y="250" width="92" height="10" rx="4" fill="#d98a78"></rect>
</g>
</svg>`;
export const foreground = (art) => `<svg viewBox="-50 0 1100 625" preserveAspectRatio="none" style="width: 100%; height: 100%; display: block">
<defs><linearGradient id="bushG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4f7d5e"></stop><stop offset=".4" stop-color="#1f3b31"></stop><stop offset="1" stop-color="#0b1713"></stop></linearGradient></defs>
<path d="${art.bush}" fill="url(#bushG)"></path>
<path d="${art.f0}" stroke="#0d1d18" stroke-width="2.6" stroke-linecap="round" fill="none"></path>
<path d="${art.f1}" stroke="#163027" stroke-width="3" stroke-linecap="round" fill="none"></path>
<path d="${art.f2}" stroke="#234536" stroke-width="2.6" stroke-linecap="round" fill="none"></path>
<path d="${art.f3}" stroke="#355e45" stroke-width="2.2" stroke-linecap="round" fill="none"></path>
<path d="${art.fl}" stroke="#93c47c" stroke-width="2.2" stroke-linecap="round" fill="none"></path>
<g fill="#eaff9c">
<g class="ff"><circle cx="160" cy="520" r="7" opacity=".3" filter="url(#soft)"></circle><circle cx="160" cy="520" r="1.8"></circle></g>
<g class="ff" style="animation-delay: -1.5s"><circle cx="330" cy="575" r="7" opacity=".3" filter="url(#soft)"></circle><circle cx="330" cy="575" r="1.8"></circle></g>
<g class="ff" style="animation-delay: -3s"><circle cx="610" cy="590" r="7" opacity=".3" filter="url(#soft)"></circle><circle cx="610" cy="590" r="1.8"></circle></g>
<g class="ff" style="animation-delay: -2.2s"><circle cx="760" cy="560" r="7" opacity=".3" filter="url(#soft)"></circle><circle cx="760" cy="560" r="1.8"></circle></g>
<g class="ff" style="animation-delay: -4s"><circle cx="980" cy="540" r="7" opacity=".3" filter="url(#soft)"></circle><circle cx="980" cy="540" r="1.8"></circle></g>
<g class="ff" style="animation-delay: -0.7s"><circle cx="60" cy="585" r="7" opacity=".3" filter="url(#soft)"></circle><circle cx="60" cy="585" r="1.8"></circle></g>
</g>
</svg>`;

// ---------- パソコンで見上げる空（外観の上に足す） ----------
// 決まった並びの乱数（読み込むたびに星の位置が変わらないように）
const seeded = (seed) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const twinkles = (n, w, h, seed) => {
  const r = seeded(seed);
  let out = "";
  for (let i = 0; i < n; i++) {
    const x = Math.round(30 + r() * (w - 60)), y = Math.round(20 + r() * (h - 40));
    out += `<circle class="tw" cx="${x}" cy="${y}" r="${(1.6 + r() * 2.2).toFixed(1)}" fill="#fffbe8" style="animation-delay: -${(r() * 4).toFixed(1)}s; animation-duration: ${(2.4 + r() * 2.6).toFixed(1)}s"></circle>`;
  }
  return out;
};
// 星座。stars は [x, y, 半径, 色]（x, y は 0〜1）、lines は結ぶ星の番号の組
const constellation = (stars, lines, ox, oy, size) => {
  const p = ([x, y]) => [Math.round(ox + x * size), Math.round(oy + y * size)];
  const d = lines.map(([a, b]) => { const [x1, y1] = p(stars[a]), [x2, y2] = p(stars[b]); return `M${x1} ${y1}L${x2} ${y2}`; }).join("");
  const dots = stars.map((st, i) => { const [x, y] = p(st); return `<circle class="tw" cx="${x}" cy="${y}" r="${st[2]}" fill="${st[3]}" style="animation-delay: -${(i * 0.7) % 3.2}s"></circle><circle cx="${x}" cy="${y}" r="${st[2] * 3}" fill="${st[3]}" opacity=".18"></circle>`; }).join("");
  return `<g><path d="${d}" stroke="#cfd9f0" stroke-width="1.6" stroke-dasharray="2 6" stroke-linecap="round" opacity=".55" fill="none"></path>${dots}</g>`;
};
const W = "#f2f5ff";
const ORION = [[[0, 0, 5.5, "#ffb08a"], [1, .19, 4, W], [.36, .7, 4, W], [.5, .62, 4.4, W], [.64, .55, 3.8, W], [.15, 1.27, 3.8, W], [.92, 1.2, 5.5, "#cfe0ff"]],
  [[0, 1], [0, 2], [1, 4], [2, 3], [3, 4], [2, 5], [4, 6]]];
const DIPPER = [[[0, .1, 3.8, W], [.17, 0, 4, W], [.3, .05, 4, W], [.43, .15, 3.4, W], [.47, .4, 4, W], [.75, .45, 4.2, W], [.73, .18, 4.6, "#ffe2b0"]],
  [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]]];
const shootingStar = (x, y, dur, delay) => `<g class="shoot" style="animation-duration: ${dur}s; animation-delay: ${delay}s"><line x1="${x}" y1="${y}" x2="${x + 150}" y2="${y - 90}" stroke="url(#extShootG)" stroke-width="3" stroke-linecap="round"></line><circle cx="${x}" cy="${y}" r="3.2" fill="#ffffff"></circle></g>`;
export const skyExt = (art) => `<svg aria-hidden="true" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" style="position: absolute; inset: 0; width: 100%; height: 100%">
<defs>
<linearGradient id="extSkyG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#02050f"></stop><stop offset=".55" stop-color="#040a1c"></stop><stop offset="1" stop-color="#060e24"></stop></linearGradient>
<linearGradient id="extShootG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff" stop-opacity=".95"></stop><stop offset="1" stop-color="#ffffff" stop-opacity="0"></stop></linearGradient>
</defs>
<rect width="1600" height="900" fill="url(#extSkyG)"></rect>
<g stroke-linecap="round">
<path d="${art.st2}" stroke="#ffffff" stroke-width="1.4" opacity=".5"></path><path d="${art.st1}" stroke="#fffbe8" stroke-width="2.4" opacity=".9"></path>
<g transform="translate(1600 300) scale(-1 1)"><path d="${art.st2}" stroke="#ffffff" stroke-width="1.4" opacity=".45"></path><path d="${art.st1}" stroke="#fffbe8" stroke-width="2.4" opacity=".8"></path></g>
<g transform="translate(300 560)"><path d="${art.st2}" stroke="#ffffff" stroke-width="1.4" opacity=".35"></path><path d="${art.st1}" stroke="#fffbe8" stroke-width="2.2" opacity=".6"></path></g>
</g>
${twinkles(40, 1600, 880, 11)}
${constellation(...ORION, 220, 160, 260)}
${constellation(...DIPPER, 1020, 190, 360)}
${shootingStar(1300, 140, 10, 1)}${shootingStar(900, 420, 14, 5)}${shootingStar(1500, 620, 18, 9)}
</svg>`;

// パソコン：月と UFO は画面に固定して、空を見上げても同じ場所に見えるようにする
export const skyFixed = () => `<svg aria-hidden="true" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMin slice" style="position: absolute; inset: 0; width: 100%; height: 100%">
<defs><radialGradient id="fixedHalo"><stop offset="0" stop-color="#f7f0d8" stop-opacity=".45"></stop><stop offset=".4" stop-color="#cfd9f0" stop-opacity=".15"></stop><stop offset="1" stop-color="#cfd9f0" stop-opacity="0"></stop></radialGradient></defs>
<circle class="halo-breathe" cx="1460" cy="158" r="150" fill="url(#fixedHalo)"></circle>
<circle cx="1460" cy="158" r="36" fill="#f8f1da"></circle>
<g fill="#d9cfb2" opacity=".55"><circle cx="1448" cy="149" r="7"></circle><circle cx="1471" cy="167" r="5"></circle><circle cx="1466" cy="145" r="3"></circle><circle cx="1452" cy="170" r="3.5"></circle></g>
<circle cx="1460" cy="158" r="36" fill="none" stroke="#fffbe8" stroke-width="2" opacity=".5"></circle>
<g transform="scale(1.6)"><g class="ufo"><g transform="translate(-120 120) scale(.85)"><g class="bob">
<polygon class="beam" points="-12,8 12,8 34,50 -34,50" fill="#d4ff9a" opacity=".3"></polygon>
<ellipse cx="0" cy="-4" rx="15" ry="12" fill="#cfe8ff" opacity=".85"></ellipse>
<ellipse cx="0" cy="3" rx="38" ry="9" fill="#9aa7c0"></ellipse>
<ellipse cx="0" cy="1" rx="38" ry="3" fill="#dfe6f2" opacity=".6"></ellipse>
<g class="blink"><circle cx="-24" cy="5" r="2.4" fill="#ff7a6a"></circle><circle cx="0" cy="7" r="2.4" fill="#ffe27a"></circle><circle cx="24" cy="5" r="2.4" fill="#8ff7ff"></circle></g>
</g></g></g></g>
</svg>`;
