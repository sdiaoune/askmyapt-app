import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { HelpCircle, Mail, MessageSquare, BookOpen } from "lucide-react"

export default function HelpPage() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Help & Support</h1>
          <p className="text-muted-foreground">Find answers and get assistance</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Search the docs</CardTitle>
            <CardDescription>Type a keyword to explore help topics</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2">
              <Input placeholder="Search (placeholder only)" className="flex-1" disabled />
              <Button disabled>Search</Button>
            </div>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 border rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <BookOpen className="h-4 w-4" />
                  <span className="font-medium">Getting Started</span>
                </div>
                <p className="text-sm text-muted-foreground">Set up your workspace and invite your team</p>
              </div>
              <div className="p-4 border rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <MessageSquare className="h-4 w-4" />
                  <span className="font-medium">Conversations</span>
                </div>
                <p className="text-sm text-muted-foreground">Manage multi-channel conversations efficiently</p>
              </div>
              <div className="p-4 border rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <HelpCircle className="h-4 w-4" />
                  <span className="font-medium">FAQs</span>
                </div>
                <p className="text-sm text-muted-foreground">Common questions and quick answers</p>
              </div>
              <div className="p-4 border rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Mail className="h-4 w-4" />
                  <span className="font-medium">Contact Support</span>
                </div>
                <p className="text-sm text-muted-foreground">Email us at support@askmyapt.com</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Need more help?</CardTitle>
            <CardDescription>We're here to support you</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <p>
              • Email: <span className="text-muted-foreground">support@askmyapt.com</span>
            </p>
            <p>
              • Docs: <span className="text-muted-foreground">Coming soon</span>
            </p>
            <p>
              • Status: <span className="text-muted-foreground">All systems operational</span>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}


