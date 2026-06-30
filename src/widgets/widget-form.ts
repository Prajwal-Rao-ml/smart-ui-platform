import { LitElement, html } from 'lit';
import { customElement } from 'lit/decorators.js';

@customElement('widget-form')
export class WidgetForm extends LitElement {

  schema = [
    { type: 'text', label: 'Name', name: 'name', required: true },
    { type: 'email', label: 'Email', name: 'email', required: true }
  ];

  render() {
    return html`
      <ui-card>
        <span slot="title">Form Widget</span>

        <form-builder .schema=${this.schema}></form-builder>
      </ui-card>
    `;
  }
}
``