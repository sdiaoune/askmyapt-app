"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { useToast } from "@/hooks/use-toast"
import { Search, Filter, Send, Phone, Mail, MessageCircle, Globe, Calendar, ArrowLeft } from "lucide-react"

// Mock data for conversations
const mockThreads = [
  {
    id: "t1",
    name: "Moussa Keita",
    channel: "SMS",
    last: "Can I visit tomorrow?",
    status: "Open",
    assigned: null,
    sla: "2h",
    avatar: "/placeholder.svg?height=40&width=40",
    unread: true,
    timestamp: "2 min ago",
  },
  {
    id: "t2",
    name: "Sarah Klein",
    channel: "Email",
    last: "Lease terms?",
    status: "Open",
    assigned: "Soya",
    sla: "OK",
    avatar: "/placeholder.svg?height=40&width=40",
    unread: false,
    timestamp: "1 hour ago",
  },
  {
    id: "t3",
    name: "Ahmed Hassan",
    channel: "WhatsApp",
    last: "What's the parking situation?",
    status: "Closed",
    assigned: "John",
    sla: "OK",
    avatar: "/placeholder.svg?height=40&width=40",
    unread: false,
    timestamp: "3 hours ago",
  },
]

const mockMessages = [
  {
    id: "m1",
    sender: "Moussa Keita",
    content: "Hi, I'm interested in the 2-bedroom apartment. Can I schedule a visit?",
    timestamp: "Today 2:30 PM",
    isIncoming: true,
  },
  {
    id: "m2",
    sender: "You",
    content: "Hello! I'd be happy to help you schedule a visit. What days work best for you?",
    timestamp: "Today 2:35 PM",
    isIncoming: false,
  },
  {
    id: "m3",
    sender: "Moussa Keita",
    content: "Can I visit tomorrow?",
    timestamp: "Today 2:45 PM",
    isIncoming: true,
  },
]

const channelIcons = {
  SMS: Phone,
  Email: Mail,
  WhatsApp: MessageCircle,
  "Web Chat": Globe,
}

const channelColors = {
  SMS: "bg-purple-500",
  Email: "bg-blue-500",
  WhatsApp: "bg-green-500",
  "Web Chat": "bg-orange-500",
}

