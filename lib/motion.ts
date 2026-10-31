/** Shared motion tokens — importable from server and client modules alike. */
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;
export const EASE_OUT_QUART = [0.25, 1, 0.5, 1] as const;
export const EASE_IN_OUT_SOFT = [0.65, 0, 0.35, 1] as const;

export const SPRING_SOFT = { type: "spring", stiffness: 180, damping: 24, mass: 0.6 } as const;
export const SPRING_SNAPPY = { type: "spring", stiffness: 420, damping: 32, mass: 0.6 } as const;
