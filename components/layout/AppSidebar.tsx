'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, Sprout, ShoppingCart, Activity, FileText, LogOut, Tractor } from 'lucide-react'
import { cn } from '@/lib/utils'
import { signOut } from 'next-auth/react'

const navigation = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
    { name: 'Treatments', href: '/treatments', icon: Sprout },
    { name: 'Harvest', href: '/harvest', icon: Tractor },
    { name: 'Sales', href: '/sales', icon: ShoppingCart },
    { name: 'Reports', href: '/reports', icon: FileText },
]

export default function AppSidebar() {
    const pathname = usePathname()

    return (
        <div className="flex h-full w-64 flex-col bg-emerald-900 text-white">
            <div className="flex h-16 items-center px-6 font-bold text-xl tracking-tight">
                <Sprout className="mr-2 h-6 w-6 text-emerald-400" />
                AgroAtlas
            </div>

            <div className="flex-1 overflow-y-auto py-4">
                <nav className="space-y-1 px-2">
                    {navigation.map((item) => {
                        const isActive = pathname === item.href
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={cn(
                                    'group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors',
                                    isActive
                                        ? 'bg-emerald-800 text-white'
                                        : 'text-emerald-100 hover:bg-emerald-800 hover:text-white'
                                )}
                            >
                                <item.icon className="mr-3 h-5 w-5 flex-shrink-0" aria-hidden="true" />
                                {item.name}
                            </Link>
                        )
                    })}
                </nav>
            </div>

            <div className="border-t border-emerald-800 p-4">
                <button
                    onClick={() => signOut()}
                    className="group flex w-full items-center px-3 py-2 text-sm font-medium text-emerald-100 hover:bg-emerald-800 hover:text-white rounded-md transition-colors"
                >
                    <LogOut className="mr-3 h-5 w-5 flex-shrink-0" aria-hidden="true" />
                    Sign Out
                </button>
            </div>
        </div>
    )
}
