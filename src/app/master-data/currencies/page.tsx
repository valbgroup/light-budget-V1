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
import { Switch } from "@/components/ui/switch"
import { CurrencyEntity } from "@/types"
import { mockCurrencies } from "@/lib/mock-data"

export default function CurrenciesPage() {
    const [currencies, setCurrencies] = useState<CurrencyEntity[]>(mockCurrencies)
    const [isDialogOpen, setIsDialogOpen] = useState(false)
    const [dialogMode, setDialogMode] = useState<"create" | "edit" | "view">("create")
    const [selectedItem, setSelectedItem] = useState<CurrencyEntity | null>(null)

    const columns: Column<CurrencyEntity>[] = [
        {
            key: "code",
            label: "Code",
        },
        {
            key: "name",
            label: "Name",
        },
        {
            key: "symbol",
            label: "Symbol",
        },
        {
            key: "exchangeRate",
            label: "Exchange Rate",
            render: (value) => value.toFixed(4),
        },
        {
            key: "isBaseCurrency",
            label: "Base Currency",
            render: (value) => (
                <Badge variant={value ? "success" : "secondary"}>
                    {value ? "Yes" : "No"}
                </Badge>
            ),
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
        setIsDialogOpen(true)
    }

    const handleEdit = (item: CurrencyEntity) => {
        setDialogMode("edit")
        setSelectedItem(item)
        setIsDialogOpen(true)
    }

    const handleView = (item: CurrencyEntity) => {
        setDialogMode("view")
        setSelectedItem(item)
        setIsDialogOpen(true)
    }

    const handleDelete = (item: CurrencyEntity) => {
        if (confirm(`Are you sure you want to delete "${item.name}"?`)) {
            setCurrencies(currencies.filter((c) => c.id !== item.id))
        }
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const formData = new FormData(e.currentTarget)

        const newItem: CurrencyEntity = {
            id: selectedItem?.id || Math.random().toString(),
            code: formData.get("code") as string,
            name: formData.get("name") as string,
            symbol: formData.get("symbol") as string,
            exchangeRate: parseFloat(formData.get("exchangeRate") as string),
            isBaseCurrency: formData.get("isBaseCurrency") === "on",
            isActive: formData.get("isActive") === "on",
        }

        if (dialogMode === "create") {
            setCurrencies([...currencies, newItem])
        } else {
            setCurrencies(currencies.map((c) => (c.id === newItem.id ? newItem : c)))
        }

        setIsDialogOpen(false)
    }

    return (
        <MainLayout>
            <div className="space-y-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Currencies</h1>
                    <p className="text-muted-foreground">
                        Manage currency types and exchange rates
                    </p>
                </div>

                <DataTable
                    data={currencies}
                    columns={columns}
                    onAdd={handleAdd}
                    onEdit={handleEdit}
                    onView={handleView}
                    onDelete={handleDelete}
                    searchPlaceholder="Search currencies..."
                    addButtonLabel="Add Currency"
                />

                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogContent className="sm:max-w-[525px]">
                        <form onSubmit={handleSubmit}>
                            <DialogHeader>
                                <DialogTitle>
                                    {dialogMode === "create"
                                        ? "Add Currency"
                                        : dialogMode === "edit"
                                            ? "Edit Currency"
                                            : "View Currency"}
                                </DialogTitle>
                                <DialogDescription>
                                    {dialogMode === "view"
                                        ? "Currency details"
                                        : "Fill in the currency information"}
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
                                        placeholder="USD"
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
                                        placeholder="US Dollar"
                                    />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="symbol">Symbol *</Label>
                                    <Input
                                        id="symbol"
                                        name="symbol"
                                        defaultValue={selectedItem?.symbol}
                                        required
                                        disabled={dialogMode === "view"}
                                        placeholder="$"
                                    />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="exchangeRate">Exchange Rate *</Label>
                                    <Input
                                        id="exchangeRate"
                                        name="exchangeRate"
                                        type="number"
                                        step="0.0001"
                                        defaultValue={selectedItem?.exchangeRate}
                                        required
                                        disabled={dialogMode === "view"}
                                        placeholder="1.0000"
                                    />
                                </div>

                                <div className="flex items-center space-x-2">
                                    <Switch
                                        id="isBaseCurrency"
                                        name="isBaseCurrency"
                                        defaultChecked={selectedItem?.isBaseCurrency ?? false}
                                        disabled={dialogMode === "view"}
                                    />
                                    <Label htmlFor="isBaseCurrency">Base Currency</Label>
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
