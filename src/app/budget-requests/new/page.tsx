"use client"

import { useState } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { useRouter } from "next/navigation"
import { mockBudgetTypes, mockCurrencies, mockEnvelopeTypes, mockEmployees, mockOrgStructure } from "@/lib/mock-data"
import { ArrowLeft, Save, Send } from "lucide-react"

export default function NewBudgetRequestPage() {
    const router = useRouter()
    const [activeTab, setActiveTab] = useState("general")
    const [selectedBudgetType, setSelectedBudgetType] = useState("")
    const [selectedCurrency, setSelectedCurrency] = useState("")
    const [selectedEnvelope, setSelectedEnvelope] = useState("")
    const [selectedRequestor, setSelectedRequestor] = useState("")
    const [selectedOrgUnit, setSelectedOrgUnit] = useState("")

    const handleSaveDraft = () => {
        alert("Budget request saved as draft")
        router.push("/budget-requests")
    }

    const handleSubmit = () => {
        alert("Budget request submitted for approval")
        router.push("/budget-requests")
    }

    return (
        <MainLayout>
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Button variant="ghost" size="icon" onClick={() => router.back()}>
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight">New Budget Request</h1>
                            <p className="text-muted-foreground">
                                Create a new budget request for approval
                            </p>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <Button variant="outline" onClick={handleSaveDraft}>
                            <Save className="mr-2 h-4 w-4" />
                            Save Draft
                        </Button>
                        <Button onClick={handleSubmit}>
                            <Send className="mr-2 h-4 w-4" />
                            Submit for Approval
                        </Button>
                    </div>
                </div>

                <Tabs value={activeTab} onValueChange={setActiveTab}>
                    <TabsList className="grid w-full grid-cols-4">
                        <TabsTrigger value="general">General Info</TabsTrigger>
                        <TabsTrigger value="business-case">Business Case</TabsTrigger>
                        <TabsTrigger value="breakdown">Budget Breakdown</TabsTrigger>
                        <TabsTrigger value="attachments">Attachments</TabsTrigger>
                    </TabsList>

                    <TabsContent value="general" className="space-y-4">
                        <Card>
                            <CardHeader>
                                <CardTitle>General Information</CardTitle>
                                <CardDescription>
                                    Basic information about the budget request
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid gap-4 md:grid-cols-2">
                                    <div className="grid gap-2">
                                        <Label htmlFor="title">Title *</Label>
                                        <Input
                                            id="title"
                                            placeholder="e.g., Q1 Marketing Campaign"
                                            required
                                        />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="fiscalYear">Fiscal Year *</Label>
                                        <Input
                                            id="fiscalYear"
                                            type="number"
                                            placeholder="2024"
                                            defaultValue={new Date().getFullYear()}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="description">Description</Label>
                                    <Textarea
                                        id="description"
                                        placeholder="Describe the purpose of this budget request..."
                                        rows={3}
                                    />
                                </div>

                                <div className="grid gap-4 md:grid-cols-2">
                                    <div className="grid gap-2">
                                        <Label htmlFor="budgetType">Budget Type *</Label>
                                        <Select value={selectedBudgetType} onValueChange={setSelectedBudgetType}>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select budget type" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {mockBudgetTypes.map((type) => (
                                                    <SelectItem key={type.id} value={type.id}>
                                                        {type.name}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="envelopeType">Envelope Type</Label>
                                        <Select value={selectedEnvelope} onValueChange={setSelectedEnvelope}>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select envelope type" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {mockEnvelopeTypes.map((type) => (
                                                    <SelectItem key={type.id} value={type.id}>
                                                        {type.name}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>

                                <div className="grid gap-4 md:grid-cols-2">
                                    <div className="grid gap-2">
                                        <Label htmlFor="totalAmount">Total Amount *</Label>
                                        <Input
                                            id="totalAmount"
                                            type="number"
                                            step="0.01"
                                            placeholder="0.00"
                                            required
                                        />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="currency">Currency *</Label>
                                        <Select value={selectedCurrency} onValueChange={setSelectedCurrency}>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select currency" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {mockCurrencies.map((currency) => (
                                                    <SelectItem key={currency.id} value={currency.id}>
                                                        {currency.code} - {currency.name}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>

                                <div className="grid gap-4 md:grid-cols-2">
                                    <div className="grid gap-2">
                                        <Label htmlFor="requestor">Requestor *</Label>
                                        <Select value={selectedRequestor} onValueChange={setSelectedRequestor}>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select requestor" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {mockEmployees.map((emp) => (
                                                    <SelectItem key={emp.id} value={emp.id}>
                                                        {emp.firstName} {emp.lastName}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="orgUnit">Organization Unit *</Label>
                                        <Select value={selectedOrgUnit} onValueChange={setSelectedOrgUnit}>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select org unit" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {mockOrgStructure.map((unit) => (
                                                    <SelectItem key={unit.id} value={unit.id}>
                                                        {unit.name}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="priority">Priority *</Label>
                                    <Select defaultValue="MEDIUM">
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="LOW">Low</SelectItem>
                                            <SelectItem value="MEDIUM">Medium</SelectItem>
                                            <SelectItem value="HIGH">High</SelectItem>
                                            <SelectItem value="URGENT">Urgent</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="business-case" className="space-y-4">
                        <Card>
                            <CardHeader>
                                <CardTitle>Business Case</CardTitle>
                                <CardDescription>
                                    Justify the budget request with business case details
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="objective">Objective *</Label>
                                    <Textarea
                                        id="objective"
                                        placeholder="What is the main objective of this budget request?"
                                        rows={3}
                                    />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="justification">Justification *</Label>
                                    <Textarea
                                        id="justification"
                                        placeholder="Why is this budget necessary?"
                                        rows={3}
                                    />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="expectedOutcomes">Expected Outcomes *</Label>
                                    <Textarea
                                        id="expectedOutcomes"
                                        placeholder="What are the expected outcomes and benefits?"
                                        rows={3}
                                    />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="riskAssessment">Risk Assessment</Label>
                                    <Textarea
                                        id="riskAssessment"
                                        placeholder="What are the potential risks?"
                                        rows={3}
                                    />
                                </div>

                                <div className="grid gap-4 md:grid-cols-2">
                                    <div className="grid gap-2">
                                        <Label htmlFor="strategicAlignment">Strategic Alignment (1-10)</Label>
                                        <Input
                                            id="strategicAlignment"
                                            type="number"
                                            min="1"
                                            max="10"
                                            defaultValue="5"
                                        />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="urgency">Urgency (1-10)</Label>
                                        <Input
                                            id="urgency"
                                            type="number"
                                            min="1"
                                            max="10"
                                            defaultValue="5"
                                        />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="impactScore">Impact Score (1-10)</Label>
                                        <Input
                                            id="impactScore"
                                            type="number"
                                            min="1"
                                            max="10"
                                            defaultValue="5"
                                        />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="feasibilityScore">Feasibility Score (1-10)</Label>
                                        <Input
                                            id="feasibilityScore"
                                            type="number"
                                            min="1"
                                            max="10"
                                            defaultValue="5"
                                        />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="breakdown" className="space-y-4">
                        <Card>
                            <CardHeader>
                                <CardTitle>Budget Breakdown</CardTitle>
                                <CardDescription>
                                    Break down the budget into categories and time periods
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="text-center py-12 text-muted-foreground">
                                    <p>Budget breakdown table will be implemented here</p>
                                    <p className="text-sm mt-2">Add line items with categories, amounts, and quarters</p>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="attachments" className="space-y-4">
                        <Card>
                            <CardHeader>
                                <CardTitle>Attachments</CardTitle>
                                <CardDescription>
                                    Upload supporting documents for this budget request
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="text-center py-12 text-muted-foreground">
                                    <p>File upload component will be implemented here</p>
                                    <p className="text-sm mt-2">Support for PDF, Excel, Word documents</p>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </div>
        </MainLayout>
    )
}
