import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mail, MessageSquare, Smartphone, Globe } from "lucide-react"

export default function ChannelsPage() {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Channels</h1>
        <p className="text-muted-foreground">Connect and manage your communication channels</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-blue-600" />
              <div>
                <CardTitle className="text-base">Email</CardTitle>
                <CardDescription>support@yourdomain.com</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Not connected</span>
            <Button variant="outline" size="sm">Connect</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <MessageSquare className="h-5 w-5 text-green-600" />
              <div>
                <CardTitle className="text-base">WhatsApp Business</CardTitle>
                <CardDescription>+1 (555) 000-0000</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Not connected</span>
            <Button variant="outline" size="sm">Connect</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <Smartphone className="h-5 w-5 text-orange-600" />
              <div>
                <CardTitle className="text-base">SMS</CardTitle>
                <CardDescription>Provider account required</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Not connected</span>
            <Button variant="outline" size="sm">Connect</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <Globe className="h-5 w-5 text-purple-600" />
              <div>
                <CardTitle className="text-base">Web Chat</CardTitle>
                <CardDescription>Embed on your website</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Not connected</span>
            <Button variant="outline" size="sm">Connect</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}


