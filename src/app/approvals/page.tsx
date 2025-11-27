"use client"

import { useState } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DataTable, Column } from "@/components/ui/data-table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { mockApprovalQueue } from "@/lib/mock-approvals"
import { useRouter } from "next/navigation"
import { Clock, AlertCircle, CheckCircle2, XCircle } from "lucide-react"
import { Progress } from "@/components/ui/progress"

export default function ApprovalQueuePage() {
    const router = useRouter()
    const [approvals, setApprovals] = useState(mockApprovalQueue)
    const [statusFilter, setStatusFilter] = useState("all")
    const [priorityFilter, setPriorityFilter] = useState("all")

    const getSLAStatus = (dueDate?: string) => {
        if (!dueDate) return null
        const now = new Date()
        const due = new Date(dueDate)
        const daysLeft = Math.ceil((due.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))

        if (daysLeft < 0) return { status: "overdue", color: "text-red-600", icon: XCircle }
        if (daysLeft <= 2) return { status: "urgent", color: "text-orange-600", icon: AlertCircle }
        return { status: "on-track", color: "text-green-600", icon: CheckCircle2 }
    }

    const columns: Column<typeof approvals[0]>[] = [
        {
            key: "requestNumber",
            label: "Request #",
        },
        {
            key: "title",
            label: "Title",
            render: (value, row) => (
                <div>
                    <div className="font-medium">{value}</div>
                    <div className="text-xs text-muted-foreground">{row.requestor}</div>
                </div>
            ),
        },
        {
            key: "amount",
            label: "Amount",
            render: (value, row) => `${row.currency} ${value.toLocaleString()}`,
        },
        {
            key: "currentLevel",
            label: "Approval Level",
            render: (value, row) => (
                <div className="space-y-1">
                    <div className="text-sm">
                        Level {value} of {row.totalLevels}
                    </div>
                    <Progress value={(value / row.totalLevels) * 100} className="h-1" />
                </div>
            ),
        },
        {
            key: "priority",
            label: "Priority",
            render: (value) => (
                <Badge
                    variant={
                        value === "URGENT"
                            ? "destructive"
                            : value === "HIGH"
                                ? "warning"
                                : "secondary"
                    }
                >
                    {value}
                </Badge>
            ),
        },
        {
            key: "status",
            label: "Status",
            render: (value) => (
                <Badge
                    variant={
                        value === "APPROVED"
                            ? "success"
                            : value === "PENDING"
                                ? "warning"
                                : value === "REJECTED"
                                    ? "destructive"
                                    : "secondary"
                    }
                >
                    {value}
                </Badge>
            ),
        },
        {
            key: "dueDate",
            label: "SLA",
            render: (value) => {
                const sla = getSLAStatus(value)
                if (!sla) return "-"
                const Icon = sla.icon
                return (
                    <div className={`flex items-center gap-1 ${sla.color}`}>
                        <Icon className="h-4 w-4" />
                        <span className="text-xs capitalize">{sla.status}</span>
                    </div>
                )
            },
        },
    ]

    const filteredApprovals = approvals.filter((approval) => {
        if (statusFilter !== "all" && approval.status !== statusFilter) return false
        if (priorityFilter !== "all" && approval.priority !== priorityFilter) return false
        return true
    })

    const handleView = (item: typeof approvals[0]) => {
        router.push(`/approvals/${item.id}`)
    }

    const pendingCount = approvals.filter(a => a.status === "PENDING").length
    const approvedCount = approvals.filter(a => a.status === "APPROVED").length
    const urgentCount = approvals.filter(a => a.priority === "URGENT" && a.status === "PENDING").length

    return (
        <MainLayout>
            <div className="space-y-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Approval Queue</h1>
                    <p className="text-muted-foreground">
                        Review and approve pending budget requests
                    </p>
                </div>

                {/* Summary Cards */}
                <div className="grid gap-4 md:grid-cols-3">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Pending Approvals</CardTitle>
                            <Clock className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{pendingCount}</div>
                            <p className="text-xs text-muted-foreground">
                                Awaiting your review
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Urgent Items</CardTitle>
                            <AlertCircle className="h-4 w-4 text-orange-600" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-orange-600">{urgentCount}</div>
                            <p className="text-xs text-muted-foreground">
                                Require immediate attention
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Approved Today</CardTitle>
                            <CheckCircle2 className="h-4 w-4 text-green-600" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-green-600">{approvedCount}</div>
                            <p className="text-xs text-muted-foreground">
                                Completed approvals
                            </p>
                        </CardContent>
                    </Card>
                </div>

                {/* Filters */}
                <Card>
                    <CardHeader>
                        <CardTitle>Filters</CardTitle>
                        <CardDescription>Filter approvals by status and priority</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex gap-4">
                            <div className="w-48">
                                <Select value={statusFilter} onValueChange={setStatusFilter}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="All Statuses" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">All Statuses</SelectItem>
                                        <SelectItem value="PENDING">Pending</SelectItem>
                                        <SelectItem value="APPROVED">Approved</SelectItem>
                                        <SelectItem value="REJECTED">Rejected</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="w-48">
                                <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="All Priorities" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">All Priorities</SelectItem>
                                        <SelectItem value="URGENT">Urgent</SelectItem>
                                        <SelectItem value="HIGH">High</SelectItem>
                                        <SelectItem value="MEDIUM">Medium</SelectItem>
                                        <SelectItem value="LOW">Low</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Approval Queue Table */}
                <Card>
                    <CardHeader>
                        <CardTitle>Approval Queue</CardTitle>
                        <CardDescription>
                            {filteredApprovals.length} items in queue
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <DataTable
                            data={filteredApprovals}
                            columns={columns}
                            onView={handleView}
                            searchPlaceholder="Search approvals..."
                        />
                    </CardContent>
                </Card>
            </div>
        </MainLayout>
    )
}