export default function ConversationsPage() {
  const [selectedThread, setSelectedThread] = useState(mockThreads[0])
  const [selectedThreads, setSelectedThreads] = useState<string[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [activeFilter, setActiveFilter] = useState("All")
  const [activeChannel, setActiveChannel] = useState("All")
  const [showDetails, setShowDetails] = useState(false)
  const [replyText, setReplyText] = useState("")
  const [showMessageView, setShowMessageView] = useState(false)
  const { toast } = useToast()

  const filteredThreads = mockThreads.filter((thread) => {
    const matchesSearch =
      thread.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      thread.last.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter =
      activeFilter === "All" ||
      (activeFilter === "Unassigned" && !thread.assigned) ||
      (activeFilter === "Mine" && thread.assigned === "You") ||
      (activeFilter === "Closed" && thread.status === "Closed")
    const matchesChannel = activeChannel === "All" || thread.channel === activeChannel

    return matchesSearch && matchesFilter && matchesChannel
  })

  const handleThreadSelect = (thread: (typeof mockThreads)[0]) => {
    setSelectedThread(thread)
    setSelectedThreads([])
    setShowMessageView(true)
  }

  const handleBulkAction = (action: string) => {
    toast({
      title: `${action} applied`,
      description: `Action applied to ${selectedThreads.length} conversations`,
    })
    setSelectedThreads([])
  }

  const handleSimulateReply = () => {
    if (!replyText.trim()) return

    toast({
      title: "Sent (demo)",
      description: "Your message has been sent",
    })
    setReplyText("")
  }

  const getChannelIcon = (channel: string) => {
    const Icon = channelIcons[channel as keyof typeof channelIcons] || MessageCircle
    return Icon
  }

  const getChannelColor = (channel: string) => {
    return channelColors[channel as keyof typeof channelColors] || "bg-gray-500"
  }

  return (
    <div className="flex h-[calc(100vh-4rem)] lg:h-[calc(100vh-4rem)]">
      {/* Left Panel - Thread List */}
      <div
        className={`w-full lg:w-1/3 border-r border-border flex flex-col ${showMessageView ? "hidden lg:flex" : "flex"}`}
      >
        {/* Header */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-semibold">Conversations</h1>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
          </div>

          {/* Search */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Filters */}
          <div className="flex gap-2 mb-4 overflow-x-auto">
            {["All", "Unassigned", "Mine", "Closed"].map((filter) => (
              <Button
                key={filter}
                variant={activeFilter === filter ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveFilter(filter)}
                className="whitespace-nowrap"
              >
                {filter}
              </Button>
            ))}
          </div>

          {/* Channel Chips */}
          <div className="flex gap-2 overflow-x-auto">
            {["All", "Email", "WhatsApp", "SMS", "Web Chat"].map((channel) => (
              <Button
                key={channel}
                variant={activeChannel === channel ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveChannel(channel)}
                className="whitespace-nowrap"
              >
                {channel !== "All" && <div className={`w-2 h-2 rounded-full ${getChannelColor(channel)} mr-2`} />}
                {channel}
              </Button>
            ))}
          </div>
        </div>

        {/* Bulk Actions */}
        {selectedThreads.length > 0 && (
          <div className="p-4 bg-muted border-b border-border">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">{selectedThreads.length} selected</span>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" onClick={() => handleBulkAction("Assign")}>
                  Assign
                </Button>
                <Button size="sm" variant="outline" onClick={() => handleBulkAction("Close")}>
                  Close
                </Button>
                <Button size="sm" variant="outline" onClick={() => handleBulkAction("Tag")}>
                  Tag
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Thread List */}
        <div className="flex-1 overflow-y-auto">
          {filteredThreads.map((thread) => {
            const Icon = getChannelIcon(thread.channel)
            return (
              <div
                key={thread.id}
                className={`p-4 border-b border-border cursor-pointer hover:bg-muted/50 ${
                  selectedThread.id === thread.id ? "bg-muted" : ""
                }`}
                onClick={() => handleThreadSelect(thread)}
              >
                <div className="flex items-start gap-3">
                  <Checkbox
                    checked={selectedThreads.includes(thread.id)}
                    onCheckedChange={(checked) => {
                      const isChecked = checked === true
                      if (isChecked) {
                        setSelectedThreads([...selectedThreads, thread.id])
                      } else {
                        setSelectedThreads(selectedThreads.filter((id) => id !== thread.id))
                      }
                    }}
                    onClick={(e) => e.stopPropagation()}
                  />
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={thread.avatar || "/placeholder.svg"} />
                    <AvatarFallback>
                      {thread.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className={`font-medium truncate ${thread.unread ? "font-semibold" : ""}`}>{thread.name}</h3>
                      <span className="text-xs text-muted-foreground">{thread.timestamp}</span>
                    </div>
                    <p className={`text-sm text-muted-foreground truncate ${thread.unread ? "font-medium" : ""}`}>
                      {thread.last}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <div
                        className={`w-4 h-4 ${getChannelColor(thread.channel)} rounded-sm flex items-center justify-center`}
                      >
                        <Icon className="h-2.5 w-2.5 text-white" />
                      </div>
                      <Badge variant={thread.sla === "OK" ? "secondary" : "destructive"} className="text-xs">
                        {thread.sla}
                      </Badge>
                      {thread.assigned && (
                        <Badge variant="outline" className="text-xs">
                          {thread.assigned}
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Right Panel - Message View */}
      <div className={`flex-1 flex flex-col ${showMessageView ? "flex" : "hidden lg:flex"}`}>
        {/* Message Header */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="sm" className="lg:hidden" onClick={() => setShowMessageView(false)}>
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <Avatar className="h-10 w-10">
                <AvatarImage src={selectedThread.avatar || "/placeholder.svg"} />
                <AvatarFallback>
                  {selectedThread.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div>
                <h2 className="font-semibold">{selectedThread.name}</h2>
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 ${getChannelColor(selectedThread.channel)} rounded-sm`} />
                  <span className="text-sm text-muted-foreground">{selectedThread.channel}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Select defaultValue={selectedThread.assigned || "unassigned"}>
                <SelectTrigger className="w-24 lg:w-32">
                  <SelectValue placeholder="Assign" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="unassigned">Unassigned</SelectItem>
                  <SelectItem value="soya">Soya</SelectItem>
                  <SelectItem value="john">John</SelectItem>
                  <SelectItem value="you">You</SelectItem>
                </SelectContent>
              </Select>
              <Sheet open={showDetails} onOpenChange={setShowDetails}>
                <SheetTrigger asChild>
                  <Button variant="outline" size="sm">
                    <span className="hidden sm:inline">Details</span>
                    <span className="sm:hidden">•••</span>
                  </Button>
                </SheetTrigger>
                <SheetContent>
                  <SheetHeader>
                    <SheetTitle>Contact Details</SheetTitle>
                    <SheetDescription>Lead information and timeline</SheetDescription>
                  </SheetHeader>
                  <div className="mt-6 space-y-6">
                    <div>
                      <h4 className="font-medium mb-2">Lead Status</h4>
                      <Select defaultValue="qualified">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="new">New</SelectItem>
                          <SelectItem value="qualified">Qualified</SelectItem>
                          <SelectItem value="resident">Resident</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Tags</h4>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="secondary">Tour Request</Badge>
                        <Badge variant="secondary">2-Bedroom</Badge>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Property Interest</h4>
                      <p className="text-sm text-muted-foreground">Sunset Apartments - Unit 2B</p>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Timeline</h4>
                      <div className="space-y-3">
                        <div className="flex items-center gap-3">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <p className="text-sm">First contact</p>
                            <p className="text-xs text-muted-foreground">2 hours ago</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <MessageCircle className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <p className="text-sm">Requested tour</p>
                            <p className="text-xs text-muted-foreground">1 hour ago</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {mockMessages.map((message) => (
            <div key={message.id} className={`flex ${message.isIncoming ? "justify-start" : "justify-end"}`}>
              <div
                className={`max-w-[85%] sm:max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                  message.isIncoming ? "bg-muted text-foreground" : "bg-primary text-primary-foreground"
                }`}
              >
                <p className="text-sm">{message.content}</p>
                <p
                  className={`text-xs mt-1 ${
                    message.isIncoming ? "text-muted-foreground" : "text-primary-foreground/70"
                  }`}
                >
                  {message.timestamp}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Reply Box */}
        <div className="p-4 border-t border-border">
          <div className="flex gap-2">
            <Input
              placeholder="Connect a channel to reply"
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              className="flex-1"
            />
            <Button onClick={handleSimulateReply} disabled={!replyText.trim()} size="sm">
              <Send className="h-4 w-4 lg:mr-2" />
              <span className="hidden lg:inline">Simulate Reply</span>
            </Button>
          </div>
          <p className="text-xs text-muted-foreground mt-2">Connect a channel to reply • This is a demo environment</p>
        </div>
      </div>
    </div>
  )
}
