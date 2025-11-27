"use client"

import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
    TrendingUp,
    TrendingDown,
    DollarSign,
    FileText,
    CheckCircle,
    AlertTriangle,
    Clock
} from "lucide-react"
import { mockBudgetRequests, mockBudgetAlerts } from "@/lib/mock-data"

export default function DashboardPage() {
    // Calculate KPIs from mock data
    const totalBudgets = mockBudgetRequests.length
    const approvedBudgets = mockBudgetRequests.filter(b => b.status === 'APPROVED').length
    const pendingBudgets = mockBudgetRequests.filter(b => b.status === 'IN_APPROVAL').length
    const totalAmount = mockBudgetRequests.reduce((sum, b) => sum + b.totalAmount, 0)
    const approvedAmount = mockBudgetRequests
        .filter(b => b.status === 'APPROVED')
        .reduce((sum, b) => sum + b.totalAmount, 0)

    const kpis = [
        {
            title: "Total Budget Requests",
            value: totalBudgets,
            change: "+12%",
            trend: "up" as const,
            icon: FileText,
            color: "text-blue-600",
            bgColor: "bg-blue-100 dark:bg-blue-900/20",
        },
        {
            title: "Approved Budgets",
            value: approvedBudgets,
            change: "+8%",
            trend: "up" as const,
            icon: CheckCircle,
            color: "text-green-600",
            bgColor: "bg-green-100 dark:bg-green-900/20",
        },
        {
            title: "Pending Approvals",
            value: pendingBudgets,
            change: "-5%",
            trend: "down" as const,
            icon: Clock,
            color: "text-yellow-600",
            bgColor: "bg-yellow-100 dark:bg-yellow-900/20",
        },
        {
            title: "Total Amount",
            value: `$${(totalAmount / 1000).toFixed(0)}K`,
            change: "+15%",
            trend: "up" as const,
            icon: DollarSign,
            color: "text-purple-600",
            bgColor: "bg-purple-100 dark:bg-purple-900/20",
        },
    ]

    return (
        <MainLayout>
            <div className="space-y-6">
                {/* Header */}
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                    <p className="text-muted-foreground">
                        Welcome back! Here's an overview of your budget management.
                    </p>
                </div>

                {/* KPI Cards */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    {kpis.map((kpi) => (
                        <Card key={kpi.title}>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">
                                    {kpi.title}
                                </CardTitle>
                                <div className={`rounded-full p-2 ${kpi.bgColor}`}>
                                    <kpi.icon className={`h-4 w-4 ${kpi.color}`} />
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{kpi.value}</div>
                                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                    {kpi.trend === "up" ? (
                                        <TrendingUp className="h-3 w-3 text-green-600" />
                                    ) : (
                                        <TrendingDown className="h-3 w-3 text-red-600" />
                                    )}
                                    <span className={kpi.trend === "up" ? "text-green-600" : "text-red-600"}>
                                        {kpi.change}
                                    </span>
                                    <span>from last month</span>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                    {/* Recent Budget Requests */}
                    <Card className="col-span-4">
                        <CardHeader>
                            <CardTitle>Recent Budget Requests</CardTitle>
                            <CardDescription>
                                Latest budget requests submitted for approval
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {mockBudgetRequests.slice(0, 5).map((request) => (
                                    <div
                                        key={request.id}
                                        className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0"
                                    >
                                        <div className="space-y-1">
                                            <p className="text-sm font-medium leading-none">
                                                {request.title}
                                            </p>
                                            <p className="text-sm text-muted-foreground">
                                                {request.requestNumber}
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <div className="text-right">
                                                <p className="text-sm font-medium">
                                                    ${request.totalAmount.toLocaleString()}
                                                </p>
                                                <Badge
                                                    variant={
                                                        request.status === "APPROVED"
                                                            ? "success"
                                                            : request.status === "IN_APPROVAL"
                                                                ? "warning"
                                                                : "secondary"
                                                    }
                                                    className="mt-1"
                                                >
                                                    {request.status.replace("_", " ")}
                                                </Badge>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Budget Alerts */}
                    <Card className="col-span-3">
                        <CardHeader>
                            <CardTitle>Budget Alerts</CardTitle>
                            <CardDescription>
                                Important notifications and warnings
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {mockBudgetAlerts.map((alert) => (
                                    <div
                                        key={alert.id}
                                        className="flex gap-3 rounded-lg border p-3"
                                    >
                                        <AlertTriangle
                                            className={`h-5 w-5 shrink-0 ${alert.level === "CRITICAL"
                                                    ? "text-red-600"
                                                    : "text-yellow-600"
                                                }`}
                                        />
                                        <div className="space-y-1">
                                            <p className="text-sm font-medium">{alert.message}</p>
                                            <p className="text-xs text-muted-foreground">
                                                {alert.alertType.replace("_", " ")}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Budget Consumption Overview */}
                <Card>
                    <CardHeader>
                        <CardTitle>Budget Consumption Overview</CardTitle>
                        <CardDescription>
                            Current budget utilization across departments
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {[
                                { dept: "Finance Department", consumed: 75, allocated: 100000 },
                                { dept: "IT Department", consumed: 45, allocated: 150000 },
                                { dept: "Marketing", consumed: 90, allocated: 50000 },
                                { dept: "Operations", consumed: 60, allocated: 80000 },
                            ].map((item) => (
                                <div key={item.dept} className="space-y-2">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="font-medium">{item.dept}</span>
                                        <span className="text-muted-foreground">
                                            {item.consumed}% • ${item.allocated.toLocaleString()}
                                        </span>
                                    </div>
                                    <Progress value={item.consumed} className="h-2" />
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </MainLayout>
    )
}
