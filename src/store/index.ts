import { create } from 'zustand'
import { BudgetRequest, BudgetType, Employee, ApprovalWorkflow } from '@/types'

interface AppState {
    // Budget Requests
    budgetRequests: BudgetRequest[]
    addBudgetRequest: (request: BudgetRequest) => void
    updateBudgetRequest: (id: string, request: Partial<BudgetRequest>) => void
    deleteBudgetRequest: (id: string) => void

    // Master Data
    budgetTypes: BudgetType[]
    employees: Employee[]

    // Approvals
    approvalWorkflows: ApprovalWorkflow[]

    // UI State
    sidebarOpen: boolean
    toggleSidebar: () => void

    // Notifications
    notifications: Array<{
        id: string
        type: 'success' | 'error' | 'warning' | 'info'
        message: string
    }>
    addNotification: (notification: Omit<AppState['notifications'][0], 'id'>) => void
    removeNotification: (id: string) => void
}

export const useStore = create<AppState>((set) => ({
    // Initial state
    budgetRequests: [],
    budgetTypes: [],
    employees: [],
    approvalWorkflows: [],
    sidebarOpen: true,
    notifications: [],

    // Actions
    addBudgetRequest: (request) =>
        set((state) => ({
            budgetRequests: [...state.budgetRequests, request],
        })),

    updateBudgetRequest: (id, request) =>
        set((state) => ({
            budgetRequests: state.budgetRequests.map((r) =>
                r.id === id ? { ...r, ...request } : r
            ),
        })),

    deleteBudgetRequest: (id) =>
        set((state) => ({
            budgetRequests: state.budgetRequests.filter((r) => r.id !== id),
        })),

    toggleSidebar: () =>
        set((state) => ({ sidebarOpen: !state.sidebarOpen })),

    addNotification: (notification) =>
        set((state) => ({
            notifications: [
                ...state.notifications,
                { ...notification, id: Math.random().toString(36).substr(2, 9) },
            ],
        })),

    removeNotification: (id) =>
        set((state) => ({
            notifications: state.notifications.filter((n) => n.id !== id),
        })),
}))
