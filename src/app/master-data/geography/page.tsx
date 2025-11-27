"use client"

import { useState } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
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
import { GeoZone, Country } from "@/types"
import { Globe } from "lucide-react"

// Mock data for geography
const mockGeoZones: GeoZone[] = [
    { id: "1", code: "EMEA", name: "Europe, Middle East & Africa", description: "EMEA Region" },
    { id: "2", code: "AMER", name: "Americas", description: "North and South America" },
    { id: "3", code: "APAC", name: "Asia Pacific", description: "Asia Pacific Region" },
]

const mockCountries: Country[] = [
    { id: "1", code: "US", name: "United States", geoZoneId: "2", isActive: true },
    { id: "2", code: "UK", name: "United Kingdom", geoZoneId: "1", isActive: true },
    { id: "3", code: "FR", name: "France", geoZoneId: "1", isActive: true },
    { id: "4", code: "MA", name: "Morocco", geoZoneId: "1", isActive: true },
]

export default function GeographyPage() {
    const [geoZones, setGeoZones] = useState<GeoZone[]>(mockGeoZones)
    const [countries, setCountries] = useState<Country[]>(mockCountries)
    const [isDialogOpen, setIsDialogOpen] = useState(false)
    const [dialogMode, setDialogMode] = useState<"create" | "edit" | "view">("create")
    const [dialogType, setDialogType] = useState<"zone" | "country">("zone")
    const [selectedZone, setSelectedZone] = useState<GeoZone | null>(null)
    const [selectedCountry, setSelectedCountry] = useState<Country | null>(null)

    const zoneColumns: Column<GeoZone>[] = [
        { key: "code", label: "Code" },
        { key: "name", label: "Name" },
        { key: "description", label: "Description", render: (value) => value || "-" },
    ]

    const countryColumns: Column<Country>[] = [
        { key: "code", label: "Code" },
        { key: "name", label: "Name" },
        {
            key: "geoZoneId",
            label: "Geo Zone",
            render: (value) => {
                const zone = geoZones.find(z => z.id === value)
                return zone?.name || "-"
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

    const handleAddZone = () => {
        setDialogType("zone")
        setDialogMode("create")
        setSelectedZone(null)
        setIsDialogOpen(true)
    }

    const handleAddCountry = () => {
        setDialogType("country")
        setDialogMode("create")
        setSelectedCountry(null)
        setIsDialogOpen(true)
    }

    const handleEditZone = (item: GeoZone) => {
        setDialogType("zone")
        setDialogMode("edit")
        setSelectedZone(item)
        setIsDialogOpen(true)
    }

    const handleEditCountry = (item: Country) => {
        setDialogType("country")
        setDialogMode("edit")
        setSelectedCountry(item)
        setIsDialogOpen(true)
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const formData = new FormData(e.currentTarget)

        if (dialogType === "zone") {
            const newZone: GeoZone = {
                id: selectedZone?.id || Math.random().toString(),
                code: formData.get("code") as string,
                name: formData.get("name") as string,
                description: formData.get("description") as string,
            }

            if (dialogMode === "create") {
                setGeoZones([...geoZones, newZone])
            } else {
                setGeoZones(geoZones.map((z) => (z.id === newZone.id ? newZone : z)))
            }
        } else {
            const newCountry: Country = {
                id: selectedCountry?.id || Math.random().toString(),
                code: formData.get("code") as string,
                name: formData.get("name") as string,
                geoZoneId: formData.get("geoZoneId") as string,
                isActive: formData.get("isActive") === "on",
            }

            if (dialogMode === "create") {
                setCountries([...countries, newCountry])
            } else {
                setCountries(countries.map((c) => (c.id === newCountry.id ? newCountry : c)))
            }
        }

        setIsDialogOpen(false)
    }

    return (
        <MainLayout>
            <div className="space-y-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Geography</h1>
                    <p className="text-muted-foreground">
                        Manage geographical zones, countries, and regions
                    </p>
                </div>

                <Tabs defaultValue="zones" className="space-y-4">
                    <TabsList>
                        <TabsTrigger value="zones">Geo Zones</TabsTrigger>
                        <TabsTrigger value="countries">Countries</TabsTrigger>
                        <TabsTrigger value="regions">Regions</TabsTrigger>
                    </TabsList>

                    <TabsContent value="zones" className="space-y-4">
                        <Card>
                            <CardHeader>
                                <CardTitle>Geographical Zones</CardTitle>
                                <CardDescription>
                                    Manage high-level geographical zones
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <DataTable
                                    data={geoZones}
                                    columns={zoneColumns}
                                    onAdd={handleAddZone}
                                    onEdit={handleEditZone}
                                    searchPlaceholder="Search geo zones..."
                                    addButtonLabel="Add Geo Zone"
                                />
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="countries" className="space-y-4">
                        <Card>
                            <CardHeader>
                                <CardTitle>Countries</CardTitle>
                                <CardDescription>
                                    Manage countries within geographical zones
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <DataTable
                                    data={countries}
                                    columns={countryColumns}
                                    onAdd={handleAddCountry}
                                    onEdit={handleEditCountry}
                                    searchPlaceholder="Search countries..."
                                    addButtonLabel="Add Country"
                                />
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="regions" className="space-y-4">
                        <Card>
                            <CardHeader>
                                <CardTitle>Regions, Provinces & Cities</CardTitle>
                                <CardDescription>
                                    Additional geographical subdivisions (Coming soon)
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="flex flex-col items-center justify-center py-12 text-center">
                                    <Globe className="h-12 w-12 text-muted-foreground mb-4" />
                                    <p className="text-muted-foreground">
                                        Region, Province, District, and City management will be available soon
                                    </p>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>

                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogContent className="sm:max-w-[525px]">
                        <form onSubmit={handleSubmit}>
                            <DialogHeader>
                                <DialogTitle>
                                    {dialogMode === "create" ? "Add" : "Edit"}{" "}
                                    {dialogType === "zone" ? "Geo Zone" : "Country"}
                                </DialogTitle>
                            </DialogHeader>

                            <div className="grid gap-4 py-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="code">Code *</Label>
                                    <Input
                                        id="code"
                                        name="code"
                                        defaultValue={
                                            dialogType === "zone" ? selectedZone?.code : selectedCountry?.code
                                        }
                                        required
                                    />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="name">Name *</Label>
                                    <Input
                                        id="name"
                                        name="name"
                                        defaultValue={
                                            dialogType === "zone" ? selectedZone?.name : selectedCountry?.name
                                        }
                                        required
                                    />
                                </div>

                                {dialogType === "zone" && (
                                    <div className="grid gap-2">
                                        <Label htmlFor="description">Description</Label>
                                        <Textarea
                                            id="description"
                                            name="description"
                                            defaultValue={selectedZone?.description}
                                        />
                                    </div>
                                )}

                                {dialogType === "country" && (
                                    <>
                                        <div className="grid gap-2">
                                            <Label htmlFor="geoZoneId">Geo Zone</Label>
                                            <select
                                                id="geoZoneId"
                                                name="geoZoneId"
                                                defaultValue={selectedCountry?.geoZoneId}
                                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                                            >
                                                <option value="">Select zone</option>
                                                {geoZones.map((zone) => (
                                                    <option key={zone.id} value={zone.id}>
                                                        {zone.name}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        <div className="flex items-center space-x-2">
                                            <Switch
                                                id="isActive"
                                                name="isActive"
                                                defaultChecked={selectedCountry?.isActive ?? true}
                                            />
                                            <Label htmlFor="isActive">Active</Label>
                                        </div>
                                    </>
                                )}
                            </div>

                            <DialogFooter>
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
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>
        </MainLayout>
    )
}
