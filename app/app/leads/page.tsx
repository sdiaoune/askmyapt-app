"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, Plus, Upload, Phone, Mail, MessageCircle, Globe, Building } from "lucide-react"

// Mock data for leads
const mockLeads = [
  {
    id: "l1",
    name: "Aminata Traoré",
    channel: "WhatsApp",
    intent: "Tour Request",
    status: "New",
    created: "2025-08-20",
    owner: "Unassigned",
    email: "aminata@example.com",
    phone: "+1 (555) 123-4567",
    propertyInterest: "Sunset Apartments - 2BR",
    notes: "Interested in pet-friendly units",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: "l2",
    name: "John Park",
    channel: "Email",
    intent: "Pricing",
    status: "Qualified",
    created: "2025-08-18",
    owner: "Soya",
    email: "john.park@example.com",
    phone: "+1 (555) 987-6543",
    propertyInterest: "Downtown Properties - 1BR",
    notes: "Budget conscious, looking for move-in specials",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: "l3",
    name: "Maria Rodriguez",
    channel: "SMS",
    intent: "Application",
    status: "Won",
    created: "2025-08-15",
    owner: "John",
    email: "maria.r@example.com",
    phone: "+1 (555) 456-7890",
    propertyInterest: "Riverside Complex - 3BR",
    notes: "Signed lease for Unit 3A",
    avatar: "/placeholder.svg?height=40&width=40",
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

const statusColors = {
  New: "bg-blue-500",
  Qualified: "bg-yellow-500",
  Won: "bg-green-500",
  Lost: "bg-red-500",
}

export default function LeadsPage() {
  const [leads, setLeads] = useState(mockLeads)
  const [selectedLead, setSelectedLead] = useState<(typeof mockLeads)[0] | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("All")
  const [showAddLead, setShowAddLead] = useState(false)
  const [showImportCSV, setShowImportCSV] = useState(false)
  const [showLeadDetails, setShowLeadDetails] = useState(false)
  const { toast } = useToast()

  const [newLead, setNewLead] = useState({
    name: "",
    email: "",
    phone: "",
    channel: "",
    intent: "",
    propertyInterest: "",
    notes: "",
  })

  const filteredLeads = leads.filter((lead) => {
    const matchesSearch =
      lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "All" || lead.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const handleStatusChange = (leadId: string, newStatus: string) => {
    setLeads(leads.map((lead) => (lead.id === leadId ? { ...lead, status: newStatus } : lead)))
    toast({
      title: "Status updated",
      description: `Lead status changed to ${newStatus}`,
    })
  }

  const handleOwnerChange = (leadId: string, newOwner: string) => {
    setLeads(leads.map((lead) => (lead.id === leadId ? { ...lead, owner: newOwner } : lead)))
    toast({
      title: "Owner updated",
      description: `Lead assigned to ${newOwner}`,
    })
  }

  const handleAddLead = () => {
    const lead = {
      id: `l${leads.length + 1}`,
      ...newLead,
      status: "New",
      created: new Date().toISOString().split("T")[0],
      owner: "Unassigned",
      avatar: "/placeholder.svg?height=40&width=40",
    }
    setLeads([...leads, lead])
    setNewLead({
      name: "",
      email: "",
      phone: "",
      channel: "",
      intent: "",
      propertyInterest: "",
      notes: "",
    })
    setShowAddLead(false)
    toast({
      title: "Lead added",
      description: "New lead has been created successfully",
    })
  }

  const handleImportCSV = () => {
    toast({
      title: "CSV Import (Demo)",
      description: "CSV import functionality would be implemented here",
    })
    setShowImportCSV(false)
  }

  const getChannelIcon = (channel: string) => {
    const Icon = channelIcons[channel as keyof typeof channelIcons] || MessageCircle
    return Icon
  }

  const getChannelColor = (channel: string) => {
    return channelColors[channel as keyof typeof channelColors] || "bg-gray-500"
  }

  const getStatusColor = (status: string) => {
    return statusColors[status as keyof typeof statusColors] || "bg-gray-500"
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Leads</h1>
          <p className="text-muted-foreground">Manage and track your property leads</p>
        </div>
        <div className="flex gap-2">
          <Dialog open={showImportCSV} onOpenChange={setShowImportCSV}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Upload className="h-4 w-4 mr-2" />
                Import CSV
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Import Leads from CSV</DialogTitle>
                <DialogDescription>Upload a CSV file to import multiple leads at once</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                  <Upload className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-sm text-muted-foreground">Drag and drop your CSV file here, or click to browse</p>
                  <Input type="file" accept=".csv" className="mt-4" />
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setShowImportCSV(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleImportCSV}>Import</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          <Dialog open={showAddLead} onOpenChange={setShowAddLead}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Lead
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Add New Lead</DialogTitle>
                <DialogDescription>Create a new lead in your pipeline</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    value={newLead.name}
                    onChange={(e) => setNewLead({ ...newLead, name: e.target.value })}
                    placeholder="Lead name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={newLead.email}
                    onChange={(e) => setNewLead({ ...newLead, email: e.target.value })}
                    placeholder="email@example.com"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    value={newLead.phone}
                    onChange={(e) => setNewLead({ ...newLead, phone: e.target.value })}
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="channel">Channel</Label>
                  <Select value={newLead.channel} onValueChange={(value) => setNewLead({ ...newLead, channel: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select channel" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Email">Email</SelectItem>
                      <SelectItem value="WhatsApp">WhatsApp</SelectItem>
                      <SelectItem value="SMS">SMS</SelectItem>
                      <SelectItem value="Web Chat">Web Chat</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="intent">Intent</Label>
                  <Input
                    id="intent"
                    value={newLead.intent}
                    onChange={(e) => setNewLead({ ...newLead, intent: e.target.value })}
                    placeholder="Tour Request, Pricing, etc."
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setShowAddLead(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleAddLead}>Add Lead</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4 mb-6">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search leads..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All Status</SelectItem>
            <SelectItem value="New">New</SelectItem>
            <SelectItem value="Qualified">Qualified</SelectItem>
            <SelectItem value="Won">Won</SelectItem>
            <SelectItem value="Lost">Lost</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Leads Table */}
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Channel</TableHead>
              <TableHead>Intent</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Created</TableHead>
              <TableHead>Owner</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredLeads.map((lead) => {
              const Icon = getChannelIcon(lead.channel)
              return (
                <TableRow
                  key={lead.id}
                  className="cursor-pointer hover:bg-muted/50"
                  onClick={() => {
                    setSelectedLead(lead)
                    setShowLeadDetails(true)
                  }}
                >
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={lead.avatar || "/placeholder.svg"} />
                        <AvatarFallback>
                          {lead.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{lead.name}</p>
                        <p className="text-sm text-muted-foreground">{lead.email}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-4 h-4 ${getChannelColor(lead.channel)} rounded-sm flex items-center justify-center`}
                      >
                        <Icon className="h-2.5 w-2.5 text-white" />
                      </div>
                      {lead.channel}
                    </div>
                  </TableCell>
                  <TableCell>{lead.intent}</TableCell>
                  <TableCell>
                    <Select value={lead.status} onValueChange={(value) => handleStatusChange(lead.id, value)}>
                      <SelectTrigger className="w-32" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 ${getStatusColor(lead.status)} rounded-full`} />
                          <SelectValue />
                        </div>
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="New">New</SelectItem>
                        <SelectItem value="Qualified">Qualified</SelectItem>
                        <SelectItem value="Won">Won</SelectItem>
                        <SelectItem value="Lost">Lost</SelectItem>
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell>{lead.created}</TableCell>
                  <TableCell>
                    <Select value={lead.owner} onValueChange={(value) => handleOwnerChange(lead.id, value)}>
                      <SelectTrigger className="w-32" onClick={(e) => e.stopPropagation()}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Unassigned">Unassigned</SelectItem>
                        <SelectItem value="Soya">Soya</SelectItem>
                        <SelectItem value="John">John</SelectItem>
                        <SelectItem value="You">You</SelectItem>
                      </SelectContent>
                    </Select>
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </Card>

      {/* Lead Details Sheet */}
      <Sheet open={showLeadDetails} onOpenChange={setShowLeadDetails}>
        <SheetContent className="w-96">
          {selectedLead && (
            <>
              <SheetHeader>
                <SheetTitle>Lead Profile</SheetTitle>
                <SheetDescription>Contact details and lead information</SheetDescription>
              </SheetHeader>
              <div className="mt-6 space-y-6">
                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={selectedLead.avatar || "/placeholder.svg"} />
                    <AvatarFallback>
                      {selectedLead.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold">{selectedLead.name}</h3>
                    <p className="text-sm text-muted-foreground">{selectedLead.email}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium">Contact Information</Label>
                    <div className="mt-2 space-y-2">
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{selectedLead.email}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{selectedLead.phone}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <Label className="text-sm font-medium">Property Interest</Label>
                    <div className="mt-2 flex items-center gap-2">
                      <Building className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{selectedLead.propertyInterest}</span>
                    </div>
                  </div>

                  <div>
                    <Label className="text-sm font-medium">Next Step</Label>
                    <Select defaultValue="schedule-tour">
                      <SelectTrigger className="mt-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="schedule-tour">Schedule Tour</SelectItem>
                        <SelectItem value="send-pricing">Send Pricing</SelectItem>
                        <SelectItem value="follow-up">Follow Up</SelectItem>
                        <SelectItem value="send-application">Send Application</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-sm font-medium">Notes</Label>
                    <Textarea
                      className="mt-2"
                      placeholder="Add notes about this lead..."
                      defaultValue={selectedLead.notes}
                      rows={4}
                    />
                  </div>

                  <div>
                    <Label className="text-sm font-medium">Recent Messages</Label>
                    <div className="mt-2 space-y-2">
                      <div className="p-3 bg-muted rounded-lg">
                        <p className="text-sm">Hi, I'm interested in the 2-bedroom apartment...</p>
                        <p className="text-xs text-muted-foreground mt-1">2 hours ago</p>
                      </div>
                      <div className="p-3 bg-primary/10 rounded-lg">
                        <p className="text-sm">I'd be happy to schedule a tour for you...</p>
                        <p className="text-xs text-muted-foreground mt-1">1 hour ago</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  )
}
