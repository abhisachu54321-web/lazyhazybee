// Shared mutable values: the scroll handler and render loop never use React state.
export const cameraMotion = { progress: 0, damped: 0, initialized: false, locked: false };
