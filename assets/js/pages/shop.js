import { profile } from '../core/profile.js';
import { SKINS, FINISHES, BURSTS, WORLDS, DEFAULT_EQUIPPED, findItem, kindOf, paletteFor, resolveLook } from '../core/cosmetics.js';
import { World } from '../components/world.js';
import { drawBlock, burstOptions, drawPulse, BLOCK_H } from '../components/blocks.js';
import { drawStack } from '../components/preview.js';
import { Particles } from '../components/particles.js';
import { pick } from '../core/utils.js';
import { mountAccount, signInFlow, showToast } from '../components/account.js';
import { mountSound } from '../components/sound.js';
import { readPalette, onThemeChange, detectTouch } from '../core/theme.js';
import { initGraphics } from '../core/graphics.js';
import { initPageFadeIn, navigateTo } from '../core/transition.js';
import { initAudio, audio } from '../core/audio.js';
import { bump, setShown } from '../core/motion.js';
import { mountVersion } from '../components/version.js';
import { initGamepadNav } from '../core/controls.js';
import { scrollTabs } from '../core/scrolltabs.js';

const $ = id => document.getElementById(id);

const ITEMS = { skin: SKINS, finish: FINISHES, burst: BURSTS, world: WORLDS };
const PREVIEW_W = 320;
const PREVIEW_H = 210;

