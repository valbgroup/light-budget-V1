"use client"

import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { mockAnalyticsData } from "@/lib/mock-analytics"
import { mockApprovalQueue } from "@/lib/mock-approvals"
import { mockMonitoringAlerts } from "@/lib/mock-monitoring"
import { Clock, AlertTriangle, CheckCircle, TrendingUp } from "lucide-react"

export default function ManagerDashboardPage() {
    const data = mockAnalyticsData
    const pendingApprovals = mockApprovalQueue.filter(a => a.status === "PENDING")
    const alerts = mockMonitoringAlerts.filter(a => !a.isRead)

    return (
        <MainLayout>
            <div className="space-y-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Manager Dashboard</h1>
                    <p className="text-muted-foreground">
                        Your budget execution overview and action items
                    </p>
                </div>

                {/* Quick Stats */}
                <div className="grid gap-4 md:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">My Envelopes</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{data.envelopeProgress.length}</div>
                            <p className="text-xs text-muted-foreground">Active envelopes</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Pending Approvals</CardTitle>
                            <Clock className="h-4 w-4 text-orange-600" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-orange-600">{pendingApprovals.length}</div>
                            <p className="text-xs text-muted-foreground">Require action</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Active Alerts</CardTitle>
                            <AlertTriangle className="h-4 w-4 text-red-600" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-red-600">{alerts.length}</div>
                            <p className="text-xs text-muted-foreground">Need attention</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Avg. Consumption</CardTitle>
                            <TrendingUp className="h-4 w-4 text-green-600" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {(data.envelopeProgress.reduce((sum, e) => sum + e.progress, 0) / data.envelopeProgress.length).toFixed(1)}%
                            </div>
                            <p className="text-xs text-muted-foreground">Across all envelopes</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Envelope Progress */}
                <Card>
                    <CardHeader>
                        <CardTitle>My Budget Envelopes</CardTitle>
                        <CardDescription>
                            Budget execution progress for your managed envelopes
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {data.envelopeProgress.map((envelope) => (
                                <div key={envelope.envelope}>
                                    <div className="flex items-center justify-between mb-2">
                                        <div>
                                            <p className="font-medium">{envelope.envelope}</p>
                                            <p className="text-sm text-muted-foreground">
                                                ${envelope.actual.toLocaleString()} / ${envelope.planned.toLocaleString()}
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Badge variant={
                                                envelope.progress >= 90 ? "destructive" :
                                                    envelope.progress >= 75 ? "warning" :
                                                        "success"
                                            }>
                                                {envelope.progress}%
                                            </Badge>
                                            <Button variant="outline" size="sm">View Details</Button>
                                        </div>
                                    </div>
                                    <Progress
                                        value={envelope.progress}
                                        className={`h-2 ${envelope.progress >= 90 ? "[&>div]:bg-red-600" :
                                                envelope.progress >= 75 ? "[&>div]:bg-yellow-600" :
                                                    "[&>div]:bg-green-600"
                                            }`}
                                    />
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                <div className="grid gap-4 md:grid-cols-2">
                    {/* Pending Approvals */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Pending Approvals</CardTitle>
                            <CardDescription>
                                Budget requests awaiting your approval
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                {pendingApprovals.slice(0, 3).map((approval) => (
                                    <div key={approval.id} className="rounded-lg border p-3">
                                        <div className="flex items-start justify-between">
                                            <div>
                                                <p className="font-medium">{approval.title}</p>
                                                <p className="text-sm text-muted-foreground">{approval.requestor}</p>
                                            </div>
                                            <Badge variant="warning">{approval.priority}</Badge>
                                        </div>
                                        <div className="flex items-center justify-between mt-2">
                                            <p className="text-sm font-medium">${approval.amount.toLocaleString()}</p>
                                            <Button size="sm">Review</Button>
                                        </div>
                                    </div>
                                ))}
                                {pendingApprovals.length === 0 && (
                                    <div className="text-center py-8 text-muted-foreground">
                                        <CheckCircle className="h-8 w-8 mx-auto mb-2" />
                                        <p>No pending approvals</p>
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Active Alerts */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Active Alerts</CardTitle>
                            <CardDescription>
                                Budget alerts requiring attention
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                {alerts.slice(0, 3).map((alert) => (
                                    <div key={alert.id} className="rounded-lg border-l-4 border-l-red-600 bg-red-50 dark:bg-red-950/20 p-3">
                                        <div className="flex items-start justify-between">
                                            <div>
                                                <p className="font-medium text-sm">{alert.type.replace(/_/g, " ")}</p>
                                                <p className="text-xs text-muted-foreground mt-1">{alert.envelope}</p>
                                            </div>
                                            <Badge variant="destructive">{alert.severity}</Badge>
                                        </div>
                                        <p className="text-sm mt-2">{alert.message}</p>
                                    </div>
                                ))}
                                {alerts.length === 0 && (
                                    <div className="text-center py-8 text-muted-foreground">
                                        <CheckCircle className="h-8 w-8 mx-auto mb-2 text-green-600" />
                                        <p>No active alerts</p>
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Monthly Trend */}
                <Card>
                    <CardHeader>
                        <CardTitle>Monthly Budget Execution Trend</CardTitle>
                        <CardDescription>
                            Planned vs actual spending over time
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-end justify-around h-64">
                            {data.monthlyTrend.map((month) => {
                                const maxValue = Math.max(...data.monthlyTrend.map(m => Math.max(m.planned, m.actual)))
                                const plannedHeight = (month.planned / maxValue) * 100
                                const actualHeight = (month.actual / maxValue) * 100
                                return (
                                    <div key={month.month} className="flex flex-col items-center gap-2">
                                        <div className="flex gap-1 items-end h-48">
                                            <div className="flex flex-col items-center gap-1">
                                                <div className="text-xs">${(month.planned / 1000).toFixed(0)}K</div>
                                                <div
                                                    className="w-8 bg-blue-400 rounded-t"
                                                    style={{ height: `${plannedHeight}%` }}
                                                />
                                            </div>
                                            <div className="flex flex-col items-center gap-1">
                                                <div className="text-xs">${(month.actual / 1000).toFixed(0)}K</div>
                                                <div
                                                    className="w-8 bg-green-600 rounded-t"
                                                    style={{ height: `${actualHeight}%` }}
                                                />
                                            </div>
                                        </div>
                                        <div className="text-sm font-medium">{month.month}</div>
                                    </div>
                                )
                            })}
                        </div>
                        <div className="flex items-center justify-center gap-6 mt-4">
                            <div className="flex items-center gap-2">
                                <div className="w-4 h-4 bg-blue-400 rounded" />
                                <span className="text-sm">Planned</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-4 h-4 bg-green-600 rounded" />
                                <span className="text-sm">Actual</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </MainLayout>
    )
}
