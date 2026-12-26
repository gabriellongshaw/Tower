import { World } from '../components/world.js';
import { drawBlock, BLOCK_H } from '../components/blocks.js';
import { fitStage } from '../components/stage.js';
import { mountSound } from '../components/sound.js';
import { mountVersion } from '../components/version.js';
import { readPalette, onThemeChange, detectTouch } from '../core/theme.js';
import { initGraphics } from '../core/graphics.js';
import { initPageFadeIn, navigateTo } from '../core/transition.js';
import { initAudio } from '../core/audio.js';
import { paletteFor, isAnimated } from '../core/cosmetics.js';
import { profile } from '../core/profile.js';
import { mountAccount } from '../components/account.js';
import { mountGameMenu } from '../components/game-menu.js';
import { currentLook } from '../components/look.js';
import { initGamepadNav } from '../core/controls.js';

document.addEventListener('DOMContentLoaded', () => {
  detectTouch();
  initGraphics();
  initPageFadeIn();
  initGamepadNav();
  initAudio(1);
  profile.init();
  mountAccount(document.getElementById('account'), './');
  mountGameMenu(document.querySelector('.home-nav'));
  mountSound(document.querySelector('.home-tools'), { first: true });
  mountVersion(document.querySelector('.credits-container'), { href: 'announcements/', inline: true });

  const bestEl = document.getElementById('home-best');
  const showStats = () => {
    const best = profile.bestScore;
    const { coins } = profile.state;
    bestEl.textContent = best > 0 || coins > 0 ? `Best ${best} · ${coins} coins` : '';
  };
  const badge = document.getElementById('quests-badge');
  const showBadge = () => {
    const ready = profile.readyQuests();
    badge.textContent = ready;
    badge.classList.toggle('hidden', ready === 0);
  };
  const friendsBadge = document.getElementById('friends-badge');
  let socialFetched = false;
  const showFriendsBadge = async () => {
    const { status, syncing } = profile.session;
    if (status !== 'in') {
      socialFetched = false;
      friendsBadge.classList.add('hidden');
      return;
    }
    if (syncing || socialFetched || !profile.social) return;
    socialFetched = true;
    try {
      const out = await profile.api('social');
      const waiting = out.incoming.length + out.gifts.length;
      friendsBadge.textContent = waiting;
      friendsBadge.classList.toggle('hidden', waiting === 0);
    } catch {
      socialFetched = false;
    }
  };
  profile.subscribe(showFriendsBadge);
  profile.subscribe(showStats);
  profile.subscribe(showBadge);
  profile.refreshQuests();
  showStats();
  showBadge();

  const canvas = document.getElementById('home-canvas');
  const ctx = canvas.getContext('2d');
  let look = currentLook();
  const world = new World(look.world);
  world.bindSky(mode => {
    document.documentElement.dataset.sky = mode;
  });
  let basePalette = readPalette();
  let palette = paletteFor(basePalette, look);
  let view;
  let time = 0;
  let last = performance.now();
  let stack = [];
  let mover = null;
  let cam = 0;
  let camTarget = 0;
  let debris = [];
  let wait = 0;
  const BASE_W = 130;

  const groundY = () => view.viewH - 120;
  const screenY = i => groundY() - (i + 1) * BLOCK_H + cam;

  const spawn = () => {
    const t = stack[stack.length - 1];
    const left = stack.length % 2 === 1;
    mover = { x: left ? view.fieldX0 + t.w / 2 : view.fieldX1 - t.w / 2, w: t.w, i: t.i + 1, dir: left ? 1 : -1 };
  };

  const restart = () => {
    stack = [{ x: (view.fieldX0 + view.fieldX1) / 2, w: BASE_W, i: 0 }];
    debris = [];
    cam = 0;
    camTarget = 0;
    wait = 0;
    spawn();
    mover.aim = 0;
  };

  const resize = () => {
    view = fitStage(canvas);
    world.resize(view.viewW, view.viewH);
    restart();
  };

  function simulate(dt) {
    for (const d of debris) {
      d.vy += 900 * dt;
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      d.rot += d.spin * dt;
      d.alpha = Math.max(0, d.alpha - dt * 0.7);
    }
    debris = debris.filter(d => d.alpha > 0);
    cam += (camTarget - cam) * Math.min(1, dt * 4);
    if (wait > 0) {
      wait -= dt;
      if (wait <= 0) restart();
      return;
    }
    const t = stack[stack.length - 1];
    mover.x += mover.dir * 130 * dt;
    const half = mover.w / 2;
    if (mover.x - half < view.fieldX0) {
      mover.x = view.fieldX0 + half;
      mover.dir = 1;
    } else if (mover.x + half > view.fieldX1) {
      mover.x = view.fieldX1 - half;
      mover.dir = -1;
    }
    const target = t.x + mover.aim;
    if (Math.abs(mover.x - target) < 3 && mover.dir * (target - mover.x) <= 0.5) land(t);
  }

  function land(t) {
    const delta = mover.x - t.x;
    const left = Math.max(mover.x - mover.w / 2, t.x - t.w / 2);
    const right = Math.min(mover.x + mover.w / 2, t.x + t.w / 2);
    const side = delta > 0 ? 1 : -1;
    const cut = mover.w - (right - left);
    if (right - left < 4) {
      debris.push({ x: mover.x, y: screenY(mover.i), w: mover.w, i: mover.i, vx: side * 40, vy: 0, rot: 0, spin: side, alpha: 1 });
      wait = 1.4;
      mover = null;
      return;
    }
    if (cut > 0.5) debris.push({ x: side > 0 ? right + cut / 2 : left - cut / 2, y: screenY(mover.i), w: cut, i: mover.i, vx: side * 40, vy: -40, rot: 0, spin: side, alpha: 1 });
    stack.push({ x: (left + right) / 2, w: right - left, i: mover.i });
    if (groundY() - stack.length * BLOCK_H < view.viewH * 0.6) {
      wait = 1.2;
      mover = null;
      return;
    }
    spawn();
    mover.aim = Math.random() < 0.3 ? 0 : (Math.random() - 0.5) * 30;
  }

  function frame(now) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    time += dt;
    simulate(dt);
    world.update(dt, cam);
    const p = isAnimated(look) ? paletteFor(basePalette, look, time) : palette;
    ctx.setTransform(view.pxScale, 0, 0, view.pxScale, 0, 0);
    world.draw(ctx);
    if (view.fieldX0 > 1) {
      ctx.fillStyle = 'rgba(0,0,0,0.18)';
      ctx.fillRect(-40, -40, view.fieldX0 + 40, view.viewH + 80);
      ctx.fillRect(view.fieldX1, -40, view.viewW - view.fieldX1 + 40, view.viewH + 80);
    }
    const ground = groundY() + cam;
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.fillRect(-40, ground, view.viewW + 80, view.viewH - ground + 80);
    for (const b of stack) {
      const y = screenY(b.i);
      if (y > -BLOCK_H && y < view.viewH) drawBlock(ctx, p, { x: b.x, y, w: b.w, index: b.i });
    }
    if (mover) drawBlock(ctx, p, { x: mover.x, y: screenY(mover.i), w: mover.w, index: mover.i });
    for (const d of debris) {
      ctx.save();
      ctx.translate(d.x, d.y + BLOCK_H / 2);
      ctx.rotate(d.rot);
      drawBlock(ctx, p, { x: 0, y: -BLOCK_H / 2, w: d.w, index: d.i, alpha: d.alpha });
      ctx.restore();
    }
    requestAnimationFrame(frame);
  }

  resize();
  window.addEventListener('resize', resize);
  profile.subscribe(() => {
    const next = currentLook();
    if (JSON.stringify(next) === JSON.stringify(look)) return;
    look = next;
    world.setTheme(look.world);
    basePalette = readPalette();
    palette = paletteFor(basePalette, look);
  });
  onThemeChange(() => {
    basePalette = readPalette();
    palette = paletteFor(basePalette, look);
  });
  requestAnimationFrame(frame);

  for (const link of document.querySelectorAll('#play-btn, #shop-btn, #quests-btn, #board-btn, #friends-btn, #polls-btn, #announcements-btn')) {
    link.addEventListener('click', e => {
      e.preventDefault();
      navigateTo(link.getAttribute('href'));
    });
    link.addEventListener('touchstart', () => link.classList.add('hover'), { passive: true });
    link.addEventListener('touchend', () => link.classList.remove('hover'), { passive: true });
    link.addEventListener('touchcancel', () => link.classList.remove('hover'), { passive: true });
  }
});