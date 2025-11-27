"use client"

import { useState } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DataTable, Column } from "@/components/ui/data-table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { mockReforecasts } from "@/lib/mock-monitoring"
import { TrendingUp, TrendingDown, Send } from "lucide-react"

export default function ReforecastManagerPage() {
    const [reforecasts, setReforecasts] = useState(mockReforecasts)
    const [isDialogOpen, setIsDialogOpen] = useState(false)
    const [selectedEnvelope, setSelectedEnvelope] = useState<string>("")

    const columns: Column<typeof reforecasts[0]>[] = [
        {
            key: "envelope",
            label: "Envelope",
        },
        {
            key: "originalBudget",
            label: "Original Budget",
            render: (value) => `$${value.toLocaleString()}`,
        },
        {
            key: "currentForecast",
            label: "Current Forecast",
            render: (value) => `$${value.toLocaleString()}`,
        },
        {
            key: "proposedForecast",
            label: "Proposed Forecast",
            render: (value) => `$${value.toLocaleString()}`,
        },
        {
            key: "variance",
            label: "Variance",
            render: (value, row) => (
                <div className={`flex items-center gap-1 ${value >= 0 ? 'text-red-600' : 'text-green-600'}`}>
                    {value >= 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                    <span>${Math.abs(value).toLocaleString()}</span>
                    <span className="text-xs">({row.variancePercent.toFixed(1)}%)</span>
                </div>
            ),
        },
        {
            key: "status",
            label: "Status",
            render: (value) => (
                <Badge variant={
                    value === "APPROVED" ? "success" :
                        value === "REJECTED" ? "destructive" :
                            "warning"
                }>
                    {value}
                </Badge>
            ),
        },
        {
            key: "requestedBy",
            label: "Requested By",
        },
    ]

    const handleNewReforecast = () => {
        setIsDialogOpen(true)
    }

    const submitReforecast = () => {
        alert("Reforecast request submitted")
        setIsDialogOpen(false)
    }

    return (
        <MainLayout>
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Reforecast Manager</h1>
                        <p className="text-muted-foreground">
                            Submit and track budget reforecast requests
                        </p>
                    </div>
                    <Button onClick={handleNewReforecast}>
                        <Send className="mr-2 h-4 w-4" />
                        New Reforecast
                    </Button>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Reforecast Requests</CardTitle>
                        <CardDescription>
                            Track all budget reforecast submissions
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <DataTable
                            data={reforecasts}
                            columns={columns}
                            searchPlaceholder="Search reforecasts..."
                        />
                    </CardContent>
                </Card>

                {/* Reforecast Details */}
                {reforecasts.map((reforecast) => (
                    <Card key={reforecast.id}>
                        <CardHeader>
                            <div className="flex items-start justify-between">
                                <div>
                                    <CardTitle>{reforecast.envelope}</CardTitle>
                                    <CardDescription className="mt-1">
                                        Requested by {reforecast.requestedBy} on{" "}
                                        {new Date(reforecast.requestedAt).toLocaleDateString()}
                                    </CardDescription>
                                </div>
                                <Badge variant={
                                    reforecast.status === "APPROVED" ? "success" :
                                        reforecast.status === "REJECTED" ? "destructive" :
                                            "warning"
                                }>
                                    {reforecast.status}
                                </Badge>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid gap-4 md:grid-cols-4">
                                <div>
                                    <p className="text-sm text-muted-foreground">Original Budget</p>
                                    <p className="text-lg font-bold">${reforecast.originalBudget.toLocaleString()}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Current Forecast</p>
                                    <p className="text-lg font-bold">${reforecast.currentForecast.toLocaleString()}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Proposed Forecast</p>
                                    <p className="text-lg font-bold text-primary">${reforecast.proposedForecast.toLocaleString()}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Variance</p>
                                    <p className={`text-lg font-bold ${reforecast.variance >= 0 ? 'text-red-600' : 'text-green-600'}`}>
                                        ${Math.abs(reforecast.variance).toLocaleString()} ({reforecast.variancePercent.toFixed(1)}%)
                                    </p>
                                </div>
                            </div>

                            <div>
                                <p className="text-sm font-medium mb-1">Justification</p>
                                <p className="text-sm text-muted-foreground">{reforecast.reason}</p>
                            </div>

                            {reforecast.approvedAt && (
                                <p className="text-xs text-muted-foreground">
                                    Approved on {new Date(reforecast.approvedAt).toLocaleString()}
                                </p>
                            )}
                        </CardContent>
                    </Card>
                ))}

                {/* New Reforecast Dialog */}
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogContent className="sm:max-w-[600px]">
                        <DialogHeader>
                            <DialogTitle>Submit Reforecast Request</DialogTitle>
                            <DialogDescription>
                                Request a budget reforecast with justification
                            </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid gap-2">
                                <Label htmlFor="envelope">Envelope *</Label>
                                <Input
                                    id="envelope"
                                    placeholder="Select envelope"
                                    value={selectedEnvelope}
                                    onChange={(e) => setSelectedEnvelope(e.target.value)}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="currentForecast">Current Forecast *</Label>
                                    <Input
                                        id="currentForecast"
                                        type="number"
                                        placeholder="0"
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="proposedForecast">Proposed Forecast *</Label>
                                    <Input
                                        id="proposedForecast"
                                        type="number"
                                        placeholder="0"
                                    />
                                </div>
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="reason">Justification *</Label>
                                <Textarea
                                    id="reason"
                                    placeholder="Explain the reason for this reforecast..."
                                    rows={4}
                                />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                                Cancel
                            </Button>
                            <Button onClick={submitReforecast}>
                                <Send className="mr-2 h-4 w-4" />
                                Submit Request
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>
        </MainLayout>
    )
}
