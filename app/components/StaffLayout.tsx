'use client'

import type { ReactNode } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from '@/app/components/ui/button'
import { LayoutDashboard, Scan, History, LogOut } from 'lucide-react'
import { useT } from '@/app/providers/language'

interface StaffLayoutProps {
	children: ReactNode
}

export function StaffLayout({ children }: StaffLayoutProps): React.ReactElement {
	const pathname = usePathname()
	const t = useT()

	const menuItems = [
		{ id: 'dashboard', path: '/staff', label: t('staff.nav.dashboard'), icon: LayoutDashboard },
		{ id: 'scanner', path: '/staff/scanner', label: t('staff.nav.scanner'), icon: Scan },
		{ id: 'history', path: '/staff/history', label: t('staff.nav.history'), icon: History },
	]

	return (
		<div className="flex h-screen bg-background">
			<div className="w-64 bg-sidebar text-sidebar-foreground flex flex-col shadow-sm border-r">
				<div className="p-6 border-b border-sidebar-border">
					<h2 className="text-sidebar-foreground">Birlik CRM</h2>
					<p className="text-xs text-sidebar-foreground/70 mt-1">{t('staff.layout.subtitle')}</p>
				</div>

				<nav className="flex-1 p-4 space-y-2">
					{menuItems.map((item) => {
						const Icon = item.icon
						const isActive = pathname === item.path
						return (
							<Button
								key={item.id}
								variant="ghost"
								className={`w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent ${
									isActive ? 'bg-sidebar-accent' : ''
								}`}
								asChild
							>
								<Link href={item.path}>
									<Icon className="mr-3 h-4 w-4" />
									{item.label}
								</Link>
							</Button>
						)
					})}
				</nav>

				<div className="p-4 border-t border-sidebar-border">
					<Button
						variant="ghost"
						className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent"
						asChild
					>
						<Link href="/">
							<LogOut className="mr-3 h-4 w-4" />
							{t('staff.nav.logout')}
						</Link>
					</Button>
				</div>
			</div>

			<div className="flex-1 overflow-auto">
				<div className="p-6">{children}</div>
			</div>
		</div>
	)
}
