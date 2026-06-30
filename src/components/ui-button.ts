import { LitElement, html, css } from 'lit';
import { customElement } from 'lit/decorators.js';

@customElement('ui-button')
export class UIButton extends LitElement {

  static styles = css`
    button {
      padding: 8px 12px;
      border-radius: 6px;
      border: none;
      cursor: pointer;
      background: var(--primary);
      color: white;
      font-size: 14px;
    }

    button:hover {
      opacity: 0.9;
    }
  `;

  render() {
    return html`
      <button @click=${this.handleClick}>
        <slot></slot>
      </button>
    `;
  }

  handleClick(e: Event) {
    this.dispatchEvent(new CustomEvent('btn-click', {
      detail: e,
      bubbles: true,
      composed: true
    }));
  }
}
