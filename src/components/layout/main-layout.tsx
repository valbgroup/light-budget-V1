"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
    LayoutDashboard,
    Database,
    FileText,
    CheckSquare,
    TrendingUp,
    BarChart3,
    Settings,
    ChevronDown,
    Menu,
    Bell,
    User
} from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"

const navigation = [
    {
        name: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
    },
    {
        name: "Master Data",
        href: "/master-data",
        icon: Database,
        children: [
            { name: "Budget Types", href: "/master-data/budget-types" },
            { name: "Currencies", href: "/master-data/currencies" },
            { name: "Envelope Types", href: "/master-data/envelope-types" },
            { name: "Funding Sources", href: "/master-data/funding-sources" },
            { name: "Org Structure", href: "/master-data/org-structure" },
            { name: "Employees", href: "/master-data/employees" },
            { name: "Geography", href: "/master-data/geography" },
        ],
    },
    {
        name: "Budget Requests",
        href: "/budget-requests",
        icon: FileText,
    },
    {
        name: "Approvals",
        href: "/approvals",
        icon: CheckSquare,
        badge: 5,
        children: [
            { name: "Approval Queue", href: "/approvals" },
            { name: "Approval Matrix", href: "/approvals/matrix" },
        ],
    },
    {
        name: "Monitoring",
        href: "/monitoring",
        icon: TrendingUp,
        children: [
            { name: "Budget Consumption", href: "/monitoring" },
            { name: "Alerts Center", href: "/monitoring/alerts" },
            { name: "Reforecast Manager", href: "/monitoring/reforecast" },
        ],
    },
    {
        name: "Analytics",
        href: "/analytics",
        icon: BarChart3,
        children: [
            { name: "Analytical Dashboard", href: "/analytics" },
            { name: "Executive Dashboard", href: "/analytics/executive" },
            { name: "Manager Dashboard", href: "/analytics/manager" },
        ],
    },
    {
        name: "Settings",
        href: "/settings",
        icon: Settings,
    },
]

interface MainLayoutProps {
    children: React.ReactNode
}

export function MainLayout({ children }: MainLayoutProps) {
    const pathname = usePathname()
    const [sidebarOpen, setSidebarOpen] = useState(true)
    const [expandedItems, setExpandedItems] = useState<string[]>([])

    const toggleExpanded = (name: string) => {
        setExpandedItems(prev =>
            prev.includes(name)
                ? prev.filter(item => item !== name)
                : [...prev, name]
        )
    }

    return (
        <div className="min-h-screen bg-background">
            {/* Sidebar */}
            <aside
                className={cn(
                    "fixed left-0 top-0 z-40 h-screen transition-transform",
                    sidebarOpen ? "w-64" : "w-20"
                )}
            >
                <div className="flex h-full flex-col border-r bg-card">
                    {/* Logo */}
                    <div className="flex h-16 items-center border-b px-6">
                        <div className="flex items-center gap-2">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                                <BarChart3 className="h-5 w-5" />
                            </div>
                            {sidebarOpen && (
                                <span className="text-lg font-bold">LightBudget</span>
                            )}
                        </div>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 space-y-1 overflow-y-auto p-4">
                        {navigation.map((item) => {
                            const isActive = pathname.startsWith(item.href)
                            const isExpanded = expandedItems.includes(item.name)
                            const hasChildren = item.children && item.children.length > 0

                            return (
                                <div key={item.name}>
                                    <Link
                                        href={item.href}
                                        className={cn(
                                            "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                                            isActive
                                                ? "bg-primary text-primary-foreground"
                                                : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                                            !sidebarOpen && "justify-center"
                                        )}
                                        onClick={(e) => {
                                            if (hasChildren) {
                                                e.preventDefault()
                                                toggleExpanded(item.name)
                                            }
                                        }}
                                    >
                                        <item.icon className="h-5 w-5 shrink-0" />
                                        {sidebarOpen && (
                                            <>
                                                <span className="flex-1">{item.name}</span>
                                                {item.badge && (
                                                    <Badge variant="destructive" className="ml-auto">
                                                        {item.badge}
                                                    </Badge>
                                                )}
                                                {hasChildren && (
                                                    <ChevronDown
                                                        className={cn(
                                                            "h-4 w-4 transition-transform",
                                                            isExpanded && "rotate-180"
                                                        )}
                                                    />
                                                )}
                                            </>
                                        )}
                                    </Link>

                                    {/* Submenu */}
                                    {hasChildren && isExpanded && sidebarOpen && (
                                        <div className="ml-4 mt-1 space-y-1 border-l pl-4">
                                            {item.children?.map((child) => (
                                                <Link
                                                    key={child.href}
                                                    href={child.href}
                                                    className={cn(
                                                        "block rounded-lg px-3 py-2 text-sm transition-colors",
                                                        pathname === child.href
                                                            ? "bg-accent text-accent-foreground font-medium"
                                                            : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                                                    )}
                                                >
                                                    {child.name}
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )
                        })}
                    </nav>

                    {/* Sidebar Toggle */}
                    <div className="border-t p-4">
                        <Button
                            variant="ghost"
                            size="icon"
                            className="w-full"
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                        >
                            <Menu className="h-5 w-5" />
                        </Button>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <div className={cn("transition-all", sidebarOpen ? "ml-64" : "ml-20")}>
                {/* Header */}
                <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-card px-6">
                    <div className="flex flex-1 items-center gap-4">
                        <div className="flex-1">
                            {/* Breadcrumbs will be added here */}
                        </div>

                        <div className="flex items-center gap-2">
                            {/* Notifications */}
                            <Button variant="ghost" size="icon" className="relative">
                                <Bell className="h-5 w-5" />
                                <span className="absolute right-1 top-1 flex h-2 w-2">
                                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75"></span>
                                    <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500"></span>
                                </span>
                            </Button>

                            {/* Theme Toggle */}
                            <ThemeToggle />

                            {/* User Menu */}
                            <Button variant="ghost" size="icon">
                                <User className="h-5 w-5" />
                            </Button>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="p-6">{children}</main>
            </div>
        </div>
    )
}
