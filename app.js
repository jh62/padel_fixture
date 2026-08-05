import { LitElement, html, css } from "lit";
import "./src/home-page";

export class App extends LitElement {
  static properties = {};

  static styles = css`
    :host {
      display: block;
    }
  `;

  createRenderRoot() {
    return this;
  }

  render() {
    return html`<home-page></home-page> `;
  }
}

customElements.define("app-root", App);
