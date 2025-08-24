export default function OverviewPage() {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Overview</h1>
        <p className="text-muted-foreground">Welcome to your property management dashboard</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-card rounded-lg border border-border p-6">
          <h3 className="text-sm font-medium text-card-foreground mb-2">New Leads</h3>
          <p className="text-3xl font-bold text-primary">24</p>
          <p className="text-xs text-muted-foreground">+12% from last week</p>
        </div>
        <div className="bg-card rounded-lg border border-border p-6">
          <h3 className="text-sm font-medium text-card-foreground mb-2">Conversations</h3>
          <p className="text-3xl font-bold text-primary">156</p>
          <p className="text-xs text-muted-foreground">+8% from last week</p>
        </div>
        <div className="bg-card rounded-lg border border-border p-6">
          <h3 className="text-sm font-medium text-card-foreground mb-2">Avg Response Time</h3>
          <p className="text-3xl font-bold text-primary">2.4h</p>
          <p className="text-xs text-muted-foreground">-15% from last week</p>
        </div>
        <div className="bg-card rounded-lg border border-border p-6">
          <h3 className="text-sm font-medium text-card-foreground mb-2">CSAT Score</h3>
          <p className="text-3xl font-bold text-primary">4.8</p>
          <p className="text-xs text-muted-foreground">+0.2 from last week</p>
        </div>
      </div>

      <div className="bg-card rounded-lg border border-border p-6">
        <h3 className="text-lg font-semibold text-card-foreground mb-4">Activity Overview (Last 7 Days)</h3>
        <div className="h-64 bg-muted rounded-md flex items-center justify-center">
          <p className="text-muted-foreground">Chart placeholder - Activity data visualization</p>
        </div>
      </div>
    </div>
  )
}
