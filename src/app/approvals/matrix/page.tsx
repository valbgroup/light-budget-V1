"use client"

import { useState } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DataTable, Column } from "@/components/ui/data-table"
import { Badge } from "@/components/ui/badge"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { mockApprovalMatrix } from "@/lib/mock-approvals"
import { Settings } from "lucide-react"

export default function ApprovalMatrixPage() {
    const [matrix, setMatrix] = useState(mockApprovalMatrix)
    const [isDialogOpen, setIsDialogOpen] = useState(false)
    const [selectedItem, setSelectedItem] = useState<typeof matrix[0] | null>(null)

    const columns: Column<typeof matrix[0]>[] = [
        {
            key: "budgetType",
            label: "Budget Type",
        },
        {
            key: "minAmount",
            label: "Min Amount",
            render: (value) => `$${value.toLocaleString()}`,
        },
        {
            key: "maxAmount",
            label: "Max Amount",
            render: (value) => `$${value.toLocaleString()}`,
        },
        {
            key: "orgUnit",
            label: "Org Unit",
        },
        {
            key: "levels",
            label: "Approval Levels",
            render: (value) => (
                <Badge variant="outline">{value.length} levels</Badge>
            ),
        },
    ]

    const handleAdd = () => {
        setSelectedItem(null)
        setIsDialogOpen(true)
    }

    const handleEdit = (item: typeof matrix[0]) => {
        setSelectedItem(item)
        setIsDialogOpen(true)
    }

    return (
        <MainLayout>
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Approval Matrix</h1>
                        <p className="text-muted-foreground">
                            Configure approval rules based on budget type and amount
                        </p>
                    </div>
                    <Button onClick={handleAdd}>
                        <Settings className="mr-2 h-4 w-4" />
                        Add Rule
                    </Button>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Approval Rules</CardTitle>
                        <CardDescription>
                            Define approval workflows based on budget characteristics
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <DataTable
                            data={matrix}
                            columns={columns}
                            onEdit={handleEdit}
                            searchPlaceholder="Search rules..."
                        />
                    </CardContent>
                </Card>

                {/* Rule Details */}
                {matrix.map((rule) => (
                    <Card key={rule.id}>
                        <CardHeader>
                            <CardTitle className="text-lg">
                                {rule.budgetType}: ${rule.minAmount.toLocaleString()} - ${rule.maxAmount.toLocaleString()}
                            </CardTitle>
                            <CardDescription>
                                Approval workflow for {rule.orgUnit}
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                {rule.levels.map((level) => (
                                    <div
                                        key={level.level}
                                        className="flex items-center justify-between rounded-lg border p-3"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary font-bold">
                                                {level.level}
                                            </div>
                                            <div>
                                                <p className="font-medium">{level.role}</p>
                                                <p className="text-sm text-muted-foreground">
                                                    Minimum {level.minApprovers} approver(s)
                                                </p>
                                            </div>
                                        </div>
                                        <Badge variant="outline">Level {level.level}</Badge>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                ))}

                {/* Add/Edit Dialog */}
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogContent className="sm:max-w-[600px]">
                        <DialogHeader>
                            <DialogTitle>
                                {selectedItem ? "Edit Approval Rule" : "Add Approval Rule"}
                            </DialogTitle>
                            <DialogDescription>
                                Configure approval workflow rules
                            </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid gap-2">
                                <Label htmlFor="budgetType">Budget Type *</Label>
                                <Select defaultValue={selectedItem?.budgetType}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select budget type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="OPEX">OPEX</SelectItem>
                                        <SelectItem value="CAPEX">CAPEX</SelectItem>
                                        <SelectItem value="PROJECT">PROJECT</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="minAmount">Min Amount *</Label>
                                    <Input
                                        id="minAmount"
                                        type="number"
                                        defaultValue={selectedItem?.minAmount}
                                        placeholder="0"
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="maxAmount">Max Amount *</Label>
                                    <Input
                                        id="maxAmount"
                                        type="number"
                                        defaultValue={selectedItem?.maxAmount}
                                        placeholder="100000"
                                    />
                                </div>
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="orgUnit">Organization Unit</Label>
                                <Input
                                    id="orgUnit"
                                    defaultValue={selectedItem?.orgUnit}
                                    placeholder="All"
                                />
                            </div>

                            <div className="rounded-lg border p-4">
                                <p className="font-medium mb-3">Approval Levels</p>
                                <div className="text-sm text-muted-foreground">
                                    Approval level configuration will be implemented here
                                </div>
                            </div>
                        </div>
                        <DialogFooter>
                            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                                Cancel
                            </Button>
                            <Button onClick={() => setIsDialogOpen(false)}>
                                {selectedItem ? "Save Changes" : "Create Rule"}
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>
        </MainLayout>
    )
}
