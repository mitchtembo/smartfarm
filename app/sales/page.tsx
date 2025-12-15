'use client'

import { recordSale, getProduceList } from '@/lib/actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useState, useEffect, useActionState } from 'react'
import { cn } from '@/lib/utils'

// Wrapper for server action to handle return values/errors
async function handleSale(prevState: any, formData: FormData) {
    try {
        const result = await recordSale(formData);
        if (result && result.error) {
            return { message: result.error, success: false };
        }
        return { message: 'Sale recorded successfully!', success: true };
    } catch (e) {
        return { message: 'Failed to record sale.', success: false };
    }
}

export default function SalesPage() {
    const [produceList, setProduceList] = useState<any[]>([])
    const [state, formAction] = useActionState(handleSale, null)

    useEffect(() => {
        getProduceList().then(setProduceList)
    }, [])

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">Sales Management</h1>

            <div className="grid gap-6 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Log Sale</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form action={formAction} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Crop</label>
                                <Select name="produceId" required defaultValue="">
                                    <option value="" disabled>Select a crop</option>
                                    {produceList.map((p) => (
                                        <option key={p.id} value={p.id}>{p.name} ({p.variety})</option>
                                    ))}
                                </Select>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Quantity</label>
                                    <Input type="number" name="quantity" step="0.01" required min="0" placeholder="0.00" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Price per Unit</label>
                                    <Input type="number" name="price" step="0.01" required min="0" placeholder="0.00" />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Customer Name</label>
                                <Input type="text" name="customerName" placeholder="e.g., Local Market" />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                                <Input type="date" name="date" required defaultValue={new Date().toISOString().split('T')[0]} />
                            </div>

                            <Button type="submit" className="w-full">Record Sale</Button>

                            {state && (
                                <p className={cn("text-sm mt-2", state.success ? "text-emerald-600" : "text-red-500")}>
                                    {state.message}
                                </p>
                            )}
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
