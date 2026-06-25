import { create } from "zustand";

export const useStore = create((set) => ({
  user: {
    name: "",
    username: "",
    email: "",
    mobile: "",
    agreed: false,
  },
  categories: [],
  notes: localStorage.getItem("super_app_notes") || "",

  setUser: (userData) => set({ user: userData }),
  setCategories: (categoryArray) => set({ categories: categoryArray }),
  toggleCategory: (category) => set((state) => {
    const isSelected = state.categories.includes(category);
    const updated = isSelected
      ? state.categories.filter((c) => c !== category)
      : [...state.categories, category];
    return { categories: updated };
  }),
  setNotes: (noteText) => {
    localStorage.setItem("super_app_notes", noteText);
    set({ notes: noteText });
  },
  resetStore: () => {
    localStorage.removeItem("super_app_notes");
    set({
      user: { name: "", username: "", email: "", mobile: "", agreed: false },
      categories: [],
      notes: ""
    });
  }
}));