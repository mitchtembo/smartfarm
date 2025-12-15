'use client'

import { useActionState } from 'react'
import { useFormStatus } from 'react-dom'
import { authenticate } from '@/lib/actions'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Sprout } from 'lucide-react'

export default function LoginForm() {
    const [errorMessage, dispatch] = useActionState(authenticate, undefined)

    return (
        <div className="flex min-h-screen items-center justify-center bg-emerald-50">
            <Card className="w-full max-w-md shadow-lg">
                <CardHeader className="text-center">
                    <div className="flex justify-center mb-4">
                        <div className="bg-emerald-100 p-3 rounded-full">
                            <Sprout className="w-8 h-8 text-emerald-600" />
                        </div>
                    </div>
                    <CardTitle>AgroAtlas Login</CardTitle>
                    <p className="text-sm text-gray-500 mt-2">Enter your credentials to access the farm system</p>
                </CardHeader>
                <CardContent>
                    <form action={dispatch} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                            <Input type="email" name="email" placeholder="admin@agroatlas.com" defaultValue="admin@agroatlas.com" required />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                            <Input type="password" name="password" placeholder="******" defaultValue="agroatlas" required />
                        </div>
                        <LoginButton />
                        <div className="flex h-8 items-end space-x-1" aria-live="polite" aria-atomic="true">
                            {errorMessage && (
                                <p className="text-sm text-red-500">{errorMessage}</p>
                            )}
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}

function LoginButton() {
    const { pending } = useFormStatus()
    return (
        <Button className="w-full" aria-disabled={pending}>
            {pending ? 'Logging in...' : 'Log in'}
        </Button>
    )
}
