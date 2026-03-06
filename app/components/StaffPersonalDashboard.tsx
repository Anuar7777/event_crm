'use client'

import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card'
import { Scan, History, MapPin, Activity } from 'lucide-react'
import { useT } from '@/app/providers/language'

export function StaffPersonalDashboard(): React.ReactElement {
	const t = useT()
	const staffName = 'Камалова Айгуль'
	const myScansToday = 47
	const activeCity = 'Астана'

	return (
		<div className="space-y-6">
			<div>
				<h1 className="text-slate-900 mb-2">{t('staff.dashboard.title')}</h1>
				<p className="text-muted-foreground">{t('staff.dashboard.welcome', { name: staffName })}</p>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl">
				<Card className="shadow-sm border">
					<CardHeader className="pb-3">
						<CardTitle className="text-sm text-muted-foreground flex items-center gap-2">
							<Activity className="h-4 w-4" />
							{t('staff.dashboard.myScansToday')}
						</CardTitle>
					</CardHeader>
					<CardContent>
						<div className="text-4xl text-slate-900">{myScansToday}</div>
						<p className="text-sm text-muted-foreground mt-1">{t('staff.dashboard.scansTodayHint')}</p>
					</CardContent>
				</Card>

				<Card className="shadow-sm border">
					<CardHeader className="pb-3">
						<CardTitle className="text-sm text-muted-foreground flex items-center gap-2">
							<MapPin className="h-4 w-4" />
							{t('staff.dashboard.activeCity')}
						</CardTitle>
					</CardHeader>
					<CardContent>
						<div className="text-4xl text-slate-900">{activeCity}</div>
						<p className="text-sm text-muted-foreground mt-1">{t('staff.dashboard.activeCityHint')}</p>
					</CardContent>
				</Card>
			</div>

			<div className="max-w-2xl">
				<h3 className="text-slate-900 mb-4">{t('staff.dashboard.quickActions')}</h3>
				<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
					<Link href="/staff/scanner">
						<Card className="shadow-sm border cursor-pointer hover:shadow-md transition-shadow">
							<CardContent className="flex flex-col items-center justify-center p-8 text-center">
								<div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4 border shadow-sm">
									<Scan className="h-8 w-8 text-primary" />
								</div>
								<h4 className="text-slate-900 mb-2">{t('staff.dashboard.openScanner')}</h4>
								<p className="text-sm text-muted-foreground">{t('staff.dashboard.openScannerHint')}</p>
							</CardContent>
						</Card>
					</Link>

					<Link href="/staff/history">
						<Card className="shadow-sm border cursor-pointer hover:shadow-md transition-shadow">
							<CardContent className="flex flex-col items-center justify-center p-8 text-center">
								<div className="h-16 w-16 rounded-full bg-accent/10 flex items-center justify-center mb-4 border shadow-sm">
									<History className="h-8 w-8 text-accent" />
								</div>
								<h4 className="text-slate-900 mb-2">{t('staff.dashboard.historyTitle')}</h4>
								<p className="text-sm text-muted-foreground">{t('staff.dashboard.historyHint')}</p>
							</CardContent>
						</Card>
					</Link>
				</div>
			</div>

			<div className="max-w-2xl">
				<Card className="shadow-sm border">
					<CardHeader>
						<CardTitle className="text-slate-900">{t('staff.dashboard.summaryTitle')}</CardTitle>
					</CardHeader>
					<CardContent>
						<div className="space-y-3">
							<div className="flex justify-between py-2 border-b">
								<span className="text-sm text-muted-foreground">{t('staff.dashboard.summary.shiftStart')}</span>
								<span className="text-sm text-slate-900">09:00</span>
							</div>
							<div className="flex justify-between py-2 border-b">
								<span className="text-sm text-muted-foreground">{t('staff.dashboard.summary.firstScan')}</span>
								<span className="text-sm text-slate-900">09:15</span>
							</div>
							<div className="flex justify-between py-2 border-b">
								<span className="text-sm text-muted-foreground">{t('staff.dashboard.summary.lastScan')}</span>
								<span className="text-sm text-slate-900">14:32</span>
							</div>
							<div className="flex justify-between py-2">
								<span className="text-sm text-muted-foreground">{t('staff.dashboard.summary.totalScans')}</span>
								<span className="text-sm text-slate-900">{myScansToday}</span>
							</div>
						</div>
					</CardContent>
				</Card>
			</div>
		</div>
	)
}
