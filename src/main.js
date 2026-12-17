import './style.css';
import data from './data/rooms.json';
import { buildArt } from './scene/art.js';
import * as street from './scene/street.js';
import { roomBase, roomLight, themeArt, slots } from './scene/room.js';

// ---------- 部屋の設定 ----------
// ドアの位置（外観の絵に対する %）。部屋番号ごとに固定。
const DOOR_POS = {
  201: [20, 28.8], 202: [41, 28.8], 203: [62, 28.8],
  101: [20, 65.6], 102: [41, 65.6], 103: [62, 65.6]
};
// 部屋の種類ごとの明かりと、札に出す動作
const LOOK = {
  lab: { glow: '#ffcf8a', glowOp: 0.55, shade: '#efe0bf', curtain: '#6d7f8f', inside: '#ffe2a8', action: 'ドアを開ける' },
  studio: { glow: '#ffbfa8', glowOp: 0.55, shade: '#f2d8cc', curtain: '#9a5a6a', inside: '#ffc7a0', action: 'ドアを開ける' },
  gallery: { glow: '#ffd9a0', glowOp: 0.55, shade: '#efe0bf', curtain: '#5a6a5a', inside: '#ffe8b8', action: 'ドアを開ける' },
  profile: { glow: '#ffc77a', glowOp: 0.6, shade: '#efe0bf', curtain: '#8a6a4a', inside: '#ffd9a0', action: 'ノックして入る' },
  vacant: { glow: '#9fb6e0', glowOp: 0, shade: '#3a3a40', curtain: '#4a4a52', inside: '#1a1a1f', action: '空き部屋をのぞく' },
  mail: { glow: '#ffe0b0', glowOp: 0.55, shade: '#efe0bf', curtain: '#7a5a4a', inside: '#1a1a1f', action: '手紙を書く' }
};

const rooms = data.rooms
  .filter((r) => DOOR_POS[r.no] && LOOK[r.theme])
  .map((r) => ({
    ...LOOK[r.theme],
    ...r,
    id: r.no,
    label: r.theme === 'vacant' ? '空室' : r.label || r.card?.title || '',
    plate: r.no + '号室'
  }));
const post = { ...LOOK.mail, id: 'post', no: '〒', theme: 'mail', label: '郵便受け（お問い合わせ）', plate: '郵便受け' };
const all = [...rooms, post];
const byId = Object.fromEntries(all.map((r) => [r.id, r]));

