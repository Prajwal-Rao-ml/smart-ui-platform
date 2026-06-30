const BASE_URL = `${import.meta.env.VITE_BASE_URL}/widgets`;

export const widgetAPIs = {
  async getWidgets() {
    const res = await fetch(BASE_URL);
    return res.json();
  },

  async addWidget(widget: { type: string }) {
    const res = await fetch(BASE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(widget),
    });
    return res.json();
  },

  async deleteWidget(id: number) {
    await fetch(`${BASE_URL}/${id}`, {
      method: "DELETE",
    });
  },

  async updateWidget(id: number, data: any) {
    const res = await fetch(`${BASE_URL}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return res.json();
  },
};
