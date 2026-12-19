import { create } from "zustand";

export type PropertyType = "apartment" | "house" | "villa" | "studio" | null;

interface FilterState {
    search: string;
    type: PropertyType;
    bedrooms: number | null;
    minPrice: number | null;
    maxPrice: number | null;

    setSearch: (search: string) => void;
    setType: (type: PropertyType) => void;
    setBedrooms: (bedrooms: number | null) => void;
    setMinPrice: (minPrice: number | null) => void;
    setMaxPrice: (maxPrice: number | null) => void;
    resetFilters: () => void;
}


export const useFilterStore = create<FilterState>((set) => ({
    search: "",
    type: null,
    bedrooms: null,
    minPrice: null,
    maxPrice: null,
    setSearch: (value) => set({ search: value }),
    setType: (value) => set({ type: value }),
    setBedrooms: (value) => set({ bedrooms: value }),
    setMinPrice: (value) => set({ minPrice: value }),
    setMaxPrice: (value) => set({ maxPrice: value }),
    resetFilters: () =>
        set({
            search: "",
            type: null,
            bedrooms: null,
            minPrice: null,
            maxPrice: null,
        }),
}));