// ---------- 小道具 ----------
const $ = (sel, el = document) => el.querySelector(sel);
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const asset = (p) => (/^(https?:)?\/\//.test(p) ? p : import.meta.env.BASE_URL + p.replace(/^\//, ''));

const visited = new Set(JSON.parse(localStorage.getItem('akari-visited') || '[]'));
let currentId = null;
let opening = false;

// ---------- 回覧板 ----------
function kairanHTML(closeAttr) {
  return `<div class="kairan">
<span class="clip" aria-hidden="true"></span><span class="clip-pin" aria-hidden="true"></span>
<button class="kairan-close" type="button" ${closeAttr}>閉じる</button>
<div class="kairan-paper">
<div class="kairan-head"><div><p class="kairan-kicker">回覧</p><h2>よりより荘 入居者のお知らせ</h2></div><span class="kairan-stamp" aria-hidden="true">回覧</span></div>
<p class="kairan-lead">入居中の作品をご案内します。気になる部屋をたずねてください。</p>
<div class="kairan-table"><div class="kairan-row kairan-th" aria-hidden="true"><span>部屋</span><span>入居者</span><span>確認印</span></div><div class="kairan-rows"></div></div>
<p class="kairan-foot">読んだら次の部屋へまわしてください</p>
</div>
</div>`;
}

function renderKairan() {
  const order = [...rooms].sort((a, b) => a.no.localeCompare(b.no)).concat(post);
  const html = order
    .map((r) => {
      // 空室は見るものがないので、確認印の欄を空けておく
      const vacant = r.theme === 'vacant';
      const seen = !vacant && visited.has(r.id);
      const cur = r.id === currentId;
      const cls = 'kairan-row' + (cur ? ' is-current' : '') + (vacant ? ' is-vacant' : '');
      const aria = (r.id === 'post' ? r.label : r.plate + ' ' + r.label) + (seen ? '（確認済み）' : '');
      return `<button type="button" class="${cls}" data-go="${r.id}" aria-label="${esc(aria)}"${cur ? ' aria-current="page"' : ''}>
<span class="k-no">${esc(r.no)}</span><span class="k-name">${esc(r.label)}</span>
<span class="k-mark">${vacant ? '' : `<span class="hanko${seen ? ' is-seen' : ''}">${seen ? '見' : ''}</span>`}</span></button>`;
    })
    .join('');
  document.querySelectorAll('.kairan-rows').forEach((el) => (el.innerHTML = html));
}

// ---------- 外観 ----------
function streetHTML() {
  const art = buildArt();
  const doors = rooms
    .map((r) => {
      const [left, top] = DOOR_POS[r.no];
      return `<button class="door" type="button" data-open="${r.id}" style="left:${left}%;top:${top}%;background:${r.inside}" aria-label="${esc(r.plate + ' ' + r.label + ' のドアを開ける')}">
<span class="leaf"><span class="tag">${esc(r.label)}</span><span class="slot"></span><span class="knob"></span></span></button>`;
    })
    .join('');
  return `<div class="sky-ext" aria-hidden="true">${street.skyExt(art)}</div>
<div class="sky-fixed" aria-hidden="true">${street.skyFixed()}</div>
<button class="look-up" type="button">▲ 空を見上げる</button>
<div class="scene street-scene">
${street.skyStars(art)}
<div class="stage">
<div class="layer l-sky" aria-hidden="true">${street.sky(art)}</div>
<div class="layer l-city" aria-hidden="true">${street.city(art)}</div>
<div class="layer l-bld">
${street.building(art, new Set(rooms.filter((r) => r.theme === 'vacant').map((r) => r.no)))}
<div class="sign"><h1 class="neon">よりより荘</h1></div>
<div class="sign-legs" aria-hidden="true"></div>
${doors}
<button class="post" type="button" data-open="post" aria-label="郵便受け（お問い合わせ）を開ける"><span class="post-tag">〒 お問い合わせ</span></button>
<div class="tip" aria-hidden="true" hidden><span class="tip-title"></span><span class="tip-action"></span></div>
${street.railing(art)}
</div>
<div class="layer l-fg" aria-hidden="true">${street.foreground(art)}</div>
</div>
<div class="vignette" aria-hidden="true"></div>
${data.owner.tagline ? `<p class="subline">${esc(data.owner.tagline)}</p>` : ''}
<nav class="skyboard" aria-label="入居者一覧（回覧板）">${kairanHTML('data-close-sky')}</nav>
</div>`;
}

// ---------- 部屋の中 ----------
function slotHTML(r) {
  const s = slots[r.theme];
  if (!s) return '';
  const pos = `left:${s.left}%;top:${s.top}%;width:${s.width}%;height:${s.height}%`;
  const inner = r.image
    ? `<img src="${esc(asset(r.image))}" alt="${esc(r.card?.title || r.label)}">`
    : r.theme === 'lab'
      ? '<span class="static" aria-hidden="true"></span>'
      : esc(s.label);
  if (r.theme === 'profile') {
    // 天井から紐で吊るした写真。外側が落ちてくる動き、内側が揺れる動きを受け持つ
    return `<div class="slot-area hang" style="${pos}"><div class="hang-in ${s.cls}">${inner}</div></div>`;
  }
  return `<div class="slot-area ${s.cls}" style="${pos}">${inner}</div>`;
}

function cardHTML(r) {
  if (r.theme === 'vacant') {
    return `<p class="kicker">入居者募集のお知らせ</p><h2>空室</h2><p class="body">この部屋には、次の作品が入居予定です。</p>`;
  }
  if (r.theme === 'mail') {
    const links = (data.contact.links || [])
      .map((l) => (l.url ? `<li><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a></li>` : `<li>${esc(l.label)}：[リンク]</li>`))
      .join('');
    return `<button class="letter-close" type="button" data-close-letter>閉じる</button>
<span class="stamp" aria-hidden="true">〒</span>
<p class="kicker">便箋</p><h2 id="letter-title">${esc(data.owner.name)} さんへ</h2>
<p class="body">${esc(data.owner.name)} さんに手紙を送って、連絡をとることができます。お仕事のご相談や作品の感想など、お気軽にどうぞ。お返事は、書いていただいたメールアドレスへお送りします。</p>
${links ? `<ul class="links">${links}</ul>` : ''}
<form id="contact-form" novalidate>
<label>お名前<input class="pfield" type="text" name="name" autocomplete="name" required></label>
<label>メールアドレス<input class="pfield" type="email" name="email" autocomplete="email" required></label>
<label>メッセージ<textarea class="pfield" name="message" rows="3" required></textarea></label>
<button class="submit" type="submit">投函する</button>
<p class="form-status" role="status" aria-live="polite"></p>
</form>`;
  }
  const c = r.card || {};
  const meta = (c.meta || []).map((m) => `<dt>${esc(m.label)}</dt><dd>${esc(m.value)}</dd>`).join('');
  const links = (c.links || [])
    .map((l) => (l.url ? `<li><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a></li>` : `<li>${esc(l.label)}：[URL]</li>`))
    .join('');
  return `<p class="kicker">${esc(c.kicker)}</p><h2>${esc(c.title)}</h2>
${c.body ? `<p class="body">${esc(c.body)}</p>` : ''}
${meta ? `<dl>${meta}</dl>` : ''}
${links ? `<ul class="links">${links}</ul>` : ''}`;
}

function roomHTML(r) {
  return `<div class="enter">
<div class="scene room-scene">
<div class="room-bar"><a class="back" href="#/">← 廊下へ戻る</a><p class="room-plate">よりより荘　${esc(r.plate)}</p></div>
<div class="pan"><div class="stage-cover">${roomBase(r)}${themeArt[r.theme]}${slotHTML(r)}${roomLight(r)}</div></div>
<p class="swipe-hint" aria-hidden="true">← スワイプで見渡せます →</p>
</div>
<article class="paper">${cardHTML(r)}</article>
</div>`;
}

// ---------- 画面の切り替え ----------
const streetEl = $('#street');
const roomEl = $('#room');

function showStreet() {
  currentId = null;
  document.body.classList.add('on-street');
  roomEl.hidden = true;
  roomEl.innerHTML = '';
  streetEl.hidden = false;
  streetEl.querySelectorAll('.leaf.is-open').forEach((l) => l.classList.remove('is-open'));
  opening = false;
  document.title = 'よりより荘 | ' + data.owner.name;
  renderKairan();
  // 足した空の分だけ下から始めて、これまでどおりアパートが見える位置にする
  window.scrollTo(0, $('.sky-ext', streetEl).offsetHeight);
  updateLookUp();
  updateSkyClip();
}

function showRoom(r) {
  currentId = r.id;
  document.body.classList.remove('on-street');
  visited.add(r.id);
  localStorage.setItem('akari-visited', JSON.stringify([...visited]));
  streetEl.hidden = true;
  roomEl.innerHTML = roomHTML(r);
  roomEl.hidden = false;
  opening = false;
  document.title = r.plate + ' | よりより荘';
  window.scrollTo(0, 0);
  $('.back', roomEl).focus({ preventScroll: true });
  renderKairan();
  const pan = $('.pan', roomEl);
  // スワイプできる画面（スマホの縦画面）のときだけ、絵の真ん中から見せる
  if (getComputedStyle(pan).overflowX === 'auto') {
    // プロフィールは吊るした写真が真ん中に来る位置から見せる
    const hang = $('.hang', pan);
    const cover = $('.stage-cover', pan);
    pan.scrollLeft = hang
      ? cover.offsetLeft + hang.offsetLeft + hang.offsetWidth / 2 - pan.clientWidth / 2
      : (pan.scrollWidth - pan.clientWidth) / 2;
  }
}

function route() {
  const m = location.hash.match(/^#\/room\/(.+)$/);
  const id = m && decodeURIComponent(m[1]);
  if (id === 'post') {
    history.replaceState(null, '', '#/');
    showStreet();
    openLetter();
    return;
  }
  const r = id && byId[id];
  if (r) showRoom(r);
  else showStreet();
}

// ドアを開けてから部屋へ。外観が出ていないときや、動きを減らす設定のときはすぐに移る。
function openRoom(id) {
  if (opening) return;
  hideTip();
  if (id === 'post') return openLetter();
  const target = '#/room/' + id;
  const leaf = !streetEl.hidden && streetEl.querySelector(`.door[data-open="${id}"] .leaf`);
  if (!leaf || calm()) {
    location.hash = target;
    return;
  }
  opening = true;
  leaf.classList.add('is-open');
  setTimeout(() => (location.hash = target), 850);
}

// ---------- 説明の札 ----------
function showTip(id) {
  const r = byId[id];
  const tip = $('.tip', streetEl);
  if (!r || !tip) return;
  const [left, top] = r.id === 'post' ? [85.4, 71] : [DOOR_POS[r.no][0] + 3.5, DOOR_POS[r.no][1] - 7.5];
  $('.tip-title', tip).textContent = r.plate + '｜' + (r.id === 'post' ? 'お問い合わせ' : r.label);
  $('.tip-action', tip).textContent = '▶ ' + r.action;
  tip.style.left = left + '%';
  tip.style.top = top + '%';
  tip.hidden = false;
}
function hideTip() {
  const tip = $('.tip', streetEl);
  if (tip) tip.hidden = true;
}

// ---------- 回覧板（下から出る） ----------
const sheetWrap = $('#sheet');
const navBtn = $('#nav-btn');
function openSheet() {
  sheetWrap.hidden = false;
  navBtn.setAttribute('aria-expanded', 'true');
  $('.kairan-close', sheetWrap).focus();
}
function closeSheet() {
  if (sheetWrap.hidden) return;
  sheetWrap.hidden = true;
  navBtn.setAttribute('aria-expanded', 'false');
  navBtn.focus();
}

// ---------- お問い合わせ（手紙） ----------
const letterWrap = $('#letter');
const letterBody = $('#letter-body');
let letterOpener = null;
function openLetter() {
  if (!letterWrap.hidden) return;
  letterOpener = document.activeElement;
  letterBody.innerHTML = cardHTML(post);
  $('#contact-form', letterBody).addEventListener('submit', sendLetter);
  letterWrap.hidden = false;
  document.body.classList.add('is-reading');
  visited.add(post.id);
  localStorage.setItem('akari-visited', JSON.stringify([...visited]));
  renderKairan();
  $('.letter-close', letterBody).focus();
}
function closeLetter() {
  if (letterWrap.hidden) return;
  letterWrap.hidden = true;
  letterBody.innerHTML = '';
  document.body.classList.remove('is-reading');
  if (letterOpener && document.contains(letterOpener)) letterOpener.focus();
}

async function sendLetter(e) {
  e.preventDefault();
  const form = e.currentTarget;
  const status = $('.form-status', form);
  if (!form.checkValidity()) {
    status.textContent = 'お名前、メールアドレス、メッセージをすべて書いてください。';
    return;
  }
  const gf = data.contact.googleForm;
  const endpoint = data.contact.formEndpoint;
  if (!gf?.action && !endpoint) {
    status.textContent = '送信先がまだ設定されていません（rooms.json の contact.googleForm）。';
    return;
  }
  status.textContent = '投函しています…';
  try {
    if (gf?.action) {
      // Google フォームは別のサイトからの送信に返事を見せないので、送れたかどうかは確かめられない
      const body = new URLSearchParams();
      for (const [key, entry] of Object.entries(gf.fields)) body.append(entry, form.elements[key].value);
      await fetch(gf.action, { method: 'POST', mode: 'no-cors', body });
    } else {
      const res = await fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(res.status);
    }
    form.reset();
    status.textContent = 'お手紙を受け取りました。ありがとうございます。';
  } catch {
    status.textContent = '送れませんでした。時間をおいて、もう一度お試しください。';
  }
}

// ---------- はじめに ----------
streetEl.innerHTML = streetHTML();
$('#sheet-body').innerHTML = kairanHTML('data-close');

document.addEventListener('click', (e) => {
  const open = e.target.closest('[data-open]');
  if (open) return openRoom(open.dataset.open);
  const go = e.target.closest('[data-go]');
  if (go) {
    closeSheet();
    if (go.dataset.go !== currentId) openRoom(go.dataset.go);
    return;
  }
  if (e.target.closest('[data-close]')) closeSheet();
  if (e.target.closest('[data-close-letter]')) closeLetter();
  if (e.target.closest('[data-close-sky]')) {
    document.body.classList.add('sky-closed');
    navBtn.focus();
  }
});
// 回覧板ボタンは指やマウスで好きな場所へ動かせる。動かした場所は覚えておく
let navDrag = null;
let navMoved = false;
function placeNav(left, top) {
  const w = navBtn.offsetWidth, h = navBtn.offsetHeight;
  left = Math.min(Math.max(4, left), window.innerWidth - w - 4);
  top = Math.min(Math.max(4, top), window.innerHeight - h - 4);
  Object.assign(navBtn.style, { left: left + 'px', top: top + 'px', right: 'auto', bottom: 'auto' });
  navBtn.classList.add('is-placed');
  return { x: left / window.innerWidth, y: top / window.innerHeight };
}
function restoreNav() {
  const saved = JSON.parse(localStorage.getItem('yoriyori-nav') || 'null');
  if (saved) placeNav(saved.x * window.innerWidth, saved.y * window.innerHeight);
}
navBtn.addEventListener('pointerdown', (e) => {
  const r = navBtn.getBoundingClientRect();
  navDrag = { x: e.clientX, y: e.clientY, left: r.left, top: r.top };
  navMoved = false;
  navBtn.setPointerCapture(e.pointerId);
});
navBtn.addEventListener('pointermove', (e) => {
  if (!navDrag) return;
  const dx = e.clientX - navDrag.x, dy = e.clientY - navDrag.y;
  if (!navMoved && Math.hypot(dx, dy) < 6) return;
  navMoved = true;
  navBtn.classList.add('is-dragging');
  localStorage.setItem('yoriyori-nav', JSON.stringify(placeNav(navDrag.left + dx, navDrag.top + dy)));
});
const endDrag = () => {
  navDrag = null;
  navBtn.classList.remove('is-dragging');
};
navBtn.addEventListener('pointerup', endDrag);
navBtn.addEventListener('pointercancel', endDrag);
navBtn.addEventListener('click', () => {
  // 動かしたあとの指を離した動きでは開かない
  if (navMoved) {
    navMoved = false;
    return;
  }
  // 外観で空の回覧板を閉じているときは、空にもう一度広げる
  const sky = $('.skyboard', streetEl);
  if (!streetEl.hidden && document.body.classList.contains('sky-closed') && sky && getComputedStyle(sky).position === 'absolute' && window.matchMedia('(max-aspect-ratio: 4/5)').matches) {
    document.body.classList.remove('sky-closed');
    $('.kairan-close', sky).focus();
    return;
  }
  sheetWrap.hidden ? openSheet() : closeSheet();
});
window.addEventListener('resize', restoreNav);
restoreNav();
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeSheet();
    closeLetter();
  }
});

