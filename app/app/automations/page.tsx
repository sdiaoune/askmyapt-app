"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useToast } from "@/hooks/use-toast"
import { Plus, Zap, MessageSquare, Clock, Target } from "lucide-react"
import Link from "next/link"

// Mock data for automations
const mockAutomations = {
  autoReplies: [
    {
      id: "au1",
      name: "After-hours auto-reply",
      trigger: "After-hours",
      enabled: true,
      lastRun: "2 hours ago",
      description: "Automatic response when messages are received outside business hours",
    },
    {
      id: "au2",
      name: "Tour keyword route to Leasing",
      trigger: "Keyword: tour",
      enabled: false,
      lastRun: "Never",
      description: "Routes messages containing 'tour' keywords to leasing team",
    },
    {
      id: "au3",
      name: "Welcome new leads",
      trigger: "New conversation",
      enabled: true,
      lastRun: "1 hour ago",
      description: "Sends welcome message to new leads automatically",
    },
  ],
  workflows: [
    {
      id: "w1",
      name: "Lead qualification workflow",
      trigger: "New lead created",
      enabled: true,
      lastRun: "30 minutes ago",
      description: "Automatically qualifies leads based on responses and assigns to agents",
    },
    {
      id: "w2",
      name: "Follow-up sequence",
      trigger: "No response in 24h",
      enabled: true,
      lastRun: "4 hours ago",
      description: "Sends follow-up messages to unresponsive leads",
    },
    {
      id: "w3",
      name: "Lease renewal reminder",
      trigger: "60 days before expiry",
      enabled: false,
      lastRun: "1 week ago",
      description: "Reminds tenants about upcoming lease renewals",
    },
  ],
  faqIntents: [
    {
      id: "f1",
      name: "Parking information",
      trigger: "Parking keywords",
      enabled: true,
      lastRun: "1 hour ago",
      description: "Provides parking information and rules automatically",
    },
    {
      id: "f2",
      name: "Pet policy questions",
      trigger: "Pet-related keywords",
      enabled: true,
      lastRun: "3 hours ago",
      description: "Answers common pet policy questions",
    },
    {
      id: "f3",
      name: "Maintenance requests",
      trigger: "Maintenance keywords",
      enabled: false,
      lastRun: "2 days ago",
      description: "Guides users through maintenance request process",
    },
  ],
}

export default function AutomationsPage() {
  const [automations, setAutomations] = useState(mockAutomations)
  const { toast } = useToast()

  const handleToggle = (type: keyof typeof automations, id: string) => {
    setAutomations((prev) => ({
      ...prev,
      [type]: prev[type].map((item) => (item.id === id ? { ...item, enabled: !item.enabled } : item)),
    }))

    const automation = automations[type].find((item) => item.id === id)
    toast({
      title: `Automation ${automation?.enabled ? "disabled" : "enabled"}`,
      description: `${automation?.name} has been ${automation?.enabled ? "disabled" : "enabled"}`,
    })
  }

  const AutomationCard = ({
    automation,
    type,
  }: {
    automation: (typeof automations.autoReplies)[0]
    type: keyof typeof automations
  }) => (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg">{automation.name}</CardTitle>
            <CardDescription className="mt-1">{automation.description}</CardDescription>
          </div>
          <Switch
            checked={automation.enabled}
            onCheckedChange={() => handleToggle(type, automation.id)}
            className="ml-4"
          />
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 text-muted-foreground">
              <Target className="h-4 w-4" />
              {automation.trigger}
            </div>
            <div className="flex items-center gap-1 text-muted-foreground">
              <Clock className="h-4 w-4" />
              Last run: {automation.lastRun}
            </div>
          </div>
          <Badge variant={automation.enabled ? "default" : "secondary"}>
            {automation.enabled ? "Active" : "Inactive"}
          </Badge>
        </div>
      </CardContent>
    </Card>
  )

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Automations</h1>
          <p className="text-muted-foreground">Automate your property management workflows</p>
        </div>
        <Link href="/app/automations/new">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            New Automation
          </Button>
        </Link>
      </div>

      <Tabs defaultValue="auto-replies" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="auto-replies" className="flex items-center gap-2">
            <MessageSquare className="h-4 w-4" />
            Auto-Replies
          </TabsTrigger>
          <TabsTrigger value="workflows" className="flex items-center gap-2">
            <Zap className="h-4 w-4" />
            Workflows
          </TabsTrigger>
          <TabsTrigger value="faq-intents" className="flex items-center gap-2">
            <Target className="h-4 w-4" />
            FAQ Intents
          </TabsTrigger>
        </TabsList>

        <TabsContent value="auto-replies" className="space-y-4">
          <div className="grid gap-4">
            {automations.autoReplies.map((automation) => (
              <AutomationCard key={automation.id} automation={automation} type="autoReplies" />
            ))}
          </div>
          {automations.autoReplies.length === 0 && (
            <div className="text-center py-12">
              <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No auto-replies configured</h3>
              <p className="text-muted-foreground mb-4">Create your first auto-reply to get started</p>
              <Link href="/app/automations/new">
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Auto-Reply
                </Button>
              </Link>
            </div>
          )}
        </TabsContent>

        <TabsContent value="workflows" className="space-y-4">
          <div className="grid gap-4">
            {automations.workflows.map((automation) => (
              <AutomationCard key={automation.id} automation={automation} type="workflows" />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="faq-intents" className="space-y-4">
          <div className="grid gap-4">
            {automations.faqIntents.map((automation) => (
              <AutomationCard key={automation.id} automation={automation} type="faqIntents" />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
