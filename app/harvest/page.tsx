'use client'

import { recordHarvest, getProduceList } from '@/lib/actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useState, useEffect } from 'react'

export default function HarvestPage() {
    const [produceList, setProduceList] = useState<any[]>([])

    useEffect(() => {
        getProduceList().then(setProduceList)
    }, [])

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">Harvest Management</h1>

            <div className="grid gap-6 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Log Harvest</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form action={recordHarvest} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Crop</label>
                                <Select name="produceId" required defaultValue="">
                                    <option value="" disabled>Select a crop</option>
                                    {produceList.map((p) => (
                                        <option key={p.id} value={p.id}>{p.name} ({p.variety})</option>
                                    ))}
                                </Select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Quantity ({produceList[0]?.unit || 'kg'})</label>
                                <Input type="number" name="quantity" step="0.01" required min="0" placeholder="0.00" />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                                <Input type="date" name="date" required defaultValue={new Date().toISOString().split('T')[0]} />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Field / Section</label>
                                <Input type="text" name="field" placeholder="e.g., Section A" />
                            </div>

                            <Button type="submit" className="w-full">Record Harvest</Button>
                        </form>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Instructions</CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-gray-600 space-y-2">
                        <p>Use this form to record fresh produce harvested from the fields.</p>
                        <ul className="list-disc pl-5 space-y-1">
                            <li>Select the crop type (e.g. Tomato, Cabbage).</li>
                            <li>Enter the net weight in kg.</li>
                            <li>Specify the field section for traceability.</li>
                        </ul>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
