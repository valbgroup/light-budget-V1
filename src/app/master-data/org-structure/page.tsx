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
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { OrgStructure } from "@/types"
import { mockOrgStructure, mockEmployees } from "@/lib/mock-data"
import { Building2 } from "lucide-react"

export default function OrgStructurePage() {
    const [orgUnits, setOrgUnits] = useState<OrgStructure[]>(mockOrgStructure)
    const [isDialogOpen, setIsDialogOpen] = useState(false)
    const [dialogMode, setDialogMode] = useState<"create" | "edit" | "view">("create")
    const [selectedItem, setSelectedItem] = useState<OrgStructure | null>(null)
    const [selectedParent, setSelectedParent] = useState<string>("")
    const [selectedManager, setSelectedManager] = useState<string>("")

    const columns: Column<OrgStructure>[] = [
        {
            key: "code",
            label: "Code",
        },
        {
            key: "name",
            label: "Name",
            render: (value, row) => (
                <div className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-muted-foreground" />
                    <span>{value}</span>
                </div>
            ),
        },
        {
            key: "level",
            label: "Level",
            render: (value) => (
                <Badge variant="outline">Level {value}</Badge>
            ),
        },
        {
            key: "parentId",
            label: "Parent Unit",
            render: (value) => {
                const parent = orgUnits.find(u => u.id === value)
                return parent?.name || "-"
            },
        },
        {
            key: "managerId",
            label: "Manager",
            render: (value) => {
                const manager = mockEmployees.find(e => e.id === value)
                return manager ? `${manager.firstName} ${manager.lastName}` : "-"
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
        setSelectedParent("")
        setSelectedManager("")
        setIsDialogOpen(true)
    }

    const handleEdit = (item: OrgStructure) => {
        setDialogMode("edit")
        setSelectedItem(item)
        setSelectedParent(item.parentId || "")
        setSelectedManager(item.managerId || "")
        setIsDialogOpen(true)
    }

    const handleView = (item: OrgStructure) => {
        setDialogMode("view")
        setSelectedItem(item)
        setSelectedParent(item.parentId || "")
        setSelectedManager(item.managerId || "")
        setIsDialogOpen(true)
    }

    const handleDelete = (item: OrgStructure) => {
        if (confirm(`Are you sure you want to delete "${item.name}"?`)) {
            setOrgUnits(orgUnits.filter((u) => u.id !== item.id))
        }
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const formData = new FormData(e.currentTarget)

        const newItem: OrgStructure = {
            id: selectedItem?.id || Math.random().toString(),
            code: formData.get("code") as string,
            name: formData.get("name") as string,
            parentId: selectedParent || undefined,
            level: parseInt(formData.get("level") as string),
            managerId: selectedManager || undefined,
            isActive: formData.get("isActive") === "on",
        }

        if (dialogMode === "create") {
            setOrgUnits([...orgUnits, newItem])
        } else {
            setOrgUnits(orgUnits.map((u) => (u.id === newItem.id ? newItem : u)))
        }

        setIsDialogOpen(false)
    }

    return (
        <MainLayout>
            <div className="space-y-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Organization Structure</h1>
                    <p className="text-muted-foreground">
                        Manage organizational units and hierarchy
                    </p>
                </div>

                <DataTable
                    data={orgUnits}
                    columns={columns}
                    onAdd={handleAdd}
                    onEdit={handleEdit}
                    onView={handleView}
                    onDelete={handleDelete}
                    searchPlaceholder="Search organizational units..."
                    addButtonLabel="Add Org Unit"
                />

                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogContent className="sm:max-w-[525px]">
                        <form onSubmit={handleSubmit}>
                            <DialogHeader>
                                <DialogTitle>
                                    {dialogMode === "create"
                                        ? "Add Organizational Unit"
                                        : dialogMode === "edit"
                                            ? "Edit Organizational Unit"
                                            : "View Organizational Unit"}
                                </DialogTitle>
                                <DialogDescription>
                                    {dialogMode === "view"
                                        ? "Organizational unit details"
                                        : "Fill in the organizational unit information"}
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
                                    <Label htmlFor="level">Level *</Label>
                                    <Input
                                        id="level"
                                        name="level"
                                        type="number"
                                        min="1"
                                        defaultValue={selectedItem?.level || 1}
                                        required
                                        disabled={dialogMode === "view"}
                                    />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="parentId">Parent Unit</Label>
                                    <Select
                                        value={selectedParent}
                                        onValueChange={setSelectedParent}
                                        disabled={dialogMode === "view"}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select parent unit" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="">None (Top Level)</SelectItem>
                                            {orgUnits
                                                .filter(u => u.id !== selectedItem?.id)
                                                .map((unit) => (
                                                    <SelectItem key={unit.id} value={unit.id}>
                                                        {unit.name} (Level {unit.level})
                                                    </SelectItem>
                                                ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="managerId">Manager</Label>
                                    <Select
                                        value={selectedManager}
                                        onValueChange={setSelectedManager}
                                        disabled={dialogMode === "view"}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select manager" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="">None</SelectItem>
                                            {mockEmployees.map((employee) => (
                                                <SelectItem key={employee.id} value={employee.id}>
                                                    {employee.firstName} {employee.lastName} ({employee.employeeCode})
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
