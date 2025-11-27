// Mock data for analytics module

export const mockAnalyticsData = {
    totalBudget: 500000,
    totalActual: 320000,
    totalCommitted: 380000,
    totalRemaining: 180000,
    consumptionRate: 64,

    budgetByDepartment: [
        { name: "Finance", value: 100000, actual: 38000 },
        { name: "IT", value: 150000, actual: 112500 },
        { name: "Marketing", value: 50000, actual: 46000 },
        { name: "Operations", value: 80000, actual: 22000 },
        { name: "HR", value: 60000, actual: 45000 },
        { name: "Sales", value: 60000, actual: 56500 },
    ],

    topVariances: [
        { name: "Marketing - Digital", planned: 50000, actual: 46000, variance: -4000 },
        { name: "IT - Infrastructure", planned: 150000, actual: 112500, variance: -37500 },
        { name: "Sales - Travel", planned: 30000, actual: 28500, variance: -1500 },
        { name: "Finance - Operations", planned: 100000, actual: 38000, variance: -62000 },
        { name: "HR - Recruitment", planned: 40000, actual: 35000, variance: -5000 },
    ],

    monthlyTrend: [
        { month: "Jan", planned: 40000, actual: 35000 },
        { month: "Feb", planned: 45000, actual: 42000 },
        { month: "Mar", planned: 50000, actual: 48000 },
        { month: "Apr", planned: 55000, actual: 52000 },
        { month: "May", planned: 60000, actual: 58000 },
        { month: "Jun", planned: 65000, actual: 62000 },
    ],

    yearOverYear: [
        { year: "2022", value: 450000 },
        { year: "2023", value: 480000 },
        { year: "2024", value: 500000 },
    ],

    budgetByType: [
        { type: "OPEX", value: 280000, percentage: 56 },
        { type: "CAPEX", value: 150000, percentage: 30 },
        { type: "PROJECT", value: 70000, percentage: 14 },
    ],

    envelopeProgress: [
        { envelope: "Finance - Q1", planned: 100000, actual: 38000, progress: 38 },
        { envelope: "IT - Infrastructure", planned: 150000, actual: 112500, progress: 75 },
        { envelope: "Marketing - Digital", planned: 50000, actual: 46000, progress: 92 },
        { envelope: "Operations - General", planned: 80000, actual: 22000, progress: 27.5 },
    ],

    predictiveAnalytics: {
        forecastedSpend: 485000,
        confidence: 85,
        riskScore: 35,
        projectedVariance: -15000,
        recommendations: [
            "Monitor Marketing budget closely - approaching 95% consumption",
            "IT Infrastructure showing positive variance - potential savings",
            "Consider reallocating unused Operations budget",
        ],
    },
}

export const mockKPIMetrics = [
    {
        id: "1",
        name: "Budget Utilization",
        value: 64,
        unit: "%",
        trend: "up",
        change: 5,
        target: 70,
        status: "on-track",
    },
    {
        id: "2",
        name: "Approval Cycle Time",
        value: 3.2,
        unit: "days",
        trend: "down",
        change: -0.5,
        target: 3,
        status: "on-track",
    },
    {
        id: "3",
        name: "Budget Accuracy",
        value: 92,
        unit: "%",
        trend: "up",
        change: 3,
        target: 90,
        status: "exceeding",
    },
    {
        id: "4",
        name: "Reforecast Frequency",
        value: 1.5,
        unit: "per quarter",
        trend: "down",
        change: -0.3,
        target: 1,
        status: "warning",
    },
]
