"use client"

import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { mockAnalyticsData, mockKPIMetrics } from "@/lib/mock-analytics"
import { TrendingUp, TrendingDown, DollarSign, Target, AlertCircle, CheckCircle } from "lucide-react"

export default function ExecutiveDashboardPage() {
    const data = mockAnalyticsData

    return (
        <MainLayout>
            <div className="space-y-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Executive Dashboard</h1>
                    <p className="text-muted-foreground">
                        High-level overview of budget performance and key metrics
                    </p>
                </div>

                {/* KPI Cards */}
                <div className="grid gap-4 md:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Budget</CardTitle>
                            <DollarSign className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">${data.totalBudget.toLocaleString()}</div>
                            <p className="text-xs text-muted-foreground">
                                Fiscal Year 2024
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Actual Spend</CardTitle>
                            <TrendingUp className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">${data.totalActual.toLocaleString()}</div>
                            <p className="text-xs text-muted-foreground">
                                {data.consumptionRate}% of budget
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Committed</CardTitle>
                            <Target className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">${data.totalCommitted.toLocaleString()}</div>
                            <p className="text-xs text-muted-foreground">
                                {((data.totalCommitted / data.totalBudget) * 100).toFixed(1)}% committed
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Remaining</CardTitle>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-green-600">${data.totalRemaining.toLocaleString()}</div>
                            <p className="text-xs text-muted-foreground">
                                Available budget
                            </p>
                        </CardContent>
                    </Card>
                </div>

                {/* Performance Metrics */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    {mockKPIMetrics.map((metric) => (
                        <Card key={metric.id}>
                            <CardHeader className="pb-2">
                                <CardTitle className="text-sm font-medium">{metric.name}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="flex items-baseline gap-2">
                                    <div className="text-2xl font-bold">{metric.value}</div>
                                    <div className="text-sm text-muted-foreground">{metric.unit}</div>
                                </div>
                                <div className="flex items-center gap-2 mt-2">
                                    {metric.trend === "up" ? (
                                        <TrendingUp className="h-3 w-3 text-green-600" />
                                    ) : (
                                        <TrendingDown className="h-3 w-3 text-red-600" />
                                    )}
                                    <span className={`text-xs ${metric.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                                        {Math.abs(metric.change)}{metric.unit === "%" ? "%" : ""} vs last period
                                    </span>
                                </div>
                                <div className="mt-2">
                                    <div className="flex items-center justify-between text-xs mb-1">
                                        <span className="text-muted-foreground">Target: {metric.target}{metric.unit}</span>
                                        <Badge variant={
                                            metric.status === "exceeding" ? "success" :
                                                metric.status === "on-track" ? "secondary" :
                                                    "warning"
                                        } className="text-xs">
                                            {metric.status.replace("-", " ")}
                                        </Badge>
                                    </div>
                                    <Progress value={(metric.value / metric.target) * 100} className="h-1" />
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Budget by Department */}
                <Card>
                    <CardHeader>
                        <CardTitle>Budget by Department</CardTitle>
                        <CardDescription>
                            Budget allocation and consumption across departments
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {data.budgetByDepartment.map((dept) => {
                                const percentage = (dept.actual / dept.value) * 100
                                return (
                                    <div key={dept.name}>
                                        <div className="flex items-center justify-between mb-2">
                                            <div>
                                                <p className="font-medium">{dept.name}</p>
                                                <p className="text-sm text-muted-foreground">
                                                    ${dept.actual.toLocaleString()} / ${dept.value.toLocaleString()}
                                                </p>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-medium">{percentage.toFixed(1)}%</p>
                                                <p className="text-xs text-muted-foreground">
                                                    ${(dept.value - dept.actual).toLocaleString()} remaining
                                                </p>
                                            </div>
                                        </div>
                                        <Progress
                                            value={percentage}
                                            className={`h-2 ${percentage >= 90 ? "[&>div]:bg-red-600" :
                                                    percentage >= 75 ? "[&>div]:bg-yellow-600" :
                                                        "[&>div]:bg-green-600"
                                                }`}
                                        />
                                    </div>
                                )
                            })}
                        </div>
                    </CardContent>
                </Card>

                {/* Top Variances */}
                <Card>
                    <CardHeader>
                        <CardTitle>Top 5 Budget Variances</CardTitle>
                        <CardDescription>
                            Largest deviations from planned budget
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3">
                            {data.topVariances.map((item, index) => {
                                const variancePercent = (item.variance / item.planned) * 100
                                return (
                                    <div key={index} className="flex items-center justify-between rounded-lg border p-3">
                                        <div className="flex-1">
                                            <p className="font-medium">{item.name}</p>
                                            <p className="text-sm text-muted-foreground">
                                                Planned: ${item.planned.toLocaleString()} | Actual: ${item.actual.toLocaleString()}
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <div className={`flex items-center gap-1 font-bold ${item.variance < 0 ? "text-green-600" : "text-red-600"
                                                }`}>
                                                {item.variance < 0 ? (
                                                    <TrendingDown className="h-4 w-4" />
                                                ) : (
                                                    <TrendingUp className="h-4 w-4" />
                                                )}
                                                <span>${Math.abs(item.variance).toLocaleString()}</span>
                                            </div>
                                            <p className="text-xs text-muted-foreground">
                                                {variancePercent.toFixed(1)}%
                                            </p>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </CardContent>
                </Card>

                {/* Budget by Type */}
                <div className="grid gap-4 md:grid-cols-3">
                    {data.budgetByType.map((type) => (
                        <Card key={type.type}>
                            <CardHeader>
                                <CardTitle className="text-lg">{type.type}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="text-3xl font-bold">${type.value.toLocaleString()}</div>
                                <div className="flex items-center gap-2 mt-2">
                                    <Progress value={type.percentage} className="flex-1" />
                                    <span className="text-sm font-medium">{type.percentage}%</span>
                                </div>
                                <p className="text-xs text-muted-foreground mt-2">
                                    of total budget
                                </p>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Year-over-Year Trend */}
                <Card>
                    <CardHeader>
                        <CardTitle>Year-over-Year Budget Trend</CardTitle>
                        <CardDescription>
                            Budget allocation trends over the past 3 years
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-end justify-around h-64">
                            {data.yearOverYear.map((year, index) => {
                                const maxValue = Math.max(...data.yearOverYear.map(y => y.value))
                                const height = (year.value / maxValue) * 100
                                return (
                                    <div key={year.year} className="flex flex-col items-center gap-2">
                                        <div className="text-sm font-medium">${(year.value / 1000).toFixed(0)}K</div>
                                        <div
                                            className="w-24 bg-primary rounded-t transition-all"
                                            style={{ height: `${height}%` }}
                                        />
                                        <div className="text-sm font-medium">{year.year}</div>
                                    </div>
                                )
                            })}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </MainLayout>
    )
}
