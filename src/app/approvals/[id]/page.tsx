"use client"

import { useState } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { useRouter } from "next/navigation"
import { mockApprovalQueue, mockApprovalHistory } from "@/lib/mock-approvals"
import { ArrowLeft, CheckCircle, XCircle, Edit, Send, Clock } from "lucide-react"
import { Progress } from "@/components/ui/progress"

export default function ApprovalDetailPage({ params }: { params: { id: string } }) {
    const router = useRouter()
    const [actionDialog, setActionDialog] = useState<"approve" | "reject" | "revise" | null>(null)
    const [comments, setComments] = useState("")

    const approval = mockApprovalQueue.find(a => a.id === params.id)
    const history = mockApprovalHistory.filter(h => h.approvalId === params.id)

    if (!approval) {
        return (
            <MainLayout>
                <div className="text-center py-12">
                    <p className="text-muted-foreground">Approval not found</p>
                </div>
            </MainLayout>
        )
    }

    const handleAction = (action: "approve" | "reject" | "revise") => {
        setActionDialog(action)
    }

    const submitAction = () => {
        alert(`Action: ${actionDialog}\nComments: ${comments}`)
        setActionDialog(null)
        setComments("")
        router.push("/approvals")
    }

    const workflowSteps = [
        { level: 1, role: "Department Manager", approver: "Sarah Johnson", status: "APPROVED", date: "2024-01-16" },
        { level: 2, role: "Finance Director", approver: "Michael Chen", status: "PENDING", date: null },
        { level: 3, role: "CFO", approver: "David Lee", status: "WAITING", date: null },
    ]

    return (
        <MainLayout>
            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Button variant="ghost" size="icon" onClick={() => router.back()}>
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight">{approval.title}</h1>
                            <p className="text-muted-foreground">
                                {approval.requestNumber} • Submitted by {approval.requestor}
                            </p>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        {approval.status === "PENDING" && (
                            <>
                                <Button variant="outline" onClick={() => handleAction("revise")}>
                                    <Edit className="mr-2 h-4 w-4" />
                                    Request Changes
                                </Button>
                                <Button variant="destructive" onClick={() => handleAction("reject")}>
                                    <XCircle className="mr-2 h-4 w-4" />
                                    Reject
                                </Button>
                                <Button onClick={() => handleAction("approve")}>
                                    <CheckCircle className="mr-2 h-4 w-4" />
                                    Approve
                                </Button>
                            </>
                        )}
                    </div>
                </div>

                <Tabs defaultValue="overview" className="space-y-4">
                    <TabsList>
                        <TabsTrigger value="overview">Overview</TabsTrigger>
                        <TabsTrigger value="workflow">Workflow</TabsTrigger>
                        <TabsTrigger value="history">History</TabsTrigger>
                        <TabsTrigger value="details">Request Details</TabsTrigger>
                    </TabsList>

                    {/* Overview Tab */}
                    <TabsContent value="overview" className="space-y-4">
                        <div className="grid gap-4 md:grid-cols-3">
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-sm font-medium">Amount</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">
                                        {approval.currency} {approval.amount.toLocaleString()}
                                    </div>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-sm font-medium">Status</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <Badge
                                        variant={
                                            approval.status === "APPROVED"
                                                ? "success"
                                                : approval.status === "PENDING"
                                                    ? "warning"
                                                    : "destructive"
                                        }
                                        className="text-lg"
                                    >
                                        {approval.status}
                                    </Badge>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-sm font-medium">Priority</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <Badge
                                        variant={
                                            approval.priority === "URGENT"
                                                ? "destructive"
                                                : approval.priority === "HIGH"
                                                    ? "warning"
                                                    : "secondary"
                                        }
                                        className="text-lg"
                                    >
                                        {approval.priority}
                                    </Badge>
                                </CardContent>
                            </Card>
                        </div>

                        <Card>
                            <CardHeader>
                                <CardTitle>Request Summary</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid gap-4 md:grid-cols-2">
                                    <div>
                                        <p className="text-sm text-muted-foreground">Budget Type</p>
                                        <p className="font-medium">{approval.budgetType}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-muted-foreground">Organization Unit</p>
                                        <p className="font-medium">{approval.orgUnit}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-muted-foreground">Submitted Date</p>
                                        <p className="font-medium">
                                            {new Date(approval.submittedAt).toLocaleDateString()}
                                        </p>
                                    </div>
                                    {approval.dueDate && (
                                        <div>
                                            <p className="text-sm text-muted-foreground">Due Date</p>
                                            <p className="font-medium flex items-center gap-2">
                                                <Clock className="h-4 w-4" />
                                                {new Date(approval.dueDate).toLocaleDateString()}
                                            </p>
                                        </div>
                                    )}
                                </div>

                                <div>
                                    <p className="text-sm text-muted-foreground mb-2">Approval Progress</p>
                                    <div className="space-y-2">
                                        <div className="flex items-center justify-between text-sm">
                                            <span>Level {approval.currentLevel} of {approval.totalLevels}</span>
                                            <span>{Math.round((approval.currentLevel / approval.totalLevels) * 100)}%</span>
                                        </div>
                                        <Progress value={(approval.currentLevel / approval.totalLevels) * 100} />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* Workflow Tab */}
                    <TabsContent value="workflow" className="space-y-4">
                        <Card>
                            <CardHeader>
                                <CardTitle>Approval Workflow</CardTitle>
                                <CardDescription>
                                    Multi-level approval process for this request
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {workflowSteps.map((step, index) => (
                                        <div key={step.level} className="flex items-start gap-4">
                                            <div className="flex flex-col items-center">
                                                <div
                                                    className={`flex h-10 w-10 items-center justify-center rounded-full border-2 ${step.status === "APPROVED"
                                                            ? "border-green-600 bg-green-100 text-green-600"
                                                            : step.status === "PENDING"
                                                                ? "border-yellow-600 bg-yellow-100 text-yellow-600"
                                                                : "border-gray-300 bg-gray-100 text-gray-400"
                                                        }`}
                                                >
                                                    {step.status === "APPROVED" ? (
                                                        <CheckCircle className="h-5 w-5" />
                                                    ) : (
                                                        <span className="font-bold">{step.level}</span>
                                                    )}
                                                </div>
                                                {index < workflowSteps.length - 1 && (
                                                    <div className="h-12 w-0.5 bg-gray-300" />
                                                )}
                                            </div>
                                            <div className="flex-1 pb-8">
                                                <div className="flex items-center justify-between">
                                                    <div>
                                                        <p className="font-medium">{step.role}</p>
                                                        <p className="text-sm text-muted-foreground">{step.approver}</p>
                                                    </div>
                                                    <Badge
                                                        variant={
                                                            step.status === "APPROVED"
                                                                ? "success"
                                                                : step.status === "PENDING"
                                                                    ? "warning"
                                                                    : "secondary"
                                                        }
                                                    >
                                                        {step.status}
                                                    </Badge>
                                                </div>
                                                {step.date && (
                                                    <p className="text-xs text-muted-foreground mt-1">
                                                        {new Date(step.date).toLocaleString()}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* History Tab */}
                    <TabsContent value="history" className="space-y-4">
                        <Card>
                            <CardHeader>
                                <CardTitle>Approval History</CardTitle>
                                <CardDescription>
                                    Complete audit trail of all approval actions
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {history.map((item) => (
                                        <div key={item.id} className="border-l-2 border-primary pl-4 pb-4">
                                            <div className="flex items-start justify-between">
                                                <div>
                                                    <p className="font-medium">{item.approver}</p>
                                                    <p className="text-sm text-muted-foreground">Level {item.level}</p>
                                                </div>
                                                <Badge
                                                    variant={
                                                        item.action === "APPROVED"
                                                            ? "success"
                                                            : item.action === "REJECTED"
                                                                ? "destructive"
                                                                : "warning"
                                                    }
                                                >
                                                    {item.action}
                                                </Badge>
                                            </div>
                                            {item.comments && (
                                                <p className="text-sm mt-2 text-muted-foreground">{item.comments}</p>
                                            )}
                                            {item.timestamp && (
                                                <p className="text-xs text-muted-foreground mt-1">
                                                    {new Date(item.timestamp).toLocaleString()}
                                                </p>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* Details Tab */}
                    <TabsContent value="details" className="space-y-4">
                        <Card>
                            <CardHeader>
                                <CardTitle>Request Details</CardTitle>
                                <CardDescription>
                                    Full budget request information
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="text-center py-12 text-muted-foreground">
                                    <p>Detailed budget request information will be displayed here</p>
                                    <p className="text-sm mt-2">Including business case, breakdown, and attachments</p>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>

                {/* Action Dialogs */}
                <Dialog open={actionDialog !== null} onOpenChange={() => setActionDialog(null)}>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>
                                {actionDialog === "approve" && "Approve Budget Request"}
                                {actionDialog === "reject" && "Reject Budget Request"}
                                {actionDialog === "revise" && "Request Changes"}
                            </DialogTitle>
                            <DialogDescription>
                                {actionDialog === "approve" && "Confirm approval of this budget request"}
                                {actionDialog === "reject" && "Provide reason for rejection"}
                                {actionDialog === "revise" && "Specify required changes"}
                            </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                            <div className="space-y-2">
                                <Label htmlFor="comments">Comments {actionDialog !== "approve" && "*"}</Label>
                                <Textarea
                                    id="comments"
                                    value={comments}
                                    onChange={(e) => setComments(e.target.value)}
                                    placeholder={
                                        actionDialog === "approve"
                                            ? "Optional comments..."
                                            : "Please provide detailed comments..."
                                    }
                                    rows={4}
                                />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button variant="outline" onClick={() => setActionDialog(null)}>
                                Cancel
                            </Button>
                            <Button
                                variant={actionDialog === "reject" ? "destructive" : "default"}
                                onClick={submitAction}
                            >
                                <Send className="mr-2 h-4 w-4" />
                                Submit
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>
        </MainLayout>
    )
}
