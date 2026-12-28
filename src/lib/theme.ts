// The visitor's theme choice. Every page opens light, whatever the system
// prefers (ADR-0010), until the visitor picks dark with the toggle; the pick is
// stored per browser and applied before first paint by THEME_INIT_SCRIPT, so a
// returning dark-mode visitor never sees a light flash.
//
// The brand tokens (`@davideimola/brand/tokens.css`) follow the system unless
// the page pins `data-theme`, so the root layout serves <html data-theme="light">.

export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "theme";

export function isTheme(value: unknown): value is Theme {
  return value === "light" || value === "dark";
}

/** The theme the page is showing: dark only when the visitor asked for it. */
export function resolveTheme(attribute: string | null | undefined): Theme {
  return attribute === "dark" ? "dark" : "light";
}

// Inlined into <head>. Runs before the body is parsed; storage can throw in a
// private window or with site data blocked, and the page must render anyway.
export const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY
)});if(t==="light"||t==="dark"){document.documentElement.setAttribute("data-theme",t);}}catch(e){}})();`;
