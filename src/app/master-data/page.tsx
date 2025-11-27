"use client"

import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import {
    Database,
    DollarSign,
    Folder,
    Building2,
    Users,
    Globe,
    Briefcase,
    Target,
    ArrowRight,
} from "lucide-react"

const masterDataModules = [
    {
        title: "Budget Types",
        description: "Manage budget type classifications (OPEX, CAPEX, Project)",
        icon: Database,
        href: "/master-data/budget-types",
        count: 3,
    },
    {
        title: "Currencies",
        description: "Manage currency types and exchange rates",
        icon: DollarSign,
        href: "/master-data/currencies",
        count: 3,
    },
    {
        title: "Envelope Types",
        description: "Manage budget envelope classifications",
        icon: Folder,
        href: "/master-data/envelope-types",
        count: 2,
    },
    {
        title: "Funding Sources",
        description: "Manage budget funding sources and allocations",
        icon: Briefcase,
        href: "/master-data/funding-sources",
        count: 2,
    },
    {
        title: "Organization Structure",
        description: "Manage organizational units and hierarchy",
        icon: Building2,
        href: "/master-data/org-structure",
        count: 3,
    },
    {
        title: "Employees",
        description: "Manage employee information and assignments",
        icon: Users,
        href: "/master-data/employees",
        count: 2,
    },
    {
        title: "Geography",
        description: "Manage geographical zones, countries, and regions",
        icon: Globe,
        href: "/master-data/geography",
        count: 7,
    },
    {
        title: "Activity Domains",
        description: "Manage business activity domains and categories",
        icon: Target,
        href: "/master-data/activity-domains",
        count: 0,
        badge: "Coming Soon",
    },
]

export default function MasterDataPage() {
    return (
        <MainLayout>
            <div className="space-y-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Master Data</h1>
                    <p className="text-muted-foreground">
                        Manage all master data entities for the budget management system
                    </p>
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {masterDataModules.map((module) => (
                        <Card key={module.href} className="hover:shadow-lg transition-shadow">
                            <CardHeader>
                                <div className="flex items-start justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="rounded-lg bg-primary/10 p-2">
                                            <module.icon className="h-6 w-6 text-primary" />
                                        </div>
                                        <div>
                                            <CardTitle className="text-lg">{module.title}</CardTitle>
                                            {module.badge && (
                                                <span className="text-xs text-muted-foreground">
                                                    {module.badge}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                    {module.count > 0 && (
                                        <div className="rounded-full bg-muted px-2 py-1 text-xs font-medium">
                                            {module.count} items
                                        </div>
                                    )}
                                </div>
                                <CardDescription>{module.description}</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Link href={module.href}>
                                    <Button
                                        variant="ghost"
                                        className="w-full justify-between"
                                        disabled={module.badge === "Coming Soon"}
                                    >
                                        Manage
                                        <ArrowRight className="h-4 w-4" />
                                    </Button>
                                </Link>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Master Data Overview</CardTitle>
                        <CardDescription>
                            Quick statistics about your master data
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid gap-4 md:grid-cols-4">
                            <div className="space-y-1">
                                <p className="text-sm text-muted-foreground">Total Entities</p>
                                <p className="text-2xl font-bold">8</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-sm text-muted-foreground">Active Records</p>
                                <p className="text-2xl font-bold">22</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-sm text-muted-foreground">Employees</p>
                                <p className="text-2xl font-bold">2</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-sm text-muted-foreground">Org Units</p>
                                <p className="text-2xl font-bold">3</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </MainLayout>
    )
}
