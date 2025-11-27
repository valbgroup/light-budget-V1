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
import { Employee } from "@/types"
import { mockEmployees, mockOrgStructure } from "@/lib/mock-data"
import { User } from "lucide-react"

export default function EmployeesPage() {
    const [employees, setEmployees] = useState<Employee[]>(mockEmployees)
    const [isDialogOpen, setIsDialogOpen] = useState(false)
    const [dialogMode, setDialogMode] = useState<"create" | "edit" | "view">("create")
    const [selectedItem, setSelectedItem] = useState<Employee | null>(null)
    const [selectedOrgUnit, setSelectedOrgUnit] = useState<string>("")
    const [selectedManager, setSelectedManager] = useState<string>("")

    const columns: Column<Employee>[] = [
        {
            key: "employeeCode",
            label: "Employee Code",
        },
        {
            key: "firstName",
            label: "Name",
            render: (value, row) => (
                <div className="flex items-center gap-2">
                    <User className="h-4 w-4 text-muted-foreground" />
                    <span>{row.firstName} {row.lastName}</span>
                </div>
            ),
        },
        {
            key: "email",
            label: "Email",
        },
        {
            key: "phone",
            label: "Phone",
            render: (value) => value || "-",
        },
        {
            key: "orgStructureId",
            label: "Department",
            render: (value) => {
                const org = mockOrgStructure.find(o => o.id === value)
                return org?.name || "-"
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
        setSelectedOrgUnit("")
        setSelectedManager("")
        setIsDialogOpen(true)
    }

    const handleEdit = (item: Employee) => {
        setDialogMode("edit")
        setSelectedItem(item)
        setSelectedOrgUnit(item.orgStructureId || "")
        setSelectedManager(item.managerId || "")
        setIsDialogOpen(true)
    }

    const handleView = (item: Employee) => {
        setDialogMode("view")
        setSelectedItem(item)
        setSelectedOrgUnit(item.orgStructureId || "")
        setSelectedManager(item.managerId || "")
        setIsDialogOpen(true)
    }

    const handleDelete = (item: Employee) => {
        if (confirm(`Are you sure you want to delete "${item.firstName} ${item.lastName}"?`)) {
            setEmployees(employees.filter((e) => e.id !== item.id))
        }
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const formData = new FormData(e.currentTarget)

        const newItem: Employee = {
            id: selectedItem?.id || Math.random().toString(),
            employeeCode: formData.get("employeeCode") as string,
            firstName: formData.get("firstName") as string,
            lastName: formData.get("lastName") as string,
            email: formData.get("email") as string,
            phone: formData.get("phone") as string,
            jobPositionId: formData.get("jobPositionId") as string || undefined,
            orgStructureId: selectedOrgUnit || undefined,
            managerId: selectedManager || undefined,
            isActive: formData.get("isActive") === "on",
            createdAt: selectedItem?.createdAt || new Date().toISOString(),
        }

        if (dialogMode === "create") {
            setEmployees([...employees, newItem])
        } else {
            setEmployees(employees.map((e) => (e.id === newItem.id ? newItem : e)))
        }

        setIsDialogOpen(false)
    }

    return (
        <MainLayout>
            <div className="space-y-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Employees</h1>
                    <p className="text-muted-foreground">
                        Manage employee information and assignments
                    </p>
                </div>

                <DataTable
                    data={employees}
                    columns={columns}
                    onAdd={handleAdd}
                    onEdit={handleEdit}
                    onView={handleView}
                    onDelete={handleDelete}
                    searchPlaceholder="Search employees..."
                    addButtonLabel="Add Employee"
                />

                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogContent className="sm:max-w-[525px]">
                        <form onSubmit={handleSubmit}>
                            <DialogHeader>
                                <DialogTitle>
                                    {dialogMode === "create"
                                        ? "Add Employee"
                                        : dialogMode === "edit"
                                            ? "Edit Employee"
                                            : "View Employee"}
                                </DialogTitle>
                                <DialogDescription>
                                    {dialogMode === "view"
                                        ? "Employee details"
                                        : "Fill in the employee information"}
                                </DialogDescription>
                            </DialogHeader>

                            <div className="grid gap-4 py-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="employeeCode">Employee Code *</Label>
                                    <Input
                                        id="employeeCode"
                                        name="employeeCode"
                                        defaultValue={selectedItem?.employeeCode}
                                        required
                                        disabled={dialogMode === "view"}
                                        placeholder="EMP001"
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="grid gap-2">
                                        <Label htmlFor="firstName">First Name *</Label>
                                        <Input
                                            id="firstName"
                                            name="firstName"
                                            defaultValue={selectedItem?.firstName}
                                            required
                                            disabled={dialogMode === "view"}
                                        />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="lastName">Last Name *</Label>
                                        <Input
                                            id="lastName"
                                            name="lastName"
                                            defaultValue={selectedItem?.lastName}
                                            required
                                            disabled={dialogMode === "view"}
                                        />
                                    </div>
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="email">Email *</Label>
                                    <Input
                                        id="email"
                                        name="email"
                                        type="email"
                                        defaultValue={selectedItem?.email}
                                        required
                                        disabled={dialogMode === "view"}
                                    />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="phone">Phone</Label>
                                    <Input
                                        id="phone"
                                        name="phone"
                                        type="tel"
                                        defaultValue={selectedItem?.phone}
                                        disabled={dialogMode === "view"}
                                    />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="orgStructureId">Department</Label>
                                    <Select
                                        value={selectedOrgUnit}
                                        onValueChange={setSelectedOrgUnit}
                                        disabled={dialogMode === "view"}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select department" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="">None</SelectItem>
                                            {mockOrgStructure.map((unit) => (
                                                <SelectItem key={unit.id} value={unit.id}>
                                                    {unit.name}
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
                                            {employees
                                                .filter(e => e.id !== selectedItem?.id)
                                                .map((employee) => (
                                                    <SelectItem key={employee.id} value={employee.id}>
                                                        {employee.firstName} {employee.lastName}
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
