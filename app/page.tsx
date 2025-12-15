import { getDashboardStats, getRecentActivity } from '@/lib/actions'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Activity, ShoppingCart, Tractor, Box } from 'lucide-react'
import { cn } from '@/lib/utils'

export default async function Dashboard() {
  const stats = await getDashboardStats()
  const activity = await getRecentActivity()

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Dashboard</h1>
        <p className="text-gray-500">Overview of farm operations.</p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Harvested</CardTitle>
            <Tractor className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalHarvested} kg</div>
            <p className="text-xs text-muted-foreground">All time production</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Sold</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalSold} kg</div>
            <p className="text-xs text-muted-foreground">To customers</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Stock</CardTitle>
            <Box className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalStock} kg</div>
            <p className="text-xs text-muted-foreground">Across all crops</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Crops</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.inventory.length}</div>
            <p className="text-xs text-muted-foreground">Managed produce types</p>
          </CardContent>
        </Card>
      </div>

      {/* Inventory Table */}
      <Card>
        <CardHeader>
          <CardTitle>Current Inventory</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative w-full overflow-auto">
            <table className="w-full caption-bottom text-sm text-left">
              <thead className="[&_tr]:border-b">
                <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                  <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Produce</th>
                  <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Variety</th>
                  <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Harvested</th>
                  <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Sold</th>
                  <th className="h-12 px-4 align-middle font-medium text-muted-foreground">In Stock</th>
                </tr>
              </thead>
              <tbody className="[&_tr:last-child]:border-0">
                {stats.inventory.map((item) => (
                  <tr key={item.id} className="border-b transition-colors hover:bg-muted/50">
                    <td className="p-4 align-middle font-medium">{item.name}</td>
                    <td className="p-4 align-middle">{item.variety || '-'}</td>
                    <td className="p-4 align-middle">{item.harvested} {item.unit}</td>
                    <td className="p-4 align-middle">{item.sold} {item.unit}</td>
                    <td className={cn("p-4 align-middle font-bold", item.stock < 10 ? "text-red-500" : "text-emerald-600")}>
                      {item.stock} {item.unit}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
