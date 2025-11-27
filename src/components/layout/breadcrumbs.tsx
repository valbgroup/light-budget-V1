"use client"

import { usePathname } from "next/navigation"
import Link from "next/link"
import { ChevronRight, Home } from "lucide-react"
import { cn } from "@/lib/utils"

export function Breadcrumbs() {
    const pathname = usePathname()

    const paths = pathname.split("/").filter(Boolean)

    const breadcrumbs = [
        { name: "Home", href: "/" },
        ...paths.map((path, index) => ({
            name: path
                .split("-")
                .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                .join(" "),
            href: "/" + paths.slice(0, index + 1).join("/"),
        })),
    ]

    return (
        <nav className="flex items-center space-x-2 text-sm text-muted-foreground">
            {breadcrumbs.map((breadcrumb, index) => (
                <div key={breadcrumb.href} className="flex items-center">
                    {index > 0 && <ChevronRight className="mx-2 h-4 w-4" />}
                    {index === 0 ? (
                        <Link
                            href={breadcrumb.href}
                            className="flex items-center hover:text-foreground"
                        >
                            <Home className="h-4 w-4" />
                        </Link>
                    ) : index === breadcrumbs.length - 1 ? (
                        <span className="font-medium text-foreground">
                            {breadcrumb.name}
                        </span>
                    ) : (
                        <Link
                            href={breadcrumb.href}
                            className="hover:text-foreground"
                        >
                            {breadcrumb.name}
                        </Link>
                    )}
                </div>
            ))}
        </nav>
    )
}
