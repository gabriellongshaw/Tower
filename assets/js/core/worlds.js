const sky = (id, name, price, top, bottom, tone, cloud, stars = false) => ({ id: `world:${id}`, name, price, top, bottom, tone, cloud, stars });

export const WORLDS = [
  sky('dawn', 'Dawn', 0, '#bdeee8', '#fde9d0', 'light', '#ffffff'),
  sky('day', 'Clear day', 60, '#60a5fa', '#e0f2fe', 'dark', '#ffffff'),
  sky('mint', 'Mint', 80, '#a7f3d0', '#ecfdf5', 'light', '#ffffff'),
  sky('sunset', 'Sunset', 100, '#312e81', '#fb923c', 'dark', '#fda4af'),
  sky('dusk', 'Dusk', 100, '#1e1b4b', '#be185d', 'dark', '#f9a8d4', true),
  sky('candy', 'Candy', 120, '#fbcfe8', '#ddd6fe', 'light', '#ffffff'),
  sky('night', 'Night', 140, '#020617', '#1e293b', 'dark', '#475569', true),
  sky('aurora', 'Aurora', 180, '#022c22', '#4c1d95', 'dark', '#6ee7b7', true),
  sky('space', 'Deep space', 220, '#000000', '#1e1b4b', 'dark', '#4338ca', true)
];