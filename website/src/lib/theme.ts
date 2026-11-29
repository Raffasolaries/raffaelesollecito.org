/**
 * Runs before first paint (inline in <head>): defaults to dark Sumi ink on first visit
 * unless the visitor explicitly saved "light" via the theme toggle. Prevents flash on load.
 */
export const THEME_INIT_SCRIPT = `(function(){var m="dark";try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark"){m=t}}catch(e){}document.documentElement.classList.toggle("dark",m==="dark")})()`;

/** Browser UI color (dark sumi by default). */
export const THEME_COLORS = [
  { media: "(prefers-color-scheme: dark)", color: "#0e1217" },
  { media: "(prefers-color-scheme: light)", color: "#0e1217" },
];
