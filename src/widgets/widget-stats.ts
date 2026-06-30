import { LitElement, html, css } from 'lit';
import { customElement } from 'lit/decorators.js';

@customElement('widget-stats')
export class WidgetStats extends LitElement {

  static styles = css`
    .stat {
      font-size: 20px;
      font-weight: bold;
    }
  `;

  render() {
    return html`
      <ui-card>
        <span slot="title">Stats Widget</span>
        <div class="stat">${Math.floor(Math.random() * 1000)}</div>
      </ui-card>
    `;
  }
}