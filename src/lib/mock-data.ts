import {
    BudgetRequest,
    BudgetType,
    CurrencyEntity,
    Employee,
    OrgStructure,
    EnvelopeType,
    FundingSource,
    ApprovalWorkflow,
    BudgetAlert
} from '@/types'

// Mock Budget Types
export const mockBudgetTypes: BudgetType[] = [
    {
        id: '1',
        code: 'OPEX',
        name: 'Operational Expenditure',
        description: 'Day-to-day operational expenses',
        isActive: true,
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z',
    },
    {
        id: '2',
        code: 'CAPEX',
        name: 'Capital Expenditure',
        description: 'Long-term investments and assets',
        isActive: true,
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z',
    },
    {
        id: '3',
        code: 'PROJECT',
        name: 'Project Budget',
        description: 'Specific project-related expenses',
        isActive: true,
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z',
    },
]

// Mock Currencies
export const mockCurrencies: CurrencyEntity[] = [
    {
        id: '1',
        code: 'USD',
        name: 'US Dollar',
        symbol: '$',
        exchangeRate: 1.0,
        isBaseCurrency: true,
        isActive: true,
    },
    {
        id: '2',
        code: 'EUR',
        name: 'Euro',
        symbol: '€',
        exchangeRate: 0.92,
        isBaseCurrency: false,
        isActive: true,
    },
    {
        id: '3',
        code: 'GBP',
        name: 'British Pound',
        symbol: '£',
        exchangeRate: 0.79,
        isBaseCurrency: false,
        isActive: true,
    },
]

// Mock Employees
export const mockEmployees: Employee[] = [
    {
        id: '1',
        employeeCode: 'EMP001',
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@lightbudget.com',
        phone: '+1234567890',
        jobPositionId: '1',
        orgStructureId: '1',
        isActive: true,
        createdAt: '2024-01-01T00:00:00Z',
    },
    {
        id: '2',
        employeeCode: 'EMP002',
        firstName: 'Jane',
        lastName: 'Smith',
        email: 'jane.smith@lightbudget.com',
        phone: '+1234567891',
        jobPositionId: '2',
        orgStructureId: '2',
        isActive: true,
        createdAt: '2024-01-01T00:00:00Z',
    },
]

// Mock Org Structure
export const mockOrgStructure: OrgStructure[] = [
    {
        id: '1',
        code: 'EXEC',
        name: 'Executive',
        level: 1,
        managerId: undefined,
        isActive: true,
    },
    {
        id: '2',
        code: 'FIN',
        name: 'Finance Department',
        parentId: '1',
        level: 2,
        managerId: '1',
        isActive: true,
    },
    {
        id: '3',
        code: 'IT',
        name: 'IT Department',
        parentId: '1',
        level: 2,
        managerId: '1',
        isActive: true,
    },
]

// Mock Envelope Types
export const mockEnvelopeTypes: EnvelopeType[] = [
    {
        id: '1',
        code: 'DEPT',
        name: 'Departmental',
        description: 'Department-level budget envelope',
        isActive: true,
    },
    {
        id: '2',
        code: 'PROJ',
        name: 'Project',
        description: 'Project-specific budget envelope',
        isActive: true,
    },
]

// Mock Funding Sources
export const mockFundingSources: FundingSource[] = [
    {
        id: '1',
        code: 'INTERNAL',
        name: 'Internal Funding',
        description: 'Company internal budget allocation',
        totalAmount: 1000000,
        currencyId: '1',
        isActive: true,
    },
    {
        id: '2',
        code: 'GRANT',
        name: 'Grant Funding',
        description: 'External grant funding',
        totalAmount: 500000,
        currencyId: '1',
        isActive: true,
    },
]

// Mock Budget Requests
export const mockBudgetRequests: BudgetRequest[] = [
    {
        id: '1',
        requestNumber: 'BR-2024-001',
        title: 'Q1 Marketing Campaign',
        description: 'Digital marketing campaign for product launch',
        budgetTypeId: '1',
        envelopeTypeId: '1',
        fiscalYear: 2024,
        requestorId: '1',
        orgStructureId: '2',
        totalAmount: 50000,
        currencyId: '1',
        status: 'IN_APPROVAL',
        priority: 'HIGH',
        submittedAt: '2024-01-15T10:00:00Z',
        createdAt: '2024-01-10T10:00:00Z',
        updatedAt: '2024-01-15T10:00:00Z',
    },
    {
        id: '2',
        requestNumber: 'BR-2024-002',
        title: 'IT Infrastructure Upgrade',
        description: 'Server and network equipment upgrade',
        budgetTypeId: '2',
        envelopeTypeId: '1',
        fiscalYear: 2024,
        requestorId: '2',
        orgStructureId: '3',
        totalAmount: 150000,
        currencyId: '1',
        status: 'APPROVED',
        priority: 'URGENT',
        submittedAt: '2024-01-20T10:00:00Z',
        approvedAt: '2024-01-25T14:30:00Z',
        createdAt: '2024-01-18T10:00:00Z',
        updatedAt: '2024-01-25T14:30:00Z',
    },
    {
        id: '3',
        requestNumber: 'BR-2024-003',
        title: 'Employee Training Program',
        description: 'Annual employee development and training',
        budgetTypeId: '1',
        envelopeTypeId: '1',
        fiscalYear: 2024,
        requestorId: '1',
        orgStructureId: '2',
        totalAmount: 30000,
        currencyId: '1',
        status: 'DRAFT',
        priority: 'MEDIUM',
        createdAt: '2024-02-01T10:00:00Z',
        updatedAt: '2024-02-01T10:00:00Z',
    },
]

// Mock Approval Workflows
export const mockApprovalWorkflows: ApprovalWorkflow[] = [
    {
        id: '1',
        budgetRequestId: '1',
        currentLevel: 2,
        status: 'PENDING',
        createdAt: '2024-01-15T10:00:00Z',
        updatedAt: '2024-01-16T10:00:00Z',
        steps: [
            {
                id: '1-1',
                workflowId: '1',
                level: 1,
                approverId: '1',
                status: 'APPROVED',
                comments: 'Approved for next level review',
                actionDate: '2024-01-16T10:00:00Z',
                dueDate: '2024-01-20T10:00:00Z',
            },
            {
                id: '1-2',
                workflowId: '1',
                level: 2,
                approverId: '2',
                status: 'PENDING',
                dueDate: '2024-01-25T10:00:00Z',
            },
        ],
    },
]

// Mock Budget Alerts
export const mockBudgetAlerts: BudgetAlert[] = [
    {
        id: '1',
        budgetRequestId: '2',
        alertType: 'THRESHOLD',
        level: 'WARNING',
        message: 'Budget consumption at 75% - approaching threshold',
        threshold: 75,
        currentValue: 75,
        isRead: false,
        createdAt: '2024-02-01T10:00:00Z',
    },
    {
        id: '2',
        budgetRequestId: '1',
        alertType: 'DEADLINE',
        level: 'CRITICAL',
        message: 'Approval deadline approaching in 2 days',
        isRead: false,
        createdAt: '2024-02-02T10:00:00Z',
    },
]
