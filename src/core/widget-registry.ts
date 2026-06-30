import { html } from 'lit';

export const widgetRegistry: Record<string, () => unknown> = {
  stats: () => html`<widget-stats></widget-stats>`,
  form: () => html`<widget-form></widget-form>`
};