// ==========================================
// LIGHTBUDGET - TYPE DEFINITIONS
// ==========================================

// Common Types
export type UUID = string;
export type ISODate = string;
export type Currency = 'USD' | 'EUR' | 'GBP' | 'XAF' | 'MAD';
export type UserRole = 'ADMIN' | 'MANAGER' | 'EMPLOYEE' | 'VIEWER' | 'APPROVER';
export type ApprovalStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'REVISION_REQUESTED';
export type BudgetStatusType = 'DRAFT' | 'SUBMITTED' | 'IN_APPROVAL' | 'APPROVED' | 'REJECTED' | 'ACTIVE' | 'CLOSED';
export type AlertLevel = 'INFO' | 'WARNING' | 'CRITICAL';
export type PriorityLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';

// ==========================================
// MASTER DATA ENTITIES
// ==========================================

export interface BudgetType {
    id: UUID;
    code: string;
    name: string;
    description?: string;
    isActive: boolean;
    createdAt: ISODate;
    updatedAt: ISODate;
}

export interface CurrencyEntity {
    id: UUID;
    code: string;
    name: string;
    symbol: string;
    exchangeRate: number;
    isBaseCurrency: boolean;
    isActive: boolean;
}

export interface EnvelopeType {
    id: UUID;
    code: string;
    name: string;
    description?: string;
    isActive: boolean;
}

export interface FundingSource {
    id: UUID;
    code: string;
    name: string;
    description?: string;
    totalAmount?: number;
    currencyId: UUID;
    isActive: boolean;
}

export interface BudgetStatus {
    id: UUID;
    code: string;
    name: string;
    description?: string;
    color: string;
    order: number;
}

export interface ApprovalLevel {
    id: UUID;
    level: number;
    name: string;
    description?: string;
    minAmount?: number;
    maxAmount?: number;
    isActive: boolean;
}

export interface GeoZone {
    id: UUID;
    code: string;
    name: string;
    description?: string;
}

export interface Country {
    id: UUID;
    code: string;
    name: string;
    geoZoneId?: UUID;
    isActive: boolean;
}

export interface Region {
    id: UUID;
    code: string;
    name: string;
    countryId: UUID;
}

export interface Province {
    id: UUID;
    code: string;
    name: string;
    regionId: UUID;
}

export interface District {
    id: UUID;
    code: string;
    name: string;
    provinceId: UUID;
}

export interface City {
    id: UUID;
    code: string;
    name: string;
    districtId: UUID;
}

export interface OrgStructure {
    id: UUID;
    code: string;
    name: string;
    parentId?: UUID;
    level: number;
    managerId?: UUID;
    isActive: boolean;
}

export interface Employee {
    id: UUID;
    employeeCode: string;
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
    jobPositionId?: UUID;
    orgStructureId?: UUID;
    managerId?: UUID;
    isActive: boolean;
    createdAt: ISODate;
}

export interface JobPosition {
    id: UUID;
    code: string;
    title: string;
    description?: string;
    level: number;
    isActive: boolean;
}

export interface ProjectRole {
    id: UUID;
    code: string;
    name: string;
    description?: string;
    isActive: boolean;
}

export interface ExternalOrg {
    id: UUID;
    code: string;
    name: string;
    type: string;
    country?: string;
    isActive: boolean;
}

export interface ExternalContact {
    id: UUID;
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
    externalOrgId: UUID;
    position?: string;
    isActive: boolean;
}

export interface ActivityDomain {
    id: UUID;
    code: string;
    name: string;
    description?: string;
    isActive: boolean;
}

// ==========================================
// BUDGET REQUEST
// ==========================================

export interface BudgetRequest {
    id: UUID;
    requestNumber: string;
    title: string;
    description?: string;
    budgetTypeId: UUID;
    envelopeTypeId?: UUID;
    fiscalYear: number;
    requestorId: UUID;
    orgStructureId: UUID;
    totalAmount: number;
    currencyId: UUID;
    status: BudgetStatusType;
    priority: PriorityLevel;
    submittedAt?: ISODate;
    approvedAt?: ISODate;
    createdAt: ISODate;
    updatedAt: ISODate;

    // Business Case
    businessCase?: BusinessCase;

    // Budget Breakdown
    breakdowns?: BudgetBreakdown[];

    // Attachments
    attachments?: Attachment[];
}

export interface BusinessCase {
    id: UUID;
    budgetRequestId: UUID;
    objective: string;
    justification: string;
    expectedOutcomes: string;
    riskAssessment?: string;
    alternativesConsidered?: string;
    strategicAlignment?: number; // 1-10
    urgency?: number; // 1-10
    impactScore?: number; // 1-10
    feasibilityScore?: number; // 1-10
}