streetEl.querySelectorAll('[data-open]').forEach((el) => {
  const on = () => showTip(el.dataset.open);
  el.addEventListener('mouseenter', on);
  el.addEventListener('focus', on);
  el.addEventListener('mouseleave', hideTip);
  el.addEventListener('blur', hideTip);
});

// 視差：マウスの位置を CSS 変数で渡す
const scene = $('.street-scene', streetEl);
let raf = 0;
scene.addEventListener('mousemove', (e) => {
  if (calm()) return;
  const b = scene.getBoundingClientRect();
  const x = (e.clientX - b.left) / b.width - 0.5;
  const y = (e.clientY - b.top) / b.height - 0.5;
  cancelAnimationFrame(raf);
  raf = requestAnimationFrame(() => {
    scene.style.setProperty('--mx', x.toFixed(3));
    scene.style.setProperty('--my', y.toFixed(3));
  });
});
scene.addEventListener('mouseleave', () => {
  scene.style.setProperty('--mx', 0);
  scene.style.setProperty('--my', 0);
});

// ---------- パソコン：空を見上げる ----------
// ホイールでも、ドラッグでも上下に動かせる。右上のボタンで空とアパートを行き来する
history.scrollRestoration = 'manual';
const lookUp = $('.look-up', streetEl);
const skyExtEl = $('.sky-ext', streetEl);
function updateLookUp() {
  const up = window.scrollY < skyExtEl.offsetHeight / 2;
  lookUp.textContent = up ? '▼ アパートへ戻る' : '▲ 空を見上げる';
  lookUp.dataset.up = up ? '1' : '';
}
lookUp.addEventListener('click', () => {
  window.scrollTo({ top: lookUp.dataset.up ? skyExtEl.offsetHeight : 0, behavior: calm() ? 'auto' : 'smooth' });
});
// 月と UFO の1枚から、建物と看板の部分を切り抜いて、建物の後ろを通るように見せる
// （数字は外観の絵に対する割合：建物は左右 12.5〜83.5%・屋根 15.2%、看板は左右 40.5〜55.5%・上 4.8%）
const skyFixedEl = $('.sky-fixed', streetEl);
const stageEl = $('.stage', streetEl);
let clipRaf = 0;
function updateSkyClip() {
  if (streetEl.hidden || !skyFixedEl.offsetHeight) return;
  const r = stageEl.getBoundingClientRect();
  const W = window.innerWidth, H = window.innerHeight;
  const x = (p) => (r.left + r.width * p).toFixed(1), y = (p) => (r.top + r.height * p).toFixed(1);
  const roof = y(0.152);
  // 遠くにあるので、見上げた距離の 3 割だけ下へずらす（景色よりゆっくり動く）
  const lifted = Math.max(0, $('.sky-ext', streetEl).offsetHeight - window.scrollY);
  skyFixedEl.firstElementChild.style.transform = `translateY(${(lifted * 0.3).toFixed(1)}px)`;
  skyFixedEl.style.clipPath = `path(evenodd, "M0 0H${W}V${H}H0Z M${x(0.125)} ${roof}H${x(0.835)}V${H}H${x(0.125)}Z M${x(0.405)} ${y(0.048)}H${x(0.555)}V${roof}H${x(0.405)}Z")`;
}
const queueSkyClip = () => {
  cancelAnimationFrame(clipRaf);
  clipRaf = requestAnimationFrame(updateSkyClip);
};
window.addEventListener('scroll', () => {
  if (streetEl.hidden) return;
  updateLookUp();
  queueSkyClip();
}, { passive: true });
window.addEventListener('resize', queueSkyClip);
let skyDrag = null;
let skyDragged = false;
streetEl.addEventListener('pointerdown', (e) => {
  if (e.pointerType !== 'mouse' || e.button !== 0 || !skyExtEl.offsetHeight || e.target.closest('.look-up, .kairan')) return;
  skyDrag = { y: e.clientY, top: window.scrollY };
  skyDragged = false;
});
window.addEventListener('pointermove', (e) => {
  if (!skyDrag) return;
  const dy = e.clientY - skyDrag.y;
  if (!skyDragged && Math.abs(dy) < 6) return;
  skyDragged = true;
  document.body.classList.add('is-panning');
  window.scrollTo(0, skyDrag.top - dy);
});
window.addEventListener('pointerup', () => {
  skyDrag = null;
  document.body.classList.remove('is-panning');
});
// ドラッグして離したときは、ドアや郵便受けを開かない
streetEl.addEventListener('click', (e) => {
  if (!skyDragged) return;
  skyDragged = false;
  e.stopPropagation();
  e.preventDefault();
}, true);

window.addEventListener('hashchange', route);
route();
