import { nodeResolve } from "@rollup/plugin-node-resolve";
import terser from "@rollup/plugin-terser";
import { rollupPluginHTML as html } from "@web/rollup-plugin-html";
import { minifyHTMLLiterals } from "@lit-labs/rollup-plugin-minify-html-literals";
import summary from "rollup-plugin-summary";

export default {
  input: "index.html",

  plugins: [
    html({
      minify: true,
    }),

    nodeResolve(),

    minifyHTMLLiterals(),

    terser(),

    summary(),
  ],

  output: {
    dir: "dist",
  },
};
