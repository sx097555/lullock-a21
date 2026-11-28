// Firefly Ring: a slow forest-firefly bedtime puzzle. One session, one puzzle:
// turn the rings, settle them, watch the wood grow darker and quieter,
// and close with a short breathing cue. No score, no timer, no fail state.
export const TITLE = 'Firefly Ring';
export const TAGLINE = 'Turn the rings until the fireflies line up into one quiet line of light.';
export const MECHANIC = 'firefly-ring';
export const RING_COUNT = 3;
export const MARKS_PER_RING = [7, 9, 11];
export const TOLERANCE = 0.09;
export const PALETTE = {
  skyTop: '#0d2b26', skyBot: '#04120f', ring: '#2e6b57',
  mark: '#ffd98a', glow: '#ffce6b', text: '#dcefe4', leaf: '#3f8f6a',
};
export const PAD_BASE = [110.0, 164.81];
export const BREATH = { inhale: 4, exhale: 6, cycles: 3 };
export const STEP = 1 / 60;
