"use client"

import { useState } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { mockAnalyticsData } from "@/lib/mock-analytics"
import { Download, Filter } from "lucide-react"

export default function AnalyticalDashboardPage() {
    const [fiscalYear, setFiscalYear] = useState("2024")
    const [department, setDepartment] = useState("all")
    const [budgetType, setBudgetType] = useState("all")

    const data = mockAnalyticsData

    return (
        <MainLayout>
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Analytical Dashboard</h1>
                        <p className="text-muted-foreground">
                            Deep dive into budget analytics and insights
                        </p>
                    </div>
                    <Button>
                        <Download className="mr-2 h-4 w-4" />
                        Export Report
                    </Button>
                </div>

                {/* Filters */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <Filter className="h-5 w-5" />
                            <CardTitle>Filters</CardTitle>
                        </div>
                        <CardDescription>
                            Customize your analytics view
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex gap-4">
                            <div className="w-48">
                                <Select value={fiscalYear} onValueChange={setFiscalYear}>
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="2024">FY 2024</SelectItem>
                                        <SelectItem value="2023">FY 2023</SelectItem>
                                        <SelectItem value="2022">FY 2022</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="w-48">
                                <Select value={department} onValueChange={setDepartment}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="All Departments" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">All Departments</SelectItem>
                                        {data.budgetByDepartment.map((dept) => (
                                            <SelectItem key={dept.name} value={dept.name.toLowerCase()}>
                                                {dept.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="w-48">
                                <Select value={budgetType} onValueChange={setBudgetType}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="All Budget Types" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">All Budget Types</SelectItem>
                                        <SelectItem value="opex">OPEX</SelectItem>
                                        <SelectItem value="capex">CAPEX</SelectItem>
                                        <SelectItem value="project">PROJECT</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Tabs defaultValue="overview" className="space-y-4">
                    <TabsList>
                        <TabsTrigger value="overview">Overview</TabsTrigger>
                        <TabsTrigger value="trends">Trends</TabsTrigger>
                        <TabsTrigger value="variance">Variance Analysis</TabsTrigger>
                        <TabsTrigger value="predictive">Predictive</TabsTrigger>
                    </TabsList>

                    <TabsContent value="overview" className="space-y-4">
                        <div className="grid gap-4 md:grid-cols-3">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Total Budget</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-3xl font-bold">${data.totalBudget.toLocaleString()}</div>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <CardTitle>Actual Spend</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-3xl font-bold">${data.totalActual.toLocaleString()}</div>
                                    <p className="text-sm text-muted-foreground mt-1">
                                        {data.consumptionRate}% consumed
                                    </p>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <CardTitle>Variance</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-3xl font-bold text-green-600">
                                        ${(data.totalBudget - data.totalActual).toLocaleString()}
                                    </div>
                                    <p className="text-sm text-muted-foreground mt-1">
                                        Under budget
                                    </p>
                                </CardContent>
                            </Card>
                        </div>

                        <Card>
                            <CardHeader>
                                <CardTitle>Budget Distribution Heatmap</CardTitle>
                                <CardDescription>
                                    Visual representation of budget allocation
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-6 gap-2">
                                    {data.budgetByDepartment.map((dept, index) => {
                                        const intensity = (dept.actual / dept.value) * 100
                                        return (
                                            <div
                                                key={dept.name}
                                                className={`aspect-square rounded flex items-center justify-center text-xs font-medium ${intensity >= 90 ? "bg-red-600 text-white" :
                                                        intensity >= 75 ? "bg-yellow-600 text-white" :
                                                            intensity >= 50 ? "bg-blue-600 text-white" :
                                                                "bg-green-600 text-white"
                                                    }`}
                                            >
                                                {dept.name.substring(0, 3)}
                                            </div>
                                        )
                                    })}
                                </div>
                                <div className="flex items-center justify-center gap-4 mt-4 text-xs">
                                    <div className="flex items-center gap-1">
                                        <div className="w-4 h-4 bg-green-600 rounded" />
                                        <span>&lt;50%</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <div className="w-4 h-4 bg-blue-600 rounded" />
                                        <span>50-75%</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <div className="w-4 h-4 bg-yellow-600 rounded" />
                                        <span>75-90%</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <div className="w-4 h-4 bg-red-600 rounded" />
                                        <span>&gt;90%</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="trends" className="space-y-4">
                        <Card>
                            <CardHeader>
                                <CardTitle>Spending Trends</CardTitle>
                                <CardDescription>
                                    Monthly budget execution trends
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="text-center py-12 text-muted-foreground">
                                    <p>Interactive trend charts will be displayed here</p>
                                    <p className="text-sm mt-2">Using Recharts library for visualization</p>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="variance" className="space-y-4">
                        <Card>
                            <CardHeader>
                                <CardTitle>Variance Decomposition</CardTitle>
                                <CardDescription>
                                    Detailed variance analysis by category
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {data.topVariances.map((item, index) => {
                                        const variancePercent = (item.variance / item.planned) * 100
                                        return (
                                            <div key={index} className="rounded-lg border p-4">
                                                <div className="flex items-center justify-between mb-2">
                                                    <p className="font-medium">{item.name}</p>
                                                    <span className={`font-bold ${item.variance < 0 ? "text-green-600" : "text-red-600"
                                                        }`}>
                                                        {variancePercent.toFixed(1)}%
                                                    </span>
                                                </div>
                                                <div className="grid grid-cols-3 gap-4 text-sm">
                                                    <div>
                                                        <p className="text-muted-foreground">Planned</p>
                                                        <p className="font-medium">${item.planned.toLocaleString()}</p>
                                                    </div>
                                                    <div>
                                                        <p className="text-muted-foreground">Actual</p>
                                                        <p className="font-medium">${item.actual.toLocaleString()}</p>
                                                    </div>
                                                    <div>
                                                        <p className="text-muted-foreground">Variance</p>
                                                        <p className={`font-medium ${item.variance < 0 ? "text-green-600" : "text-red-600"
                                                            }`}>
                                                            ${Math.abs(item.variance).toLocaleString()}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="predictive" className="space-y-4">
                        <Card>
                            <CardHeader>
                                <CardTitle>Predictive Analytics</CardTitle>
                                <CardDescription>
                                    AI-powered budget forecasting and insights
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    <div className="grid gap-4 md:grid-cols-3">
                                        <div className="rounded-lg border p-4">
                                            <p className="text-sm text-muted-foreground">Forecasted Spend</p>
                                            <p className="text-2xl font-bold">${data.predictiveAnalytics.forecastedSpend.toLocaleString()}</p>
                                        </div>
                                        <div className="rounded-lg border p-4">
                                            <p className="text-sm text-muted-foreground">Confidence Level</p>
                                            <p className="text-2xl font-bold">{data.predictiveAnalytics.confidence}%</p>
                                        </div>
                                        <div className="rounded-lg border p-4">
                                            <p className="text-sm text-muted-foreground">Risk Score</p>
                                            <p className="text-2xl font-bold text-yellow-600">{data.predictiveAnalytics.riskScore}</p>
                                        </div>
                                    </div>

                                    <Card>
                                        <CardHeader>
                                            <CardTitle className="text-lg">AI Recommendations</CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                            <ul className="space-y-2">
                                                {data.predictiveAnalytics.recommendations.map((rec, index) => (
                                                    <li key={index} className="flex items-start gap-2">
                                                        <div className="h-2 w-2 rounded-full bg-primary mt-2" />
                                                        <p className="text-sm">{rec}</p>
                                                    </li>
                                                ))}
                                            </ul>
                                        </CardContent>
                                    </Card>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </div>
        </MainLayout>
    )
}
