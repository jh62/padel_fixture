import { nodeResolve } from "@rollup/plugin-node-resolve";
import terser from "@rollup/plugin-terser";
import { rollupPluginHTML as html } from "@web/rollup-plugin-html";
import minifyHtmlLiterals from "@lit-labs/rollup-plugin-minify-html-literals";
import summary from "rollup-plugin-summary";

export default {
  // Cuando usas el plugin de HTML de @web, el input general puede ser directamente el index.html
  input: "index.html",

  plugins: [
    html({
      // Apuntamos de manera absoluta/relativa correcta al archivo raíz
      inputFile: "index.html",
      minify: true,
    }),

    nodeResolve(),

    minifyHtmlLiterals(),

    terser(),

    summary(),
  ],

  output: {
    dir: "dist",
    format: "es",
  },
};
