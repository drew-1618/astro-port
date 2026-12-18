const query = window.matchMedia('(prefers-reduced-motion: reduce)');

/* Current "reduce motion" setting. Cheap enough to read in every frame. */
export const reducedMotion = () => query.matches;
