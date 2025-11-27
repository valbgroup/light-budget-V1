"use client"

import { useState } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DataTable, Column } from "@/components/ui/data-table"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { mockBudgetConsumption } from "@/lib/mock-monitoring"
import { TrendingUp, TrendingDown, AlertTriangle, CheckCircle } from "lucide-react"

export default function BudgetConsumptionPage() {
    const [consumption, setConsumption] = useState(mockBudgetConsumption)
    const [fiscalYearFilter, setFiscalYearFilter] = useState("2024")

    const getStatusColor = (status: string) => {
        switch (status) {
            case "ON_TRACK":
                return "text-green-600"
            case "WARNING":
                return "text-yellow-600"
            case "CRITICAL":
                return "text-red-600"
            default:
                return "text-gray-600"
        }
    }

    const getStatusIcon = (status: string) => {
        switch (status) {
            case "ON_TRACK":
                return CheckCircle
            case "WARNING":
                return AlertTriangle
            case "CRITICAL":
                return AlertTriangle
            default:
                return CheckCircle
        }
    }

    const columns: Column<typeof consumption[0]>[] = [
        {
            key: "envelope",
            label: "Envelope / Cost Center",
            render: (value, row) => (
                <div>
                    <div className="font-medium">{value}</div>
                    <div className="text-xs text-muted-foreground">{row.budgetType}</div>
                </div>
            ),
        },
        {
            key: "plannedAmount",
            label: "Planned",
            render: (value) => `$${value.toLocaleString()}`,
        },
        {
            key: "committedAmount",
            label: "Committed",
            render: (value) => `$${value.toLocaleString()}`,
        },
        {
            key: "actualAmount",
            label: "Actual",
            render: (value) => `$${value.toLocaleString()}`,
        },
        {
            key: "remainingAmount",
            label: "Remaining",
            render: (value, row) => {
                const variance = value - (row.plannedAmount - row.actualAmount)
                return (
                    <div>
                        <div className="font-medium">${value.toLocaleString()}</div>
                        <div className={`text-xs flex items-center gap-1 ${variance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {variance >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                            {Math.abs(variance).toLocaleString()}
                        </div>
                    </div>
                )
            },
        },
        {
            key: "consumptionRate",
            label: "Consumption",
            render: (value, row) => {
                const StatusIcon = getStatusIcon(row.status)
                return (
                    <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                            <span>{value}%</span>
                            <StatusIcon className={`h-4 w-4 ${getStatusColor(row.status)}`} />
                        </div>
                        <Progress
                            value={value}
                            className={`h-2 ${value >= 90
                                    ? "[&>div]:bg-red-600"
                                    : value >= 75
                                        ? "[&>div]:bg-yellow-600"
                                        : "[&>div]:bg-green-600"
                                }`}
                        />
                    </div>
                )
            },
        },
        {
            key: "status",
            label: "Status",
            render: (value) => (
                <Badge
                    variant={
                        value === "ON_TRACK"
                            ? "success"
                            : value === "WARNING"
                                ? "warning"
                                : "destructive"
                    }
                >
                    {value.replace("_", " ")}
                </Badge>
            ),
        },
    ]

    const totalPlanned = consumption.reduce((sum, item) => sum + item.plannedAmount, 0)
    const totalActual = consumption.reduce((sum, item) => sum + item.actualAmount, 0)
    const totalRemaining = consumption.reduce((sum, item) => sum + item.remainingAmount, 0)
    const overallConsumption = (totalActual / totalPlanned) * 100

    const criticalCount = consumption.filter(c => c.status === "CRITICAL").length
    const warningCount = consumption.filter(c => c.status === "WARNING").length

    return (
        <MainLayout>
            <div className="space-y-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Budget Consumption Tracker</h1>
                    <p className="text-muted-foreground">
                        Monitor budget utilization across all envelopes and cost centers
                    </p>
                </div>

                {/* Summary Cards */}
                <div className="grid gap-4 md:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Planned</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">${totalPlanned.toLocaleString()}</div>
                            <p className="text-xs text-muted-foreground">
                                Across {consumption.length} envelopes
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Actual</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">${totalActual.toLocaleString()}</div>
                            <p className="text-xs text-muted-foreground">
                                {overallConsumption.toFixed(1)}% consumed
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Remaining</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-green-600">
                                ${totalRemaining.toLocaleString()}
                            </div>
                            <p className="text-xs text-muted-foreground">
                                Available budget
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Alerts</CardTitle>
                            <AlertTriangle className="h-4 w-4 text-orange-600" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-orange-600">
                                {criticalCount + warningCount}
                            </div>
                            <p className="text-xs text-muted-foreground">
                                {criticalCount} critical, {warningCount} warning
                            </p>
                        </CardContent>
                    </Card>
                </div>

                {/* Filters */}
                <Card>
                    <CardHeader>
                        <CardTitle>Filters</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex gap-4">
                            <div className="w-48">
                                <Select value={fiscalYearFilter} onValueChange={setFiscalYearFilter}>
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="2024">FY 2024</SelectItem>
                                        <SelectItem value="2023">FY 2023</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Consumption Table */}
                <Card>
                    <CardHeader>
                        <CardTitle>Budget Consumption Details</CardTitle>
                        <CardDescription>
                            Detailed view of budget utilization by envelope
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <DataTable
                            data={consumption}
                            columns={columns}
                            searchPlaceholder="Search envelopes..."
                        />
                    </CardContent>
                </Card>
            </div>
        </MainLayout>
    )
}