document.addEventListener('DOMContentLoaded', () => {
  detectTouch();
  initGraphics();
  initPageFadeIn();
  initGamepadNav();
  profile.init();
  scrollTabs($('tabs'));
  initAudio(1);
  mountSound(document.querySelector('.shop-bar-right'), { first: true });
  mountAccount($('account'));
  mountVersion(document.querySelector('.shop-inner'), { href: '../announcements/' });

  let kind = 'skin';
  let base = readPalette();
  const sel = { ...profile.state.equipped };
  const thumbs = new Map();

  const lookOf = () => resolveLook(sel);
  const dpr = () => Math.min(window.devicePixelRatio || 1, 2);

  function fitCanvas(canvas, w, h) {
    const d = dpr();
    canvas.width = Math.round(w * d);
    canvas.height = Math.round(h * d);
    const ctx = canvas.getContext('2d');
    ctx.setTransform(d, 0, 0, d, 0, 0);
    return ctx;
  }

  function drawThumb(canvas, item) {
    const size = 88;
    const ctx = fitCanvas(canvas, size, size);
    const own = kindOf(item.id);
    const neutral = resolveLook(DEFAULT_EQUIPPED);
    ctx.clearRect(0, 0, size, size);
    if (own === 'skin') {
      drawStack(ctx, paletteFor(base, { ...neutral, skin: item }, 1), { x: size / 2, y: size - 10, scale: 0.62, count: 3 });
    } else if (own === 'finish') {
      const palette = paletteFor(base, { ...neutral, finish: item }, 1);
      drawBlock(ctx, palette, { x: size / 2, y: size / 2 - 22, w: 66, h: 44, index: 0 });
    } else if (own === 'burst') {
      const palette = paletteFor(base, { ...neutral, burst: item }, 1);
      drawBlock(ctx, palette, { x: size / 2, y: size / 2 + 6, w: 56, index: 2 });
      const colors = item.colors;
      for (let i = 0; i < 9; i++) {
        const a = (i / 9) * Math.PI * 2;
        const r = item.style === 'ring' ? 30 : 22 + (i % 3) * 5;
        ctx.fillStyle = colors[i % colors.length];
        ctx.strokeStyle = colors[0];
        ctx.lineWidth = 2;
        ctx.beginPath();
        if (item.style === 'ring') ctx.arc(size / 2, size / 2 + 18, r + (i % 2) * 6, 0, Math.PI * 2);
        else ctx.arc(size / 2 + Math.cos(a) * (r + 12), size / 2 - 4 + Math.sin(a) * r, 2.6, 0, Math.PI * 2);
        if (item.style === 'ring') ctx.stroke();
        else ctx.fill();
      }
    } else {
      const world = new World(item);
      world.resize(size, size);
      world.update(0, 0);
      world.draw(ctx);
    }
  }

  const preview = $('preview');
  let pctx = null;
  let pw = PREVIEW_W;
  const world = new World(lookOf().world);
  world.bindSky(mode => {
    preview.parentElement.dataset.sky = mode;
  });
  let time = 0;
  let last = performance.now();
  const particles = new Particles();
  const pulses = [];
  let nextBurst = 0.6;

  function sizePreview() {
    pw = Math.max(240, preview.clientWidth || PREVIEW_W);
    pctx = fitCanvas(preview, pw, PREVIEW_H);
    world.resize(pw, PREVIEW_H);
  }

  function frame(now) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    time += dt;
    if (pctx) {
      const look = lookOf();
      world.update(dt, 1);
      world.draw(pctx);
      const palette = paletteFor(base, look, time);
      const ground = PREVIEW_H - 14;
      pctx.fillStyle = 'rgba(0,0,0,0.25)';
      pctx.fillRect(0, ground, pw, PREVIEW_H - ground);
      const sway = Math.sin(time * 2.2) * 26;
      drawStack(pctx, palette, { x: pw / 2, y: ground, scale: 1.05, count: 5, sway, lift: 0 });
      nextBurst -= dt;
      if (nextBurst <= 0) {
        nextBurst = 1.3;
        const o = burstOptions(palette.burst);
        const by = ground - 4 * BLOCK_H * 1.05 - BLOCK_H * 0.5;
        for (const x of [pw / 2 - 30, pw / 2 + 30]) {
          for (let k = 0; k < o.n; k++) particles.emit(x, by, 1, { s0: o.s0, s1: o.s1, l0: o.l0, l1: o.l1, z0: o.z0, z1: o.z1, gravity: o.gravity, color: pick(palette.burst.colors) });
        }
        pulses.push({ x: pw / 2, y: by - BLOCK_H * 0.5, w: 60, h: BLOCK_H, life: 0, max: 0.5 });
      }
      particles.update(dt);
      for (const p of pulses) {
        p.life += dt;
        drawPulse(pctx, palette.burst, p);
      }
      while (pulses.length && pulses[0].life >= pulses[0].max) pulses.shift();
      particles.draw(pctx);
    }
    requestAnimationFrame(frame);
  }

  function renderGrid() {
    const grid = $('grid');
    grid.replaceChildren();
    thumbs.clear();
    ITEMS[kind].forEach((item, i) => {
      const card = document.createElement('button');
      card.className = 'item-card';
      card.style.setProperty('--n', i);
      card.dataset.id = item.id;
      const canvas = document.createElement('canvas');
      canvas.className = 'item-thumb';
      const name = document.createElement('span');
      name.className = 'item-name';
      name.textContent = item.name;
      const price = document.createElement('span');
      price.className = 'item-price';
      card.append(canvas, name, price);
      card.addEventListener('click', () => {
        card.blur();
        if (sel[kind] === item.id) return;
        sel[kind] = item.id;
        audio.sfx('click');
        if (kind === 'world') world.setTheme(findItem(item.id));
        renderState();
      });
      grid.appendChild(card);
      thumbs.set(item.id, { card, canvas, price, item });
      drawThumb(canvas, item);
    });
    renderState();
  }

  function renderState() {
    const owned = profile.state.owned;
    const equipped = profile.state.equipped;
    for (const { card, price, item } of thumbs.values()) {
      card.classList.toggle('selected', sel[kind] === item.id);
      const has = owned.includes(item.id);
      card.querySelector('.item-tag')?.remove();
      if (equipped[kind] === item.id) {
        const tag = document.createElement('span');
        tag.className = 'item-tag';
        tag.textContent = 'On';
        card.appendChild(tag);
      }
      price.replaceChildren();
      if (has) price.textContent = 'Owned';
      else {
        const dot = document.createElement('span');
        dot.className = 'coin-dot';
        price.append(dot, String(item.price));
      }
    }
    const item = findItem(sel[kind]);
    $('item-name').textContent = kind === 'world' ? findItem(sel.skin).name : item.name;
    $('item-world').textContent = findItem(sel.world).name;
    const btn = $('action-btn');
    const has = owned.includes(item.id);
    if (!profile.ready) {
      btn.textContent = has ? 'Equip' : `Buy · ${item.price}`;
      btn.disabled = true;
    } else if (equipped[kind] === item.id) {
      btn.textContent = 'Equipped';
      btn.disabled = true;
    } else if (has) {
      btn.textContent = 'Equip';
      btn.disabled = false;
    } else {
      btn.textContent = `Buy · ${item.price}`;
      btn.disabled = false;
    }
  }

  function renderChrome() {
    $('wallet').textContent = profile.state.coins;
    const { status } = profile.session;
    const note = $('note');
    let text = '';
    if (status === 'loading') text = '';
    else if (!profile.ready && !profile.session.syncing && (profile.session.error || status === 'unavailable')) text = 'Could not reach the shop. Check your connection.';
    else if (status === 'out') text = 'Playing as a guest. Sign in to keep your coins on any device.';
    setShown(note, !!text);
    if (text) $('note-text').textContent = text;
    $('note-signin').classList.toggle('hidden', !(profile.ready && status === 'out'));
    renderState();
  }

  $('action-btn').addEventListener('click', async e => {
    const btn = e.currentTarget;
    btn.blur();
    const item = findItem(sel[kind]);
    if (!item) return;
    if (!profile.state.owned.includes(item.id)) {
      btn.disabled = true;
      const result = await profile.buy(item.id);
      if (!result.ok) {
        showToast(result.reason === 'coins' ? 'Not enough coins yet.' : 'Could not buy that. Try again.');
        renderState();
        return;
      }
      audio.sfx('best');
      bump($('wallet').parentElement);
    }
    profile.equip(item.id);
    renderState();
  });

  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
      if (kind === tab.dataset.kind) return;
      kind = tab.dataset.kind;
      const index = ['skin', 'finish', 'burst', 'world'].indexOf(kind);
      $('tabs').style.setProperty('--i', index);
      document.querySelectorAll('.tab').forEach(t => {
        t.classList.toggle('active', t === tab);
        t.setAttribute('aria-selected', t === tab);
      });
      renderGrid();
    });
  });

  $('note-signin').addEventListener('click', () => signInFlow());
  $('back-btn').addEventListener('click', () => navigateTo('../'));

  let equippedKey = JSON.stringify(profile.state.equipped);
  profile.subscribe(() => {
    const next = JSON.stringify(profile.state.equipped);
    if (next !== equippedKey) {
      equippedKey = next;
      Object.assign(sel, profile.state.equipped);
      world.setTheme(lookOf().world);
    }
    renderChrome();
  });

  onThemeChange(() => {
    base = readPalette();
    renderGrid();
  });
  window.addEventListener('resize', sizePreview);

  document.querySelectorAll('.leave-button').forEach(el => {
    el.addEventListener('touchstart', () => el.classList.add('hover'), { passive: true });
    const remove = () => el.classList.remove('hover');
    el.addEventListener('touchend', remove, { passive: true });
    el.addEventListener('touchcancel', remove, { passive: true });
  });

  sizePreview();
  renderGrid();
  renderChrome();
  requestAnimationFrame(frame);
});