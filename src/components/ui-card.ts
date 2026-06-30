import { LitElement, html, css } from 'lit';
import { customElement } from 'lit/decorators.js';

@customElement('ui-card')
export class UICard extends LitElement {

  static styles = css`
    :host {
      display: block;
    }

    .card {
      background: var(--card-bg);
      color: var(--text);
      padding: 16px;
      border-radius: 8px;
      box-shadow: var(--card-shadow);
      transition: all 0.2s ease;
    }

    .header {
      font-weight: 600;
      margin-bottom: 8px;
    }
  `;

  render() {
    return html`
      <div class="card">
        <div class="header">
          <slot name="title"></slot>
        </div>

        <div class="content">
          <slot></slot>
        </div>
      </div>
    `;
  }
}