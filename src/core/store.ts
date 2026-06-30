import { eventBus } from "./event-bus";
import { EVENTS } from "./events";

import {widgetAPIs} from "../services/widget-api"

type Widget = { id: number; type: string };

const STORAGE_KEY = "smart-ui-widgets";

class Store {
  private state = {
    widgets: [] as Widget[],
  };

  private listeners: Function[] = [];

  getState() {
    return this.state;
  }

  subscribe(fn: Function) {
    this.listeners.push(fn);
  }

  setState(newState: Partial<typeof this.state>) {
    this.state = { ...this.state, ...newState };
    this.listeners.forEach(fn => fn(this.state));
  }

  async init() {
    const widgets = await widgetAPIs.getWidgets();

    this.state.widgets =
      widgets && widgets.length > 0
        ? widgets
        : [{ id: 1, type: "stats" }];

    this.listeners.forEach(fn => fn(this.state));
  }
}

export const store = new Store();


eventBus.addEventListener(EVENTS.ADD_WIDGET, async () => {
  const types = ["stats", "form"];
  const randomType =
    types[Math.floor(Math.random() * types.length)];

  const newWidget = await widgetAPIs.addWidget({
    type: randomType
  });

  const current = store.getState().widgets;

  store.setState({
    widgets: [...current, newWidget],
  });
});

eventBus.addEventListener(EVENTS.REMOVE_WIDGET, async () => {
  const current = store.getState().widgets;
  const last = current[current.length - 1];

  if (!last) return;

  await widgetAPIs.deleteWidget(last.id);

  store.setState({
    widgets: current.slice(0, -1),
  });
});