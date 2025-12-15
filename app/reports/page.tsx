import { getDashboardStats, getTreatmentHistory } from '@/lib/actions'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { HarvestVsSoldChart } from '@/components/Charts'

export default async function ReportsPage() {
    const stats = await getDashboardStats()
    const treatments = await getTreatmentHistory()

    // Aggregate treatments by crop (simple count)
    const treatmentCounts = treatments.reduce((acc: any, t) => {
        acc[t.cropType] = (acc[t.cropType] || 0) + 1
        return acc
    }, {})

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">Reports & Analytics</h1>

            <div className="grid gap-6 md:grid-cols-2">
                <Card className="col-span-2">
                    <CardHeader>
                        <CardTitle>Harvested vs Sold (Production Efficiency)</CardTitle>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <HarvestVsSoldChart data={stats.inventory} />
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Treatment Frequency by Crop</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {Object.entries(treatmentCounts).map(([crop, count]: any) => (
                                <div key={crop} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                    <span className="font-medium text-gray-700">{crop}</span>
                                    <span className="px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-sm font-bold">
                                        {count} Applications
                                    </span>
                                </div>
                            ))}
                            {Object.keys(treatmentCounts).length === 0 && (
                                <p className="text-gray-500 text-sm">No treatments recorded yet.</p>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
