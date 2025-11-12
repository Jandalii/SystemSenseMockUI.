import { create } from "zustand"

interface DashboardStore {
  selectedPeriod: "today" | "week" | "month"
  setPeriod: (period: "today" | "week" | "month") => void
  selectedStore?: string
  setSelectedStore: (storeId: string) => void
}

export const useDashboardStore = create<DashboardStore>((set) => ({
  selectedPeriod: "month",
  setPeriod: (period) => set({ selectedPeriod: period }),
  setSelectedStore: (storeId) => set({ selectedStore: storeId }),
}))
