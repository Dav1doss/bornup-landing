import "react";

// Lets inline styles carry CSS custom properties, e.g. style={{ "--i": 3 }}.
declare module "react" {
  interface CSSProperties {
    [key: `--${string}`]: string | number | undefined;
  }
}
