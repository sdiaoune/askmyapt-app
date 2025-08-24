"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Menu,
  Search,
  Bell,
  ChevronDown,
  BarChart3,
  MessageSquare,
  Users,
  BookOpen,
  Zap,
  PieChart,
  Settings,
  CreditCard,
  HelpCircle,
  Home,
  Moon,
  Sun,
  Globe,
} from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { useTheme } from "next-themes"

const navigation = [
  { name: "Overview", href: "/app/overview", icon: Home },
  { name: "Conversations", href: "/app/conversations", icon: MessageSquare },
  { name: "Leads", href: "/app/leads", icon: Users },
  { name: "Knowledge", href: "/app/knowledge", icon: BookOpen },
  { name: "Automations", href: "/app/automations", icon: Zap },
  { name: "Analytics", href: "/app/analytics", icon: BarChart3 },
  { name: "Channels", href: "/app/channels", icon: PieChart },
  { name: "Billing", href: "/app/billing", icon: CreditCard },
  { name: "Settings", href: "/app/settings", icon: Settings },
  { name: "Help", href: "/app/help", icon: HelpCircle },
]

const workspaces = [
  { name: "Sunset Apartments", current: true },
  { name: "Downtown Properties", current: false },
  { name: "Riverside Complex", current: false },
]

interface AppShellProps {
  children: React.ReactNode
}

export function AppShell({ children }: AppShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [language, setLanguage] = useState("EN")
  const pathname = usePathname()
  const { theme, setTheme } = useTheme()

  const NavItems = () => (
    <>
      {navigation.map((item) => {
        const isActive = pathname === item.href
        return (
          <Link
            key={item.name}
            href={item.href}
            className={cn(
              "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
              isActive
                ? "bg-sidebar-primary text-sidebar-primary-foreground"
                : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
            )}
            onClick={() => setSidebarOpen(false)}
          >
            <item.icon className="h-4 w-4" />
            {item.name}
          </Link>
        )
      })}
    </>
  )

  return (
    <div className="flex h-screen bg-background">
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0">
        <div className="flex flex-col flex-grow bg-sidebar border-r border-sidebar-border">
          <div className="flex items-center h-16 px-4 border-b border-sidebar-border">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">A</span>
              </div>
              <span className="font-semibold text-sidebar-foreground">AskMyAPT</span>
            </div>
          </div>
          <nav className="flex-1 px-4 py-4 space-y-1">
            <NavItems />
          </nav>
        </div>
      </div>

      {/* Mobile Sidebar */}
      <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
        <SheetContent side="left" className="w-64 p-0">
          <div className="flex flex-col h-full bg-sidebar">
            <div className="flex items-center h-16 px-4 border-b border-sidebar-border">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-sm">A</span>
                </div>
                <span className="font-semibold text-sidebar-foreground">AskMyAPT</span>
              </div>
            </div>
            <nav className="flex-1 px-4 py-4 space-y-1">
              <NavItems />
            </nav>
          </div>
        </SheetContent>

        {/* Main Content */}
        <div className="flex flex-col flex-1 lg:pl-64">
          {/* Top Bar */}
          <header className="flex items-center justify-between h-16 px-4 bg-card border-b border-border">
            <div className="flex items-center gap-4">
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="lg:hidden">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>

              {/* Workspace Switcher */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center gap-2">
                    <span className="font-medium">Sunset Apartments</span>
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-56">
                  {workspaces.map((workspace) => (
                    <DropdownMenuItem key={workspace.name} className="flex items-center justify-between">
                      <span>{workspace.name}</span>
                      {workspace.current && (
                        <Badge variant="secondary" className="text-xs">
                          Current
                        </Badge>
                      )}
                    </DropdownMenuItem>
                  ))}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>Add Workspace</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <div className="flex items-center gap-4">
              {/* Global Search */}
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search (demo only)" className="pl-10 w-64" disabled />
              </div>

              {/* Notifications */}
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="h-5 w-5" />
                <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                  3
                </Badge>
              </Button>

              {/* User Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center gap-2">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src="/placeholder.svg?height=32&width=32" />
                      <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                    <span className="hidden md:block">John Doe</span>
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuItem>Profile</DropdownMenuItem>
                  <DropdownMenuItem>Account Settings</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
                    {theme === "dark" ? <Sun className="h-4 w-4 mr-2" /> : <Moon className="h-4 w-4 mr-2" />}
                    {theme === "dark" ? "Light Mode" : "Dark Mode"}
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setLanguage(language === "EN" ? "FR" : "EN")}>
                    <Globe className="h-4 w-4 mr-2" />
                    {language === "EN" ? "Français" : "English"}
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>Sign Out</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>

          {/* Page Content */}
          <main className="flex-1 overflow-auto">{children}</main>

          {/* Mobile Bottom Navigation */}
          <div className="lg:hidden border-t border-border bg-card">
            <div className="flex items-center justify-around py-2">
              <Link
                href="/app/overview"
                className={cn(
                  "flex flex-col items-center gap-1 px-2 py-2 text-xs min-w-0 flex-1",
                  pathname === "/app/overview" ? "text-primary" : "text-muted-foreground",
                )}
              >
                <Home className="h-5 w-5" />
                <span className="truncate">Overview</span>
              </Link>
              <Link
                href="/app/conversations"
                className={cn(
                  "flex flex-col items-center gap-1 px-2 py-2 text-xs min-w-0 flex-1",
                  pathname === "/app/conversations" ? "text-primary" : "text-muted-foreground",
                )}
              >
                <MessageSquare className="h-5 w-5" />
                <span className="truncate">Chats</span>
              </Link>
              <Link
                href="/app/leads"
                className={cn(
                  "flex flex-col items-center gap-1 px-2 py-2 text-xs min-w-0 flex-1",
                  pathname === "/app/leads" ? "text-primary" : "text-muted-foreground",
                )}
              >
                <Users className="h-5 w-5" />
                <span className="truncate">Leads</span>
              </Link>
              <Link
                href="/app/knowledge"
                className={cn(
                  "flex flex-col items-center gap-1 px-2 py-2 text-xs min-w-0 flex-1",
                  pathname === "/app/knowledge" ? "text-primary" : "text-muted-foreground",
                )}
              >
                <BookOpen className="h-5 w-5" />
                <span className="truncate">Knowledge</span>
              </Link>
              <Link
                href="/app/analytics"
                className={cn(
                  "flex flex-col items-center gap-1 px-2 py-2 text-xs min-w-0 flex-1",
                  pathname === "/app/analytics" ? "text-primary" : "text-muted-foreground",
                )}
              >
                <BarChart3 className="h-5 w-5" />
                <span className="truncate">Analytics</span>
              </Link>
            </div>
          </div>
        </div>
      </Sheet>
    </div>
  )
}
