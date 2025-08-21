import { defineStore } from "pinia";

export const useCanvasStore = defineStore("canvas", {
  state: () => ({
    page: {
      pageSize: "A4",
      pageOrientation: "portrait",
      pageMargins: "10, 10, 10, 10"
    } as Record<string, any>,
    el: {} as Record<string, any>,
  }),
  actions: {
    setPage(options: Record<string, any>) {
      for (const key in options) {
        this.page[key] = options[key];
      }
    },
  },
  getters: {
    doubleCount: state => state
  }
});
