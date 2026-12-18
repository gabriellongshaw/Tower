export const GAME = {
  id: 'tower',
  name: 'Tower',
  author: 'Gabriel Longshaw',

  title: 'Tower | Block Stacking Game',
  description: 'A tap-to-stack tower builder. Drop sliding blocks, line them up perfectly, build as high as you can, earn coins, unlock blocks, finishes, effects and skies, and climb the leaderboard.',
  manifestDescription: 'A tap-to-stack tower builder. Stack blocks, earn coins, shop for block styles and skies, and climb the leaderboard.',
  keywords: 'Tower, stack game, block stacking, tap game, web game, browser game, Gabriel Longshaw',
  tagline: "Tap. Stack. Reach higher.",
  siteUrl: 'https://www.gabriellongshaw.co.uk/projects/Tower/',
  preview: { width: 1200, height: 630, alt: 'Tower: a tall stack of colourful blocks with a sliding block above and a Play button' },
  orientation: null,

  playPath: 'play/',
  guide: false,

  theme: { light: '#f0fdfa', dark: '#06191a', accent: '#14b8a6' },
  toast: {
    light: '--bg:#ffffff;--fg:#042f2e;--meta:rgba(4,47,46,.7);--line:#99f6e4;--soft:#ccfbf1;--soft-hover:#99f6e4;--accent:#0f766e;--on-accent:#ffffff;--shadow:0 10px 30px rgba(20,184,166,.22),0 2px 8px rgba(4,47,46,.08)',
    dark: '--bg:#0d2e30;--fg:#ccfbf1;--meta:rgba(204,251,241,.6);--line:#134e4a;--soft:#0f3033;--soft-hover:#134e4a;--accent:#2dd4bf;--on-accent:#042f2e;--shadow:0 10px 30px rgba(0,0,0,.45),0 2px 8px rgba(0,0,0,.3)'
  },

  firestore: false,
  apiUrl: 'https://tower-taupe-chi.vercel.app/api/game',
  origins: ['https://tower-taupe-chi.vercel.app'],

  csp: { play: null },

  release: { repo: 'gabriellongshaw/Tower', tagPrefix: 'v' },

  copy: {
    players: 'players',
    lookDesc: 'Your blocks, finish, effect and sky',
    lookAria: 'Tower look',
    shopDescription: 'Customise your Tower with blocks, finishes, effects and skies.'
  },
  messages: {
    saveError: {
      anon: 'Guest saves are not enabled yet. Sign in to save your coins.',
      server: 'The server could not load your save. Try again soon.',
      offline: 'Could not reach the server. Check your connection.'
    }
  },

  overrides: []
};