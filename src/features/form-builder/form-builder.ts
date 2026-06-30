import { LitElement, html, css } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';

type Field = {
  type: string;
  label: string;
  name: string;
  required?: boolean;
};

@customElement('form-builder')
export class FormBuilder extends LitElement {

  @property({ type: Array })
  declare schema: Field[];

  @state()
  declare formData: Record<string, string>;

  constructor() {
    super();

    this.schema = [];
    this.formData = {};
  }

  static styles = css`
    .form {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    label {
      font-weight: 500;
    }

    input {
      padding: 8px;
      border: 1px solid #ccc;
      border-radius: 6px;
    }

    .error {
      color: red;
      font-size: 12px;
    }
  `;

  render() {
    return html`
      <div class="form">
        ${this.schema.map(field => this.renderField(field))}

        <ui-button @btn-click=${this.submitForm}>
          Submit
        </ui-button>
      </div>
    `;
  }

  renderField(field: Field) {
    return html`
      <div>
        <label>${field.label}</label>

        <input
          type=${field.type}
          @input=${(e: any) =>
            this.handleInput(field.name, e.target.value)}
        />

        ${this.renderError(field)}
      </div>
    `;
  }

  handleInput(name: string, value: string) {
    this.formData = {
      ...this.formData,
      [name]: value   // ✅ IMPORTANT FIX
    };
  }

  renderError(field: Field) {
    if (field.required && !this.formData[field.name]) {
      return html`<div class="error">Required</div>`;
    }
    return null;
  }

  submitForm() {
    console.log('Form Data:', this.formData);
  }
}