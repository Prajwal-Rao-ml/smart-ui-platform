import { LitElement, html, css } from "lit";
import { customElement, state } from "lit/decorators.js";
import { widgetRegistry } from "../core/widget-registry";
import { store } from "../core/store";
import { eventBus } from "../core/event-bus";
import { EVENTS } from "../core/events";

@customElement("app-root")
export class AppRoot extends LitElement {
  @state()
  declare widgets: { id: number; type: string }[];

  constructor() {
    super();

    this.widgets = store.getState().widgets;

    store.subscribe((state: any) => {
      this.widgets = state.widgets;
    });
    store.init();
  }

  static styles = css`
    :host {
      display: block;
      height: 100vh;
      font-family: Inter, Arial, sans-serif;
      color: var(--text);
    }

    .layout {
      display: grid;
      grid-template-columns: 240px 1fr;
      height: 100%;
    }

    aside {
      background: #111827;
      color: white;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    main {
      padding: 24px;
      background: var(--bg);
    }

    .header {
      display: flex;
      justify-content: space-between;
      margin-bottom: 24px;
    }

    .dashboard {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      gap: 16px;
    }
  `;

  render() {
    return html`
      <div class="layout">
        <aside>
          <h2>Smart UI</h2>
          <ui-button @btn-click=${this.addWidget}>+ Add Widget</ui-button>
          <ui-button @btn-click=${this.removeWidget}>- Remove Widget</ui-button>
        </aside>

        <main>
          <div class="header">
            <h1>Dashboard</h1>
            <ui-button @btn-click=${this.toggleTheme}> Toggle Theme </ui-button>
          </div>

          <div class="dashboard">${this.renderWidgets()}</div>
        </main>
      </div>
    `;
  }

  renderWidgets() {
    return this.widgets.map((widget) => {
      const renderer = widgetRegistry[widget.type];
      return renderer ? renderer() : html`<p>Unknown widget</p>`;
    });
  }

  addWidget() {
  eventBus.dispatchEvent(new Event(EVENTS.ADD_WIDGET));
}

  removeWidget() {
  eventBus.dispatchEvent(new Event(EVENTS.REMOVE_WIDGET));
}

  toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme");
    document.documentElement.setAttribute(
      "data-theme",
      current === "dark" ? "light" : "dark",
    );
  }
}
