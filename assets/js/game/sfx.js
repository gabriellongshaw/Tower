export const MIN_GAP = { drop: 0.04, perfect: 0.05, cut: 0.05, fall: 0.2 };

export function createEffects({ blip, bus, now }) {
  return {
    drop: () => blip(bus(), { type: 'triangle', from: 180, to: 110, dur: 0.1, vol: 0.22 }),
    perfect: () => {
      blip(bus(), { from: 784, dur: 0.07, vol: 0.14 });
      blip(bus(), { from: 1047, dur: 0.07, vol: 0.14, t: now() + 0.06 });
      blip(bus(), { from: 1568, dur: 0.16, vol: 0.14, t: now() + 0.12 });
    },
    cut: () => blip(bus(), { type: 'square', from: 340, to: 200, dur: 0.1, vol: 0.1 }),
    fall: () => blip(bus(), { type: 'sawtooth', from: 320, to: 70, dur: 0.45, vol: 0.18 })
  };
}