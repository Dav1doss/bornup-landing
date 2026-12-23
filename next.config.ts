import type { NextConfig } from "next";

/** Files in public/ are kept by the browser: fonts for a year, pictures for a month. Rename a picture when it changes. */
const keep = (days: number) => [{ key: "Cache-Control", value: `public, max-age=${days * 86400}${days > 300 ? ", immutable" : ""}` }];

const config: NextConfig = {
  headers: async () => [
    { source: "/fonts/:file*", headers: keep(365) },
    { source: "/img/:file*", headers: keep(30) },
    { source: "/cases/:file*", headers: keep(30) },
  ],
};

export default config;
