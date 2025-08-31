import { create } from "zustand";
import { UserProps } from "../../helpers/interfaces/user-props";


export type CartItem = UserProps & { qty: number };


interface ServiceStore {
    service: CartItem[];
    addService: (item: UserProps) => void;
    removeOne: (id: number) => void;                           // decrement one (and remove if 0)
    removeAll: (id: number) => void;
    clearService: () => void;
}


export const useServiceStore = create<ServiceStore>((set) => ({
    service: [],
    addService: (item, q = 1) =>
        set((state) => {
            const idx = state.service.findIndex((x) => x.id === item.id);
            if (idx === -1) {
                return { service: [...state.service, { ...item, qty: q }] };
            }
            const next = [...state.service];
            next[idx] = { ...next[idx], qty: next[idx].qty + q };
            return { service: next };
        }),
    removeOne: (id) =>
        set((state) => {
            const idx = state.service.findIndex((x) => x.id === id);
            if (idx === -1) return state;
            const item = state.service[idx];
            if (item.qty > 1) {
                const next = [...state.service];
                next[idx] = { ...item, qty: item.qty - 1 };
                return { service: next };
            }
            // qty would become 0 → remove the line
            return { service: state.service.filter((x) => x.id !== id) };
        }),

    removeAll: (id) =>
        set((state) => ({ service: state.service.filter((x) => x.id !== id) })),

    clearService: ()=> set({service: []})
}))