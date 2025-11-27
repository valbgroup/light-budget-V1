"use client"

import { useState } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { DataTable, Column } from "@/components/ui/data-table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BudgetRequest } from "@/types"
import { mockBudgetRequests } from "@/lib/mock-data"
import { useRouter } from "next/navigation"
import { Plus, Eye, Edit, Trash2 } from "lucide-react"

export default function BudgetRequestsPage() {
    const router = useRouter()
    const [budgetRequests, setBudgetRequests] = useState<BudgetRequest[]>(mockBudgetRequests)

    const columns: Column<BudgetRequest>[] = [
        {
            key: "requestNumber",
            label: "Request #",
        },
        {
            key: "title",
            label: "Title",
        },
        {
            key: "fiscalYear",
            label: "Fiscal Year",
        },
        {
            key: "totalAmount",
            label: "Amount",
            render: (value) => `$${value.toLocaleString()}`,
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
                            : value === "IN_APPROVAL"
                                ? "warning"
                                : value === "REJECTED"
                                    ? "destructive"
                                    : "secondary"
                    }
                >
                    {value.replace("_", " ")}
                </Badge>
            ),
        },
        {
            key: "submittedAt",
            label: "Submitted",
            render: (value) => value ? new Date(value).toLocaleDateString() : "-",
        },
    ]

    const handleAdd = () => {
        router.push("/budget-requests/new")
    }

    const handleEdit = (item: BudgetRequest) => {
        router.push(`/budget-requests/${item.id}/edit`)
    }

    const handleView = (item: BudgetRequest) => {
        router.push(`/budget-requests/${item.id}`)
    }

    const handleDelete = (item: BudgetRequest) => {
        if (confirm(`Are you sure you want to delete "${item.title}"?`)) {
            setBudgetRequests(budgetRequests.filter((br) => br.id !== item.id))
        }
    }

    return (
        <MainLayout>
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Budget Requests</h1>
                        <p className="text-muted-foreground">
                            Create and manage budget requests for approval
                        </p>
                    </div>
                    <Button onClick={handleAdd}>
                        <Plus className="mr-2 h-4 w-4" />
                        New Budget Request
                    </Button>
                </div>

                <DataTable
                    data={budgetRequests}
                    columns={columns}
                    onEdit={handleEdit}
                    onView={handleView}
                    onDelete={handleDelete}
                    searchPlaceholder="Search budget requests..."
                />
            </div>
        </MainLayout>
    )
}
