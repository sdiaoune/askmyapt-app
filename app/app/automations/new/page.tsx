"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { useToast } from "@/hooks/use-toast"
import { ArrowLeft, Play, Save } from "lucide-react"

export default function NewAutomationPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [currentStep, setCurrentStep] = useState(1)
  const [simulationLog, setSimulationLog] = useState<string[]>([])

  const [automation, setAutomation] = useState({
    name: "",
    trigger: "",
    conditions: {
      channels: [] as string[],
      timeWindow: "",
      keywords: "",
    },
    actions: {
      type: "",
      template: "",
      assignTo: "",
      tags: "",
    },
  })

  const steps = [
    { id: 1, title: "Trigger", description: "When should this automation run?" },
    { id: 2, title: "Conditions", description: "What conditions must be met?" },
    { id: 3, title: "Actions", description: "What should happen?" },
  ]

  const handleChannelToggle = (channel: string) => {
    const channels = automation.conditions.channels.includes(channel)
      ? automation.conditions.channels.filter((c) => c !== channel)
      : [...automation.conditions.channels, channel]

    setAutomation({
      ...automation,
      conditions: { ...automation.conditions, channels },
    })
  }

  const handleTest = () => {
    const logs = [
      "🔍 Checking trigger conditions...",
      `✅ Trigger: ${automation.trigger}`,
      `🎯 Conditions: ${automation.conditions.channels.join(", ") || "Any channel"}`,
      `⚡ Action: ${automation.actions.type}`,
      "✅ Automation would execute successfully",
      "📊 Estimated execution time: 0.5 seconds",
    ]

    setSimulationLog([])
    logs.forEach((log, index) => {
      setTimeout(() => {
        setSimulationLog((prev) => [...prev, log])
      }, index * 500)
    })

    toast({
      title: "Test completed",
      description: "Automation simulation ran successfully",
    })
  }

  const handleSave = () => {
    if (!automation.name || !automation.trigger || !automation.actions.type) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      })
      return
    }

    toast({
      title: "Automation created",
      description: "Your new automation has been saved successfully",
    })
    router.push("/app/automations")
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Automation Name</Label>
              <Input
                id="name"
                value={automation.name}
                onChange={(e) => setAutomation({ ...automation, name: e.target.value })}
                placeholder="e.g., Welcome new leads"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="trigger">Trigger</Label>
              <Select
                value={automation.trigger}
                onValueChange={(value) => setAutomation({ ...automation, trigger: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select trigger" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="new-conversation">New Conversation</SelectItem>
                  <SelectItem value="keyword-match">Keyword Match</SelectItem>
                  <SelectItem value="after-hours">After Hours</SelectItem>
                  <SelectItem value="no-response">No Response in 24h</SelectItem>
                  <SelectItem value="lead-created">New Lead Created</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {automation.trigger === "keyword-match" && (
              <div className="space-y-2">
                <Label htmlFor="keywords">Keywords</Label>
                <Input
                  id="keywords"
                  value={automation.conditions.keywords}
                  onChange={(e) =>
                    setAutomation({
                      ...automation,
                      conditions: { ...automation.conditions, keywords: e.target.value },
                    })
                  }
                  placeholder="tour, visit, schedule"
                />
              </div>
            )}
          </div>
        )

      case 2:
        return (
          <div className="space-y-4">
            <div className="space-y-3">
              <Label>Channels</Label>
              <div className="grid grid-cols-2 gap-3">
                {["Email", "WhatsApp", "SMS", "Web Chat"].map((channel) => (
                  <div key={channel} className="flex items-center space-x-2">
                    <Checkbox
                      id={channel}
                      checked={automation.conditions.channels.includes(channel)}
                      onCheckedChange={() => handleChannelToggle(channel)}
                    />
                    <Label htmlFor={channel}>{channel}</Label>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="timeWindow">Time Window</Label>
              <Select
                value={automation.conditions.timeWindow}
                onValueChange={(value) =>
                  setAutomation({
                    ...automation,
                    conditions: { ...automation.conditions, timeWindow: value },
                  })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select time window" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="business-hours">Business Hours Only</SelectItem>
                  <SelectItem value="after-hours">After Hours Only</SelectItem>
                  <SelectItem value="weekdays">Weekdays Only</SelectItem>
                  <SelectItem value="weekends">Weekends Only</SelectItem>
                  <SelectItem value="always">Always</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="actionType">Action Type</Label>
              <Select
                value={automation.actions.type}
                onValueChange={(value) =>
                  setAutomation({ ...automation, actions: { ...automation.actions, type: value } })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select action" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="send-template">Send Template</SelectItem>
                  <SelectItem value="assign">Assign to Agent</SelectItem>
                  <SelectItem value="add-tag">Add Tag</SelectItem>
                  <SelectItem value="create-task">Create Task</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {automation.actions.type === "send-template" && (
              <div className="space-y-2">
                <Label htmlFor="template">Message Template</Label>
                <Textarea
                  id="template"
                  value={automation.actions.template}
                  onChange={(e) =>
                    setAutomation({ ...automation, actions: { ...automation.actions, template: e.target.value } })
                  }
                  placeholder="Hi! Thanks for your interest. We'll get back to you shortly."
                  rows={4}
                />
              </div>
            )}
            {automation.actions.type === "assign" && (
              <div className="space-y-2">
                <Label htmlFor="assignTo">Assign To</Label>
                <Select
                  value={automation.actions.assignTo}
                  onValueChange={(value) =>
                    setAutomation({ ...automation, actions: { ...automation.actions, assignTo: value } })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select agent" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="soya">Soya</SelectItem>
                    <SelectItem value="john">John</SelectItem>
                    <SelectItem value="leasing-team">Leasing Team</SelectItem>
                    <SelectItem value="maintenance-team">Maintenance Team</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}
            {automation.actions.type === "add-tag" && (
              <div className="space-y-2">
                <Label htmlFor="tags">Tags</Label>
                <Input
                  id="tags"
                  value={automation.actions.tags}
                  onChange={(e) =>
                    setAutomation({ ...automation, actions: { ...automation.actions, tags: e.target.value } })
                  }
                  placeholder="urgent, tour-request, follow-up"
                />
              </div>
            )}
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <Button variant="ghost" onClick={() => router.push("/app/automations")}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Automations
        </Button>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleTest}>
            <Play className="h-4 w-4 mr-2" />
            Test
          </Button>
          <Button onClick={handleSave}>
            <Save className="h-4 w-4 mr-2" />
            Save Automation
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Create New Automation</CardTitle>
              <CardDescription>Build a custom automation for your property management workflow</CardDescription>
            </CardHeader>
            <CardContent>
              {/* Progress Steps */}
              <div className="flex items-center justify-between mb-8">
                {steps.map((step, index) => (
                  <div key={step.id} className="flex items-center">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                        currentStep >= step.id ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {step.id}
                    </div>
                    <div className="ml-3">
                      <p
                        className={`text-sm font-medium ${currentStep >= step.id ? "text-foreground" : "text-muted-foreground"}`}
                      >
                        {step.title}
                      </p>
                      <p className="text-xs text-muted-foreground">{step.description}</p>
                    </div>
                    {index < steps.length - 1 && (
                      <div className={`w-12 h-px mx-4 ${currentStep > step.id ? "bg-primary" : "bg-muted"}`} />
                    )}
                  </div>
                ))}
              </div>

              {/* Step Content */}
              <div className="mb-8">{renderStep()}</div>

              {/* Navigation */}
              <div className="flex justify-between">
                <Button
                  variant="outline"
                  onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
                  disabled={currentStep === 1}
                >
                  Previous
                </Button>
                <Button onClick={() => setCurrentStep(Math.min(3, currentStep + 1))} disabled={currentStep === 3}>
                  Next
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Simulation Panel */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Test Simulation</CardTitle>
              <CardDescription>See how your automation will work</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 min-h-48">
                {simulationLog.length === 0 ? (
                  <p className="text-sm text-muted-foreground">Click "Test" to simulate your automation</p>
                ) : (
                  simulationLog.map((log, index) => (
                    <div key={index} className="text-sm font-mono bg-muted p-2 rounded">
                      {log}
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
