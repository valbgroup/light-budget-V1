"use client"

import { useState } from "react"
import { MainLayout } from "@/components/layout/main-layout"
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
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { FundingSource } from "@/types"
import { mockFundingSources, mockCurrencies } from "@/lib/mock-data"

export default function FundingSourcesPage() {
    const [fundingSources, setFundingSources] = useState<FundingSource[]>(mockFundingSources)
    const [isDialogOpen, setIsDialogOpen] = useState(false)
    const [dialogMode, setDialogMode] = useState<"create" | "edit" | "view">("create")
    const [selectedItem, setSelectedItem] = useState<FundingSource | null>(null)
    const [selectedCurrency, setSelectedCurrency] = useState<string>("")

    const columns: Column<FundingSource>[] = [
        {
            key: "code",
            label: "Code",
        },
        {
            key: "name",
            label: "Name",
        },
        {
            key: "description",
            label: "Description",
            render: (value) => value || "-",
        },
        {
            key: "totalAmount",
            label: "Total Amount",
            render: (value, row) => {
                const currency = mockCurrencies.find(c => c.id === row.currencyId)
                return value ? `${currency?.symbol || '$'}${value.toLocaleString()}` : "-"
            },
        },
        {
            key: "isActive",
            label: "Status",
            render: (value) => (
                <Badge variant={value ? "success" : "secondary"}>
                    {value ? "Active" : "Inactive"}
                </Badge>
            ),
        },
    ]

    const handleAdd = () => {
        setDialogMode("create")
        setSelectedItem(null)
        setSelectedCurrency("")
        setIsDialogOpen(true)
    }

    const handleEdit = (item: FundingSource) => {
        setDialogMode("edit")
        setSelectedItem(item)
        setSelectedCurrency(item.currencyId)
        setIsDialogOpen(true)
    }

    const handleView = (item: FundingSource) => {
        setDialogMode("view")
        setSelectedItem(item)
        setSelectedCurrency(item.currencyId)
        setIsDialogOpen(true)
    }

    const handleDelete = (item: FundingSource) => {
        if (confirm(`Are you sure you want to delete "${item.name}"?`)) {
            setFundingSources(fundingSources.filter((fs) => fs.id !== item.id))
        }
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const formData = new FormData(e.currentTarget)

        const newItem: FundingSource = {
            id: selectedItem?.id || Math.random().toString(),
            code: formData.get("code") as string,
            name: formData.get("name") as string,
            description: formData.get("description") as string,
            totalAmount: parseFloat(formData.get("totalAmount") as string) || undefined,
            currencyId: selectedCurrency,
            isActive: formData.get("isActive") === "on",
        }

        if (dialogMode === "create") {
            setFundingSources([...fundingSources, newItem])
        } else {
            setFundingSources(fundingSources.map((fs) => (fs.id === newItem.id ? newItem : fs)))
        }

        setIsDialogOpen(false)
    }

    return (
        <MainLayout>
            <div className="space-y-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Funding Sources</h1>
                    <p className="text-muted-foreground">
                        Manage budget funding sources and allocations
                    </p>
                </div>

                <DataTable
                    data={fundingSources}
                    columns={columns}
                    onAdd={handleAdd}
                    onEdit={handleEdit}
                    onView={handleView}
                    onDelete={handleDelete}
                    searchPlaceholder="Search funding sources..."
                    addButtonLabel="Add Funding Source"
                />

                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogContent className="sm:max-w-[525px]">
                        <form onSubmit={handleSubmit}>
                            <DialogHeader>
                                <DialogTitle>
                                    {dialogMode === "create"
                                        ? "Add Funding Source"
                                        : dialogMode === "edit"
                                            ? "Edit Funding Source"
                                            : "View Funding Source"}
                                </DialogTitle>
                                <DialogDescription>
                                    {dialogMode === "view"
                                        ? "Funding source details"
                                        : "Fill in the funding source information"}
                                </DialogDescription>
                            </DialogHeader>

                            <div className="grid gap-4 py-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="code">Code *</Label>
                                    <Input
                                        id="code"
                                        name="code"
                                        defaultValue={selectedItem?.code}
                                        required
                                        disabled={dialogMode === "view"}
                                    />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="name">Name *</Label>
                                    <Input
                                        id="name"
                                        name="name"
                                        defaultValue={selectedItem?.name}
                                        required
                                        disabled={dialogMode === "view"}
                                    />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="description">Description</Label>
                                    <Textarea
                                        id="description"
                                        name="description"
                                        defaultValue={selectedItem?.description}
                                        disabled={dialogMode === "view"}
                                    />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="totalAmount">Total Amount</Label>
                                    <Input
                                        id="totalAmount"
                                        name="totalAmount"
                                        type="number"
                                        step="0.01"
                                        defaultValue={selectedItem?.totalAmount}
                                        disabled={dialogMode === "view"}
                                    />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="currencyId">Currency *</Label>
                                    <Select
                                        value={selectedCurrency}
                                        onValueChange={setSelectedCurrency}
                                        disabled={dialogMode === "view"}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select currency" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {mockCurrencies.map((currency) => (
                                                <SelectItem key={currency.id} value={currency.id}>
                                                    {currency.code} - {currency.name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="flex items-center space-x-2">
                                    <Switch
                                        id="isActive"
                                        name="isActive"
                                        defaultChecked={selectedItem?.isActive ?? true}
                                        disabled={dialogMode === "view"}
                                    />
                                    <Label htmlFor="isActive">Active</Label>
                                </div>
                            </div>

                            <DialogFooter>
                                {dialogMode !== "view" && (
                                    <>
                                        <Button
                                            type="button"
                                            variant="outline"
                                            onClick={() => setIsDialogOpen(false)}
                                        >
                                            Cancel
                                        </Button>
                                        <Button type="submit">
                                            {dialogMode === "create" ? "Create" : "Save Changes"}
                                        </Button>
                                    </>
                                )}
                                {dialogMode === "view" && (
                                    <Button onClick={() => setIsDialogOpen(false)}>Close</Button>
                                )}
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>
        </MainLayout>
    )
}
