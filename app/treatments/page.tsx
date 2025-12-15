import { recordTreatment, getTreatmentHistory } from '@/lib/actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { FlaskConical } from 'lucide-react'

export default async function TreatmentsPage() {
    const history = await getTreatmentHistory()

    return (
        <div className="space-y-6">
            <div className="flex items-center space-x-4">
                <FlaskConical className="w-8 h-8 text-emerald-600" />
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900">Crop Treatments</h1>
                    <p className="text-gray-500">Log chemical applications for traceability.</p>
                </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
                {/* Form Column */}
                <div className="lg:col-span-1">
                    <Card className="h-full">
                        <CardHeader>
                            <CardTitle>New Experience</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form action={recordTreatment} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Crop</label>
                                    <Select name="cropType" required defaultValue="">
                                        <option value="" disabled>Select Crop</option>
                                        <option value="Tomato">Tomato (Gem)</option>
                                        <option value="Cabbage">Cabbage</option>
                                    </Select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Treatment Type</label>
                                    <Select name="type" required defaultValue="">
                                        <option value="" disabled>Select Type</option>
                                        <option value="Fertilizer">Fertilizer</option>
                                        <option value="Pesticide">Pesticide</option>
                                        <option value="Fungicide">Fungicide</option>
                                    </Select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
                                    <Input name="productName" placeholder="e.g. Copper Oxychloride" required />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Purpose / Notes</label>
                                    <Textarea name="purpose" placeholder="Preventative spray for blight..." />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Field / Section</label>
                                    <Input type="text" name="field" placeholder="Section B" required />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                                    <Input type="date" name="date" required defaultValue={new Date().toISOString().split('T')[0]} />
                                </div>

                                <Button type="submit" className="w-full">Log Treatment</Button>
                            </form>
                        </CardContent>
                    </Card>
                </div>

                {/* History Table Column */}
                <div className="lg:col-span-2">
                    <Card className="h-full">
                        <CardHeader>
                            <CardTitle>Treatment History (Traceability)</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="relative w-full overflow-auto max-h-[600px]">
                                <table className="w-full caption-bottom text-sm text-left">
                                    <thead className="[&_tr]:border-b sticky top-0 bg-white shadow-sm z-10">
                                        <tr className="border-b transition-colors hover:bg-muted/50">
                                            <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Date</th>
                                            <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Crop</th>
                                            <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Type</th>
                                            <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Product</th>
                                            <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Field</th>
                                        </tr>
                                    </thead>
                                    <tbody className="[&_tr:last-child]:border-0">
                                        {history.length === 0 && (
                                            <tr>
                                                <td colSpan={5} className="p-4 text-center text-gray-500">No treatments recorded.</td>
                                            </tr>
                                        )}
                                        {history.map((t) => (
                                            <tr key={t.id} className="border-b transition-colors hover:bg-muted/50">
                                                <td className="p-4 align-middle whitespace-nowrap">{new Date(t.date).toLocaleDateString()}</td>
                                                <td className="p-4 align-middle font-medium">{t.cropType}</td>
                                                <td className="p-4 align-middle">
                                                    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${t.type === 'Fertilizer' ? 'bg-green-100 text-green-800' :
                                                            t.type === 'Pesticide' ? 'bg-red-100 text-red-800' :
                                                                'bg-blue-100 text-blue-800'
                                                        }`}>
                                                        {t.type}
                                                    </span>
                                                </td>
                                                <td className="p-4 align-middle">{t.productName}</td>
                                                <td className="p-4 align-middle text-gray-500">{t.field}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