export interface BudgetBreakdown {
    id: UUID;
    budgetRequestId: UUID;
    category: string;
    description: string;
    amount: number;
    currencyId: UUID;
    quarter?: number;
    month?: number;
    notes?: string;
}

export interface Attachment {
    id: UUID;
    entityType: string;
    entityId: UUID;
    fileName: string;
    fileUrl: string;
    fileSize: number;
    mimeType: string;
    uploadedBy: UUID;
    uploadedAt: ISODate;
}

// ==========================================
// BUDGET APPROVAL
// ==========================================

export interface ApprovalWorkflow {
    id: UUID;
    budgetRequestId: UUID;
    currentLevel: number;
    status: ApprovalStatus;
    createdAt: ISODate;
    updatedAt: ISODate;
    steps: ApprovalStep[];
}

export interface ApprovalStep {
    id: UUID;
    workflowId: UUID;
    level: number;
    approverId: UUID;
    status: ApprovalStatus;
    comments?: string;
    actionDate?: ISODate;
    dueDate?: ISODate;
}

export interface ApprovalMatrix {
    id: UUID;
    budgetTypeId: UUID;
    minAmount: number;
    maxAmount: number;
    approvalLevels: ApprovalLevel[];
}

// ==========================================
// BUDGET MONITORING
// ==========================================

export interface BudgetConsumption {
    id: UUID;
    budgetRequestId: UUID;
    allocatedAmount: number;
    consumedAmount: number;
    remainingAmount: number;
    consumptionRate: number; // percentage
    lastUpdated: ISODate;
}

export interface ExpenseEntry {
    id: UUID;
    budgetRequestId: UUID;
    description: string;
    amount: number;
    currencyId: UUID;
    expenseDate: ISODate;
    category: string;
    enteredBy: UUID;
    approvedBy?: UUID;
    status: 'PENDING' | 'APPROVED' | 'REJECTED';
    createdAt: ISODate;
}

export interface BudgetAlert {
    id: UUID;
    budgetRequestId: UUID;
    alertType: 'THRESHOLD' | 'VARIANCE' | 'DEADLINE' | 'ANOMALY';
    level: AlertLevel;
    message: string;
    threshold?: number;
    currentValue?: number;
    isRead: boolean;
    createdAt: ISODate;
}

export interface Reforecast {
    id: UUID;
    budgetRequestId: UUID;
    originalAmount: number;
    reforecastAmount: number;
    variance: number;
    variancePercentage: number;
    reason: string;
    requestedBy: UUID;
    status: ApprovalStatus;
    createdAt: ISODate;
}

// ==========================================
// DASHBOARD & ANALYTICS
// ==========================================

export interface DashboardWidget {
    id: string;
    type: 'KPI' | 'CHART' | 'TABLE' | 'ALERT' | 'TREND';
    title: string;
    position: { x: number; y: number; w: number; h: number };
    config: Record<string, any>;
    data?: any;
}

export interface KPIMetric {
    label: string;
    value: number | string;
    trend?: number;
    trendDirection?: 'up' | 'down' | 'stable';
    format?: 'currency' | 'percentage' | 'number';
    comparison?: string;
}

export interface ChartData {
    labels: string[];
    datasets: {
        label: string;
        data: number[];
        backgroundColor?: string | string[];
        borderColor?: string;
    }[];
}

// ==========================================
// SETTINGS
// ==========================================

export interface SystemSettings {
    organizationName: string;
    fiscalYearStart: number; // month (1-12)
    baseCurrency: string;
    defaultApprovalThreshold: number;
    alertThresholds: {
        warning: number;
        critical: number;
    };
    workflowSettings: {
        autoEscalationDays: number;
        requireComments: boolean;
    };
}

export interface UserSettings {
    userId: UUID;
    theme: 'light' | 'dark' | 'system';
    language: string;
    timezone: string;
    notifications: {
        email: boolean;
        inApp: boolean;
        frequency: 'realtime' | 'daily' | 'weekly';
    };
    dashboardLayout: DashboardWidget[];
}

// ==========================================
// UI STATE TYPES
// ==========================================

export interface TableState {
    page: number;
    pageSize: number;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
    filters?: Record<string, any>;
    searchQuery?: string;
}

export interface FormState<T> {
    data: Partial<T>;
    errors: Record<string, string>;
    isSubmitting: boolean;
    isDirty: boolean;
}

export interface ModalState {
    isOpen: boolean;
    mode: 'create' | 'edit' | 'view' | 'delete';
    data?: any;
}

export interface NotificationState {
    id: string;
    type: 'success' | 'error' | 'warning' | 'info';
    message: string;
    duration?: number;
}
