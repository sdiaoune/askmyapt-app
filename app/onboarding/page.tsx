"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { MessageSquare, Users, BookOpen, Zap, BarChart3, Mail, Phone, Globe, MessageCircle } from "lucide-react"

const steps = [
  { id: 1, title: "Company Info", description: "Tell us about your business" },
  { id: 2, title: "Choose Modules", description: "Select the features you need" },
  { id: 3, title: "Connect Channels", description: "Set up your communication channels" },
]

const modules = [
  { id: "conversations", name: "Conversations", description: "Manage customer communications", icon: MessageSquare },
  { id: "leads", name: "Leads", description: "Track and convert prospects", icon: Users },
  { id: "knowledge", name: "Knowledge Base", description: "Organize information and FAQs", icon: BookOpen },
  { id: "automations", name: "Automations", description: "Automate responses and workflows", icon: Zap },
  { id: "analytics", name: "Analytics", description: "Track performance and insights", icon: BarChart3 },
]

const channels = [
  { id: "email", name: "Email", description: "Connect your email accounts", icon: Mail, color: "bg-blue-500" },
  {
    id: "whatsapp",
    name: "WhatsApp",
    description: "WhatsApp Business integration",
    icon: MessageCircle,
    color: "bg-green-500",
  },
  { id: "sms", name: "SMS", description: "Text message communications", icon: Phone, color: "bg-purple-500" },
  { id: "webchat", name: "Web Chat", description: "Website chat widget", icon: Globe, color: "bg-orange-500" },
]

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [selectedChannel, setSelectedChannel] = useState<string | null>(null)
  const router = useRouter()
  const { toast } = useToast()

  // Step 1 data
  const [companyInfo, setCompanyInfo] = useState({
    name: "",
    timezone: "",
    language: "",
  })

  // Step 2 data
  const [selectedModules, setSelectedModules] = useState<string[]>([])

  // Step 3 data
  const [connectedChannels, setConnectedChannels] = useState<string[]>([])

  const progress = (currentStep / steps.length) * 100

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleFinish = () => {
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      toast({
        title: "Setup complete!",
        description: "Welcome to AskMyAPT. Let's get started!",
      })
      router.push("/app/overview")
    }, 1000)
  }

  const handleModuleToggle = (moduleId: string) => {
    setSelectedModules((prev) => (prev.includes(moduleId) ? prev.filter((id) => id !== moduleId) : [...prev, moduleId]))
  }

  const handleChannelConnect = (channelId: string) => {
    setConnectedChannels((prev) => [...prev, channelId])
    setSelectedChannel(null)
    toast({
      title: "Connected (demo)",
      description: `${channels.find((c) => c.id === channelId)?.name} has been connected`,
    })
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="companyName">Company Name</Label>
              <Input
                id="companyName"
                placeholder="Sunset Apartments"
                value={companyInfo.name}
                onChange={(e) => setCompanyInfo((prev) => ({ ...prev, name: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="timezone">Timezone</Label>
              <Select
                value={companyInfo.timezone}
                onValueChange={(value) => setCompanyInfo((prev) => ({ ...prev, timezone: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select your timezone" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="est">Eastern Time (EST)</SelectItem>
                  <SelectItem value="cst">Central Time (CST)</SelectItem>
                  <SelectItem value="mst">Mountain Time (MST)</SelectItem>
                  <SelectItem value="pst">Pacific Time (PST)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="language">Default Language</Label>
              <Select
                value={companyInfo.language}
                onValueChange={(value) => setCompanyInfo((prev) => ({ ...prev, language: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select default language" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="fr">Français</SelectItem>
                  <SelectItem value="es">Español</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">Select the modules you want to use:</p>
            <div className="grid gap-4">
              {modules.map((module) => (
                <div
                  key={module.id}
                  className="flex items-center space-x-3 p-4 border border-border rounded-lg hover:bg-muted/50 cursor-pointer"
                  onClick={() => handleModuleToggle(module.id)}
                >
                  <Checkbox
                    checked={selectedModules.includes(module.id)}
                    onCheckedChange={() => handleModuleToggle(module.id)}
                    onClick={(e) => e.stopPropagation()}
                  />
                  <module.icon className="h-5 w-5 text-primary" />
                  <div className="flex-1">
                    <h4 className="font-medium">{module.name}</h4>
                    <p className="text-sm text-muted-foreground">{module.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">Connect your communication channels:</p>
            <div className="grid gap-4">
              {channels.map((channel) => (
                <div key={channel.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 ${channel.color} rounded-lg flex items-center justify-center`}>
                      <channel.icon className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-medium">{channel.name}</h4>
                      <p className="text-sm text-muted-foreground">{channel.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {connectedChannels.includes(channel.id) ? (
                      <Badge variant="secondary">Connected</Badge>
                    ) : (
                      <Sheet>
                        <SheetTrigger asChild>
                          <Button variant="outline" size="sm" onClick={() => setSelectedChannel(channel.id)}>
                            Connect
                          </Button>
                        </SheetTrigger>
                        <SheetContent>
                          <SheetHeader>
                            <SheetTitle>Connect {channel.name}</SheetTitle>
                            <SheetDescription>Enter your {channel.name} configuration details</SheetDescription>
                          </SheetHeader>
                          <div className="mt-6 space-y-4">
                            <div className="space-y-2">
                              <Label>API Key</Label>
                              <Input placeholder="Enter your API key" />
                            </div>
                            <div className="space-y-2">
                              <Label>Webhook URL</Label>
                              <Input placeholder="https://your-webhook-url.com" />
                            </div>
                            <Button className="w-full" onClick={() => handleChannelConnect(channel.id)}>
                              Save & Connect
                            </Button>
                          </div>
                        </SheetContent>
                      </Sheet>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <div className="flex justify-center mb-4">
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-xl">A</span>
            </div>
          </div>
          <CardTitle className="text-center">Welcome to AskMyAPT</CardTitle>
          <CardDescription className="text-center">Let's get your property management assistant set up</CardDescription>
          <div className="mt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">
                Step {currentStep} of {steps.length}
              </span>
              <span className="text-sm text-muted-foreground">{Math.round(progress)}% complete</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-2">{steps[currentStep - 1].title}</h2>
            <p className="text-muted-foreground">{steps[currentStep - 1].description}</p>
          </div>

          {renderStep()}

          <div className="flex justify-between mt-8">
            <Button variant="outline" onClick={handleBack} disabled={currentStep === 1}>
              Back
            </Button>
            {currentStep === steps.length ? (
              <Button onClick={handleFinish} disabled={isLoading}>
                {isLoading ? "Setting up..." : "Finish Setup"}
              </Button>
            ) : (
              <Button onClick={handleNext}>Next</Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
