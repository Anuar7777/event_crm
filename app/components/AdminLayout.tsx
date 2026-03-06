'use client'

import type { ReactNode } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from '@/app/components/ui/button'
import { UserCog, Settings, LogOut, BarChart3 } from 'lucide-react'
import { useT } from '@/app/providers/language'

interface AdminLayoutProps {
	children: ReactNode
}

export function AdminLayout({ children }: AdminLayoutProps): React.ReactElement {
	const pathname = usePathname()
	const t = useT()

	const menuItems = [
		{ id: 'analytics', path: '/admin', label: t('admin.nav.analytics'), icon: BarChart3 },
		{ id: 'staff', path: '/admin/staff', label: t('admin.nav.staff'), icon: UserCog },
		{ id: 'settings', path: '/admin/settings', label: t('admin.nav.settings'), icon: Settings },
	]

	return (
		<div className="flex h-screen bg-background">
			<div className="w-64 bg-sidebar text-sidebar-foreground flex flex-col shadow-sm border-r">
				<div className="p-6 border-b border-sidebar-border">
					<h2 className="text-sidebar-foreground">Birlik CRM</h2>
					<p className="text-xs text-sidebar-foreground/70 mt-1">{t('admin.layout.subtitle')}</p>
				</div>

				<nav className="flex-1 p-4 space-y-2">
					{menuItems.map((item) => {
						const Icon = item.icon
						const isActive =
							item.path === '/admin' ? pathname === '/admin' : pathname.startsWith(item.path)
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
							{t('admin.logout')}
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
