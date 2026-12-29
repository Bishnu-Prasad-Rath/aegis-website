// Vite handles CSS imports at build time; this declaration lets tsc (noEmit)
// resolve the side-effect import in App.tsx without emitting anything.
declare module '*.css' {
  const _: void;
  export default _;
}