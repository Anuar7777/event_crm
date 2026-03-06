'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Card } from '@/app/components/ui/card'
import { Input } from '@/app/components/ui/input'
import { Button } from '@/app/components/ui/button'
import { Badge } from '@/app/components/ui/badge'
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from '@/app/components/ui/table'
import { ArrowLeft, Search } from 'lucide-react'
import { useT } from '@/app/providers/language'

const myScans = [
	{
		id: 1,
		guestName: 'Иванов Иван',
		phone: '+7 (777) 123-45-67',
		scanTime: '06.03.2026 14:32:15',
		status: 'checked-in',
	},
	{
		id: 2,
		guestName: 'Петров Петр',
		phone: '+7 (777) 234-56-78',
		scanTime: '06.03.2026 13:15:42',
		status: 'checked-in',
	},
	{
		id: 3,
		guestName: 'Сидорова Анна',
		phone: '+7 (777) 345-67-89',
		scanTime: '06.03.2026 12:45:18',
		status: 'checked-in',
	},
	{
		id: 4,
		guestName: 'Кожахметов Ерлан',
		phone: '+7 (777) 456-78-90',
		scanTime: '06.03.2026 12:20:07',
		status: 'checked-in',
	},
	{
		id: 5,
		guestName: 'Смирнова Ольга',
		phone: '+7 (777) 567-89-01',
		scanTime: '06.03.2026 11:55:33',
		status: 'checked-in',
	},
	{
		id: 6,
		guestName: 'Назарбаев Нурлан',
		phone: '+7 (777) 678-90-12',
		scanTime: '06.03.2026 11:30:22',
		status: 'checked-in',
	},
	{
		id: 7,
		guestName: 'Павлова Екатерина',
		phone: '+7 (777) 789-01-23',
		scanTime: '06.03.2026 11:10:45',
		status: 'checked-in',
	},
	{
		id: 8,
		guestName: 'Жанибеков Асхат',
		phone: '+7 (777) 890-12-34',
		scanTime: '06.03.2026 10:55:12',
		status: 'checked-in',
	},
	{
		id: 9,
		guestName: 'Алиев Руслан',
		phone: '+7 (777) 901-23-45',
		scanTime: '06.03.2026 10:40:08',
		status: 'checked-in',
	},
	{
		id: 10,
		guestName: 'Сергеева Мария',
		phone: '+7 (777) 012-34-56',
		scanTime: '06.03.2026 10:25:55',
		status: 'checked-in',
	},
]

export function StaffScanHistory(): React.ReactElement {
	const t = useT()
	const [searchQuery, setSearchQuery] = useState('')
	const staffName = 'Камалова Айгуль'

	const filteredScans = myScans.filter(
		(scan) =>
			scan.guestName.toLowerCase().includes(searchQuery.toLowerCase()) ||
			scan.phone.includes(searchQuery)
	)

	return (
		<div className="space-y-6">
			<div className="flex items-center gap-4">
				<Button variant="outline" size="icon" className="shadow-sm" asChild>
					<Link href="/staff">
						<ArrowLeft className="h-4 w-4" />
					</Link>
				</Button>
				<div className="flex-1">
					<h1 className="text-slate-900 mb-1">{t('staff.history.title')}</h1>
					<p className="text-sm text-muted-foreground">
						{t('staff.history.subtitle', { name: staffName })}
					</p>
				</div>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
				<Card className="p-4 shadow-sm border">
					<p className="text-sm text-muted-foreground">{t('staff.history.totalScans')}</p>
					<h3 className="text-2xl text-slate-900 mt-1">{myScans.length}</h3>
				</Card>
				<Card className="p-4 shadow-sm border">
					<p className="text-sm text-muted-foreground">{t('staff.history.today')}</p>
					<h3 className="text-2xl text-slate-900 mt-1">
						{myScans.filter((s) => s.scanTime.includes('06.03.2026')).length}
					</h3>
				</Card>
				<Card className="p-4 shadow-sm border">
					<p className="text-sm text-muted-foreground">{t('staff.history.firstScan')}</p>
					<h3 className="text-lg text-slate-900 mt-1">10:25</h3>
				</Card>
			</div>

			<div className="flex gap-4">
				<div className="flex-1 relative">
					<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
					<Input
						placeholder={t('staff.history.searchPlaceholder')}
						value={searchQuery}
						onChange={(e) => setSearchQuery(e.target.value)}
						className="pl-10 border shadow-sm"
					/>
				</div>
			</div>

			<Card className="shadow-sm border">
				<Table>
					<TableHeader>
						<TableRow className="bg-slate-50">
							<TableHead>{t('staff.history.table.guest')}</TableHead>
							<TableHead>{t('staff.history.table.phone')}</TableHead>
							<TableHead>{t('staff.history.table.time')}</TableHead>
							<TableHead>{t('staff.history.table.status')}</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{filteredScans.map((scan) => (
							<TableRow key={scan.id} className="hover:bg-slate-50">
								<TableCell className="text-slate-900">{scan.guestName}</TableCell>
								<TableCell className="text-sm text-muted-foreground font-mono">
									{scan.phone}
								</TableCell>
								<TableCell className="text-sm text-muted-foreground font-mono">
									{scan.scanTime}
								</TableCell>
								<TableCell>
									<Badge className="bg-accent text-accent-foreground shadow-sm">
										{t('staff.history.status.checkedIn')}
									</Badge>
								</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>
			</Card>

			<div className="flex justify-start">
				<Button variant="outline" className="shadow-sm" asChild>
					<Link href="/staff">
						<ArrowLeft className="mr-2 h-4 w-4" />
						{t('staff.history.backToDashboard')}
					</Link>
				</Button>
			</div>
		</div>
	)
}
