"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useToast } from "@/hooks/use-toast"
import { ArrowLeft, Edit, Calendar, User } from "lucide-react"

// Mock article data (in real app, this would come from API/database)
const mockArticles = {
  a1: {
    id: "a1",
    title: "Pet Policy 2025",
    category: "Leasing",
    updated: "2025-08-10",
    author: "Property Manager",
    content: `# Pet Policy 2025

## Overview
Our comprehensive pet policy covers all aspects of pet ownership in our properties. We welcome pets as part of our community while maintaining a safe and comfortable environment for all residents.

## Pet Deposits and Fees
- **Pet Deposit**: $300 per pet (refundable)
- **Monthly Pet Rent**: $25 per pet
- **Pet Registration Fee**: $50 (one-time, non-refundable)

## Allowed Pets
- Dogs and cats are welcome
- Maximum of 2 pets per unit
- Weight limit: 50 lbs per dog
- No aggressive breeds (see restricted breeds list)

## Pet Requirements
- All pets must be spayed/neutered
- Current vaccination records required
- Pet registration with management office
- Renters insurance must include pet liability coverage

## Pet Rules and Regulations
1. Pets must be leashed in common areas
2. Pet waste must be cleaned up immediately
3. Pets cannot be left unattended on balconies
4. Excessive barking or noise complaints may result in pet removal
5. Pet owners are responsible for any damage caused by their pets

## Restricted Breeds
The following breeds are not permitted:
- Pit Bulls
- Rottweilers
- Doberman Pinschers
- German Shepherds
- Chow Chows

## Violations
Violations of the pet policy may result in:
- Written warnings
- Additional fees
- Pet removal requirements
- Lease termination

For questions about our pet policy, please contact the leasing office.`,
  },
  a2: {
    id: "a2",
    title: "How to reset gate code",
    category: "Maintenance",
    updated: "2025-08-07",
    author: "Maintenance Team",
    content: `# Gate Code Reset Procedure

## When to Reset the Gate Code
- Monthly security maintenance
- After a security incident
- When codes are compromised
- Upon management request

## Step-by-Step Instructions

### 1. Access the Control Panel
- Locate the main gate control panel (Building A, Ground Floor)
- Use the master key to open the panel
- Ensure the system is powered on

### 2. Enter Programming Mode
- Press and hold the "PROGRAM" button for 5 seconds
- Wait for the green LED to flash
- Enter the master code: 9999#

### 3. Set New Access Code
- Press "1" for resident code
- Enter the new 4-digit code
- Press "#" to confirm
- Wait for confirmation beep

### 4. Test the New Code
- Exit programming mode by pressing "0"
- Test the new code from outside the gate
- Verify the gate opens and closes properly

### 5. Update Records
- Log the code change in the maintenance book
- Notify all residents via email/notice
- Update the emergency contact sheet

## Emergency Override
If the system fails:
- Use the manual key override (red key)
- Contact the gate system vendor: (555) 123-GATE
- Document the incident in the maintenance log

## Troubleshooting
- **Code not working**: Check battery backup
- **Gate won't close**: Inspect safety sensors
- **System error**: Power cycle the control panel

Contact maintenance for any issues: maintenance@sunsetapts.com`,
  },
}

const categories = ["Leasing", "Maintenance", "Operations", "Legal", "Marketing"]

const categoryColors = {
  Leasing: "bg-blue-500",
  Maintenance: "bg-green-500",
  Operations: "bg-purple-500",
  Legal: "bg-red-500",
  Marketing: "bg-orange-500",
}

export default function ArticleDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { toast } = useToast()
  const [showEditDialog, setShowEditDialog] = useState(false)

  const articleId = params.id as string
  const article = mockArticles[articleId as keyof typeof mockArticles]

  const [editData, setEditData] = useState({
    title: article?.title || "",
    category: article?.category || "",
    content: article?.content || "",
  })

  if (!article) {
    return (
      <div className="p-6">
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold mb-2">Article not found</h2>
          <p className="text-muted-foreground mb-4">The article you're looking for doesn't exist.</p>
          <Button onClick={() => router.push("/app/knowledge")}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Knowledge Base
          </Button>
        </div>
      </div>
    )
  }

  const handleSaveEdit = () => {
    toast({
      title: "Article updated",
      description: "Your changes have been saved successfully",
    })
    setShowEditDialog(false)
  }

  const getCategoryColor = (category: string) => {
    return categoryColors[category as keyof typeof categoryColors] || "bg-gray-500"
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <Button variant="ghost" onClick={() => router.push("/app/knowledge")}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Knowledge Base
        </Button>
        <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
          <DialogTrigger asChild>
            <Button variant="outline">
              <Edit className="h-4 w-4 mr-2" />
              Edit Article
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Edit Article</DialogTitle>
              <DialogDescription>Make changes to your knowledge base article</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="edit-title">Title</Label>
                <Input
                  id="edit-title"
                  value={editData.title}
                  onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-category">Category</Label>
                <Select
                  value={editData.category}
                  onValueChange={(value) => setEditData({ ...editData, category: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-content">Content</Label>
                <Textarea
                  id="edit-content"
                  value={editData.content}
                  onChange={(e) => setEditData({ ...editData, content: e.target.value })}
                  rows={15}
                />
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setShowEditDialog(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSaveEdit}>Save Changes</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Article Content */}
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <CardTitle className="text-3xl mb-4">{article.title}</CardTitle>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Badge className={`${getCategoryColor(article.category)} text-white`}>{article.category}</Badge>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  Updated {article.updated}
                </div>
                <div className="flex items-center gap-1">
                  <User className="h-4 w-4" />
                  {article.author}
                </div>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="prose prose-slate max-w-none">
            <div className="whitespace-pre-wrap">{article.content}</div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
