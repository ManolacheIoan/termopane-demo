import next from "eslint-config-next/core-web-vitals";
import ts from "eslint-config-next/typescript";

// Linkurile spre ancore (/#produse) sunt <a> native intenționat: Next <Link> ignoră un click repetat pe același hash.
const config = [...next, ...ts, { rules: { "@next/next/no-html-link-for-pages": "off" } }, { ignores: [".next/**", "out/**", "next-env.d.ts"] }];
export default config;
