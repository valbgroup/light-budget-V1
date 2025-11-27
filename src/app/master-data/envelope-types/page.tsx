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
import { EnvelopeType } from "@/types"
import { mockEnvelopeTypes } from "@/lib/mock-data"

export default function EnvelopeTypesPage() {
    const [envelopeTypes, setEnvelopeTypes] = useState<EnvelopeType[]>(mockEnvelopeTypes)
    const [isDialogOpen, setIsDialogOpen] = useState(false)
    const [dialogMode, setDialogMode] = useState<"create" | "edit" | "view">("create")
    const [selectedItem, setSelectedItem] = useState<EnvelopeType | null>(null)

    const columns: Column<EnvelopeType>[] = [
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

    const handleEdit = (item: EnvelopeType) => {
        setDialogMode("edit")
        setSelectedItem(item)
        setIsDialogOpen(true)
    }

    const handleView = (item: EnvelopeType) => {
        setDialogMode("view")
        setSelectedItem(item)
        setIsDialogOpen(true)
    }

    const handleDelete = (item: EnvelopeType) => {
        if (confirm(`Are you sure you want to delete "${item.name}"?`)) {
            setEnvelopeTypes(envelopeTypes.filter((et) => et.id !== item.id))
        }
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const formData = new FormData(e.currentTarget)

        const newItem: EnvelopeType = {
            id: selectedItem?.id || Math.random().toString(),
            code: formData.get("code") as string,
            name: formData.get("name") as string,
            description: formData.get("description") as string,
            isActive: formData.get("isActive") === "on",
        }

        if (dialogMode === "create") {
            setEnvelopeTypes([...envelopeTypes, newItem])
        } else {
            setEnvelopeTypes(envelopeTypes.map((et) => (et.id === newItem.id ? newItem : et)))
        }

        setIsDialogOpen(false)
    }

    return (
        <MainLayout>
            <div className="space-y-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Envelope Types</h1>
                    <p className="text-muted-foreground">
                        Manage budget envelope classifications
                    </p>
                </div>

                <DataTable
                    data={envelopeTypes}
                    columns={columns}
                    onAdd={handleAdd}
                    onEdit={handleEdit}
                    onView={handleView}
                    onDelete={handleDelete}
                    searchPlaceholder="Search envelope types..."
                    addButtonLabel="Add Envelope Type"
                />

                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogContent className="sm:max-w-[525px]">
                        <form onSubmit={handleSubmit}>
                            <DialogHeader>
                                <DialogTitle>
                                    {dialogMode === "create"
                                        ? "Add Envelope Type"
                                        : dialogMode === "edit"
                                            ? "Edit Envelope Type"
                                            : "View Envelope Type"}
                                </DialogTitle>
                                <DialogDescription>
                                    {dialogMode === "view"
                                        ? "Envelope type details"
                                        : "Fill in the envelope type information"}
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
