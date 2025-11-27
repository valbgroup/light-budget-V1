"use client"

import { useState } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { mockMonitoringAlerts } from "@/lib/mock-monitoring"
import { AlertTriangle, Info, XCircle, Check } from "lucide-react"

export default function AlertsCenterPage() {
    const [alerts, setAlerts] = useState(mockMonitoringAlerts)
    const [severityFilter, setSeverityFilter] = useState("all")

    const getAlertIcon = (severity: string) => {
        switch (severity) {
            case "CRITICAL":
                return XCircle
            case "WARNING":
                return AlertTriangle
            case "INFO":
                return Info
            default:
                return Info
        }
    }

    const getAlertColor = (severity: string) => {
        switch (severity) {
            case "CRITICAL":
                return "border-red-600 bg-red-50 dark:bg-red-950/20"
            case "WARNING":
                return "border-yellow-600 bg-yellow-50 dark:bg-yellow-950/20"
            case "INFO":
                return "border-blue-600 bg-blue-50 dark:bg-blue-950/20"
            default:
                return "border-gray-300"
        }
    }

    const filteredAlerts = alerts.filter(alert =>
        severityFilter === "all" || alert.severity === severityFilter
    )

    const markAsRead = (id: string) => {
        setAlerts(alerts.map(alert =>
            alert.id === id ? { ...alert, isRead: true } : alert
        ))
    }

    const criticalCount = alerts.filter(a => a.severity === "CRITICAL" && !a.isRead).length
    const warningCount = alerts.filter(a => a.severity === "WARNING" && !a.isRead).length
    const infoCount = alerts.filter(a => a.severity === "INFO" && !a.isRead).length

    return (
        <MainLayout>
            <div className="space-y-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Alerts Center</h1>
                    <p className="text-muted-foreground">
                        Monitor budget alerts and notifications
                    </p>
                </div>

                {/* Summary */}
                <div className="grid gap-4 md:grid-cols-3">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Critical Alerts</CardTitle>
                            <XCircle className="h-4 w-4 text-red-600" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-red-600">{criticalCount}</div>
                            <p className="text-xs text-muted-foreground">Require immediate action</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Warnings</CardTitle>
                            <AlertTriangle className="h-4 w-4 text-yellow-600" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-yellow-600">{warningCount}</div>
                            <p className="text-xs text-muted-foreground">Monitor closely</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Info</CardTitle>
                            <Info className="h-4 w-4 text-blue-600" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-blue-600">{infoCount}</div>
                            <p className="text-xs text-muted-foreground">For your information</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Filter */}
                <Card>
                    <CardHeader>
                        <CardTitle>Filter Alerts</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Select value={severityFilter} onValueChange={setSeverityFilter}>
                            <SelectTrigger className="w-48">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Severities</SelectItem>
                                <SelectItem value="CRITICAL">Critical</SelectItem>
                                <SelectItem value="WARNING">Warning</SelectItem>
                                <SelectItem value="INFO">Info</SelectItem>
                            </SelectContent>
                        </Select>
                    </CardContent>
                </Card>

                {/* Alerts List */}
                <div className="space-y-4">
                    {filteredAlerts.map((alert) => {
                        const Icon = getAlertIcon(alert.severity)
                        return (
                            <Card key={alert.id} className={`border-l-4 ${getAlertColor(alert.severity)}`}>
                                <CardHeader>
                                    <div className="flex items-start justify-between">
                                        <div className="flex items-start gap-3">
                                            <Icon className={`h-5 w-5 mt-0.5 ${alert.severity === "CRITICAL" ? "text-red-600" :
                                                    alert.severity === "WARNING" ? "text-yellow-600" :
                                                        "text-blue-600"
                                                }`} />
                                            <div>
                                                <CardTitle className="text-lg">{alert.type.replace(/_/g, " ")}</CardTitle>
                                                <CardDescription className="mt-1">
                                                    {alert.envelope}
                                                </CardDescription>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Badge variant={
                                                alert.severity === "CRITICAL" ? "destructive" :
                                                    alert.severity === "WARNING" ? "warning" :
                                                        "secondary"
                                            }>
                                                {alert.severity}
                                            </Badge>
                                            {!alert.isRead && (
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => markAsRead(alert.id)}
                                                >
                                                    <Check className="h-4 w-4 mr-1" />
                                                    Mark Read
                                                </Button>
                                            )}
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm">{alert.message}</p>
                                    {alert.threshold && (
                                        <div className="mt-3 flex items-center gap-4 text-sm text-muted-foreground">
                                            <span>Threshold: {alert.threshold}%</span>
                                            <span>Current: {alert.currentValue}%</span>
                                        </div>
                                    )}
                                    <p className="text-xs text-muted-foreground mt-2">
                                        {new Date(alert.createdAt).toLocaleString()}
                                    </p>
                                </CardContent>
                            </Card>
                        )
                    })}
                </div>
            </div>
        </MainLayout>
    )
}
