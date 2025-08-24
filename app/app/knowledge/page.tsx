"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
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
import { Search, Plus, FileText, Calendar } from "lucide-react"
import Link from "next/link"

// Mock data for articles
const mockArticles = [
  {
    id: "a1",
    title: "Pet Policy 2025",
    category: "Leasing",
    updated: "2025-08-10",
    content: "Our comprehensive pet policy covers all aspects of pet ownership in our properties...",
    excerpt: "Guidelines for pet ownership, deposits, and restrictions",
  },
  {
    id: "a2",
    title: "How to reset gate code",
    category: "Maintenance",
    updated: "2025-08-07",
    content: "Step-by-step instructions for resetting the main gate access code...",
    excerpt: "Quick guide for gate code reset procedures",
  },
  {
    id: "a3",
    title: "Lease Renewal Process",
    category: "Leasing",
    updated: "2025-08-05",
    content: "Complete guide to the lease renewal process including timelines and requirements...",
    excerpt: "Everything you need to know about lease renewals",
  },
  {
    id: "a4",
    title: "Emergency Contact Procedures",
    category: "Operations",
    updated: "2025-08-03",
    content: "Emergency contact information and escalation procedures for after-hours issues...",
    excerpt: "24/7 emergency contact protocols and procedures",
  },
  {
    id: "a5",
    title: "Parking Regulations",
    category: "Operations",
    updated: "2025-08-01",
    content: "Comprehensive parking rules, guest parking, and violation procedures...",
    excerpt: "Complete parking guidelines and enforcement policies",
  },
  {
    id: "a6",
    title: "HVAC Maintenance Schedule",
    category: "Maintenance",
    updated: "2025-07-28",
    content: "Regular HVAC maintenance schedules and tenant responsibilities...",
    excerpt: "Seasonal HVAC maintenance and filter replacement guide",
  },
]

const categories = ["Leasing", "Maintenance", "Operations", "Legal", "Marketing"]

const categoryColors = {
  Leasing: "bg-blue-500",
  Maintenance: "bg-green-500",
  Operations: "bg-purple-500",
  Legal: "bg-red-500",
  Marketing: "bg-orange-500",
}

export default function KnowledgePage() {
  const [articles, setArticles] = useState(mockArticles)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [showAddArticle, setShowAddArticle] = useState(false)
  const { toast } = useToast()

  const [newArticle, setNewArticle] = useState({
    title: "",
    category: "",
    content: "",
  })

  const filteredArticles = articles.filter((article) => {
    const matchesSearch =
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(article.category)

    return matchesSearch && matchesCategory
  })

  const handleCategoryToggle = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category],
    )
  }

  const handleAddArticle = () => {
    if (!newArticle.title || !newArticle.category || !newArticle.content) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      })
      return
    }

    const article = {
      id: `a${articles.length + 1}`,
      ...newArticle,
      updated: new Date().toISOString().split("T")[0],
      excerpt: newArticle.content.substring(0, 100) + "...",
    }

    setArticles([article, ...articles])
    setNewArticle({ title: "", category: "", content: "" })
    setShowAddArticle(false)
    toast({
      title: "Article created",
      description: "New knowledge base article has been added",
    })
  }

  const getCategoryColor = (category: string) => {
    return categoryColors[category as keyof typeof categoryColors] || "bg-gray-500"
  }

  return (
    <div className="flex h-[calc(100vh-4rem)]">
      {/* Left Sidebar - Filters */}
      <div className="w-64 border-r border-border p-6">
        <div className="space-y-6">
          <div>
            <h3 className="font-semibold mb-3">Categories</h3>
            <div className="space-y-2">
              {categories.map((category) => (
                <div key={category} className="flex items-center space-x-2">
                  <Checkbox
                    id={category}
                    checked={selectedCategories.includes(category)}
                    onCheckedChange={() => handleCategoryToggle(category)}
                  />
                  <Label htmlFor={category} className="text-sm cursor-pointer">
                    {category}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Quick Stats</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex justify-between">
                <span>Total Articles</span>
                <span>{articles.length}</span>
              </div>
              <div className="flex justify-between">
                <span>Categories</span>
                <span>{categories.length}</span>
              </div>
              <div className="flex justify-between">
                <span>Last Updated</span>
                <span>Today</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold">Knowledge Base</h1>
            <p className="text-muted-foreground">Organize and manage your property information</p>
          </div>
          <Dialog open={showAddArticle} onOpenChange={setShowAddArticle}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Article
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create New Article</DialogTitle>
                <DialogDescription>Add a new article to your knowledge base</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Title</Label>
                  <Input
                    id="title"
                    value={newArticle.title}
                    onChange={(e) => setNewArticle({ ...newArticle, title: e.target.value })}
                    placeholder="Article title"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select
                    value={newArticle.category}
                    onValueChange={(value) => setNewArticle({ ...newArticle, category: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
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
                  <Label htmlFor="content">Content</Label>
                  <Textarea
                    id="content"
                    value={newArticle.content}
                    onChange={(e) => setNewArticle({ ...newArticle, content: e.target.value })}
                    placeholder="Write your article content here..."
                    rows={10}
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setShowAddArticle(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleAddArticle}>Create Article</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search articles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 max-w-md"
          />
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((article) => (
            <Link key={article.id} href={`/app/knowledge/${article.id}`}>
              <Card className="h-full hover:shadow-md transition-shadow cursor-pointer">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg mb-2">{article.title}</CardTitle>
                      <CardDescription>{article.excerpt}</CardDescription>
                    </div>
                    <FileText className="h-5 w-5 text-muted-foreground ml-2" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <Badge className={`${getCategoryColor(article.category)} text-white`}>{article.category}</Badge>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4 mr-1" />
                      {article.updated}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {filteredArticles.length === 0 && (
          <div className="text-center py-12">
            <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No articles found</h3>
            <p className="text-muted-foreground mb-4">Try adjusting your search or filters</p>
            <Button onClick={() => setShowAddArticle(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Create First Article
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
