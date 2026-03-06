'use client'

import { useState } from 'react'
import Link from 'next/link'
import type { DateRange } from 'react-day-picker'
import { Card } from '@/app/components/ui/card'
import { Input } from '@/app/components/ui/input'
import { Button } from '@/app/components/ui/button'
import { Badge } from '@/app/components/ui/badge'
import { DateRangePicker } from '@/app/components/ui/date-range-picker'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs'
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from '@/app/components/ui/table'
import {
	Download,
	Search,
	Users,
	Activity,
	TrendingUp,
	KeyRound,
	FileText,
	UserCog,
	UserPlus,
} from 'lucide-react'
import { useT } from '@/app/providers/language'

const mockStaff = [
	{
		id: 'STAFF-001',
		name: 'Алексеев Алексей',
		email: 'alekseev@company.com',
		phone: '+7 (701) 234-56-78',
		city: 'Алматы',
		role: 'Администратор',
		status: 'active',
		lastLogin: '06.03.2026 14:32',
	},
	{
		id: 'STAFF-002',
		name: 'Камалова Айгуль',
		email: 'kamalova@company.com',
		phone: '+7 (702) 345-67-89',
		city: 'Астана',
		role: 'Сканер',
		status: 'active',
		lastLogin: '06.03.2026 12:15',
	},
	{
		id: 'STAFF-003',
		name: 'Сергеев Сергей',
		email: 'sergeev@company.com',
		phone: '+7 (705) 456-78-90',
		city: 'Шымкент',
		role: 'Сканер',
		status: 'inactive',
		lastLogin: '04.03.2026 09:45',
	},
	{
		id: 'STAFF-004',
		name: 'Нурланова Дина',
		email: 'nurlanova@company.com',
		phone: '+7 (707) 567-89-01',
		city: 'Алматы',
		role: 'Менеджер',
		status: 'active',
		lastLogin: '06.03.2026 13:50',
	},
]

const mockGuests = [
	{
		id: 'GUEST-001234',
		name: 'Иванов Иван',
		phone: '+7 (777) 123-45-67',
		city: 'Алматы',
		utmSource: 'facebook',
		registrationDate: '28.02.2026',
		checkinTime: '06.03.2026 14:32',
		status: 'checked-in',
		scannedBy: 'Алексеев Алексей',
	},
	{
		id: 'GUEST-001235',
		name: 'Петров Петр',
		phone: '+7 (777) 234-56-78',
		city: 'Астана',
		utmSource: 'google',
		registrationDate: '01.03.2026',
		checkinTime: '06.03.2026 13:15',
		status: 'checked-in',
		scannedBy: 'Камалова Айгуль',
	},
	{
		id: 'GUEST-001236',
		name: 'Сидорова Анна',
		phone: '+7 (777) 345-67-89',
		city: 'Шымкент',
		utmSource: 'instagram',
		registrationDate: '02.03.2026',
		checkinTime: null,
		status: 'registered',
		scannedBy: null,
	},
	{
		id: 'GUEST-001237',
		name: 'Кожахметов Ерлан',
		phone: '+7 (777) 456-78-90',
		city: 'Алматы',
		utmSource: 'direct',
		registrationDate: '03.03.2026',
		checkinTime: '06.03.2026 12:20',
		status: 'checked-in',
		scannedBy: 'Алексеев Алексей',
	},
	{
		id: 'GUEST-001238',
		name: 'Смирнова Ольга',
		phone: '+7 (777) 567-89-01',
		city: 'Актау',
		utmSource: 'email',
		registrationDate: '04.03.2026',
		checkinTime: '06.03.2026 11:05',
		status: 'checked-in',
		scannedBy: 'Нурланова Дина',
	},
	{
		id: 'GUEST-001239',
		name: 'Назарбаев Нурлан',
		phone: '+7 (777) 678-90-12',
		city: 'Астана',
		utmSource: 'referral',
		registrationDate: '05.03.2026',
		checkinTime: null,
		status: 'registered',
		scannedBy: null,
	},
]

export function GuestsStaffManagement(): React.ReactElement {
	const t = useT()
	const [searchQuery, setSearchQuery] = useState('')
	const [dateRange, setDateRange] = useState<DateRange | undefined>(undefined)
	const [activeTab, setActiveTab] = useState('guests')

	const filteredGuests = mockGuests.filter(
		(guest) =>
			guest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
			guest.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
			guest.phone.includes(searchQuery) ||
			guest.city.toLowerCase().includes(searchQuery.toLowerCase())
	)

	const filteredStaff = mockStaff.filter(
		(staff) =>
			staff.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
			staff.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
			staff.city.toLowerCase().includes(searchQuery.toLowerCase())
	)

	const getStatusBadge = (status: string): React.ReactElement => {
		switch (status) {
			case 'active':
			case 'checked-in': {
				const activeLabel =
					status === 'active'
						? t('admin.users.status.active')
						: t('admin.users.status.checkedIn')
				return (
					<Badge className="bg-accent text-accent-foreground shadow-sm">{activeLabel}</Badge>
				)
			}
			case 'inactive':
				return (
					<Badge variant="outline" className="shadow-sm">
						{t('admin.users.status.inactive')}
					</Badge>
				)
			case 'registered':
				return (
					<Badge variant="secondary" className="shadow-sm">
						{t('admin.users.status.registered')}
					</Badge>
				)
			default:
				return <Badge variant="outline">{status}</Badge>
		}
	}

	const getTotalStats = () => {
		if (activeTab === 'guests') {
			return {
				total: mockGuests.length,
				active: mockGuests.filter((g) => g.status === 'checked-in').length,
				today: mockGuests.filter((g) => g.checkinTime?.includes('06.03.2026')).length,
				scans: mockGuests.filter((g) => g.checkinTime).length,
			}
		}
		return {
			total: mockStaff.length,
			active: mockStaff.filter((s) => s.status === 'active').length,
			today: mockStaff.filter((s) => s.lastLogin?.includes('06.03.2026')).length,
			scans: 0,
		}
	}

	const stats = getTotalStats()
	const fourthStatLabel =
		activeTab === 'guests'
			? t('admin.users.scansOrOnline.guests')
			: t('admin.users.scansOrOnline.staff')

	return (
		<div className="space-y-6">
			<div>
				<h1 className="text-slate-900 mb-2">{t('admin.users.title')}</h1>
				<p className="text-muted-foreground">{t('admin.users.subtitle')}</p>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-4 gap-4">
				<Card className="p-4 shadow-sm border">
					<div className="flex items-center justify-between">
						<div>
							<p className="text-sm text-muted-foreground">{t('admin.users.total')}</p>
							<h3 className="text-slate-900 mt-1">{stats.total}</h3>
						</div>
						<Users className="h-8 w-8 text-primary" />
					</div>
				</Card>
				<Card className="p-4 shadow-sm border">
					<div className="flex items-center justify-between">
						<div>
							<p className="text-sm text-muted-foreground">{t('admin.users.active')}</p>
							<h3 className="text-slate-900 mt-1">{stats.active}</h3>
						</div>
						<Activity className="h-8 w-8 text-green-600" />
					</div>
				</Card>
				<Card className="p-4 shadow-sm border">
					<div className="flex items-center justify-between">
						<div>
							<p className="text-sm text-muted-foreground">{t('admin.users.today')}</p>
							<h3 className="text-slate-900 mt-1">{stats.today}</h3>
						</div>
						<TrendingUp className="h-8 w-8 text-accent" />
					</div>
				</Card>
				<Card className="p-4 shadow-sm border">
					<div className="flex items-center justify-between">
						<div>
							<p className="text-sm text-muted-foreground">{fourthStatLabel}</p>
							<h3 className="text-slate-900 mt-1">{stats.scans || stats.active}</h3>
						</div>
						<Activity className="h-8 w-8 text-primary" />
					</div>
				</Card>
			</div>

			<div className="flex flex-col sm:flex-row gap-4">
				<div className="flex-1 relative">
					<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
					<Input
						placeholder={t('admin.users.searchPlaceholder')}
						value={searchQuery}
						onChange={(e) => setSearchQuery(e.target.value)}
						className="pl-10 border shadow-sm"
					/>
				</div>
				<DateRangePicker
					date={dateRange}
					onDateChange={setDateRange}
					className="w-full sm:w-auto"
				/>
				<Button className="shadow-sm">
					<Download className="mr-2 h-4 w-4" />
					{t('admin.users.export')}
				</Button>
			</div>

			<Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
				<div className="flex items-center justify-between mb-4">
					<TabsList>
						<TabsTrigger value="guests" className="px-6">
							<Users className="mr-2 h-4 w-4" />
							{t('admin.users.tab.guests')}
						</TabsTrigger>
						<TabsTrigger value="staff" className="px-6">
							<UserCog className="mr-2 h-4 w-4" />
							{t('admin.users.tab.staff')}
						</TabsTrigger>
					</TabsList>

					{activeTab === 'staff' && (
						<Button asChild className="shadow-sm">
							<Link href="/admin/staff/create">
								<UserPlus className="mr-2 h-4 w-4" />
								{t('admin.users.addStaff')}
							</Link>
						</Button>
					)}
				</div>

				<TabsContent value="guests" className="mt-0">
					<Card className="shadow-sm border">
						<Table>
							<TableHeader>
								<TableRow className="bg-slate-50">
									<TableHead>{t('admin.users.table.guests.name')}</TableHead>
									<TableHead>{t('admin.users.table.guests.phone')}</TableHead>
									<TableHead>{t('admin.users.table.guests.city')}</TableHead>
									<TableHead>{t('admin.users.table.guests.utm')}</TableHead>
									<TableHead>{t('admin.users.table.guests.registration')}</TableHead>
									<TableHead>{t('admin.users.table.guests.checkin')}</TableHead>
									<TableHead>{t('admin.users.table.guests.scannedBy')}</TableHead>
									<TableHead>{t('admin.users.table.guests.status')}</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								{filteredGuests.map((guest) => (
									<TableRow key={guest.id} className="hover:bg-slate-50">
										<TableCell className="text-slate-900">{guest.name}</TableCell>
										<TableCell className="text-sm text-muted-foreground">{guest.phone}</TableCell>
										<TableCell className="text-slate-900">{guest.city}</TableCell>
										<TableCell className="text-sm">
											<Badge variant="outline" className="text-xs">
												{guest.utmSource}
											</Badge>
										</TableCell>
										<TableCell className="text-sm text-muted-foreground">
											{guest.registrationDate}
										</TableCell>
										<TableCell className="text-sm text-muted-foreground">
											{guest.checkinTime || '-'}
										</TableCell>
										<TableCell className="text-sm text-muted-foreground">
											{guest.scannedBy || '-'}
										</TableCell>
										<TableCell>{getStatusBadge(guest.status)}</TableCell>
									</TableRow>
								))}
							</TableBody>
						</Table>
					</Card>
				</TabsContent>

				<TabsContent value="staff" className="mt-0">
					<Card className="shadow-sm border">
						<Table>
							<TableHeader>
								<TableRow className="bg-slate-50">
									<TableHead>{t('admin.users.table.staff.name')}</TableHead>
									<TableHead>{t('admin.users.table.staff.email')}</TableHead>
									<TableHead>{t('admin.users.table.staff.phone')}</TableHead>
									<TableHead>{t('admin.users.table.staff.city')}</TableHead>
									<TableHead>{t('admin.users.table.staff.role')}</TableHead>
									<TableHead>{t('admin.users.table.staff.status')}</TableHead>
									<TableHead>{t('admin.users.table.staff.lastLogin')}</TableHead>
									<TableHead className="text-right">
										{t('admin.users.table.staff.actions')}
									</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								{filteredStaff.map((staff) => (
									<TableRow key={staff.id} className="hover:bg-slate-50">
										<TableCell className="text-slate-900">{staff.name}</TableCell>
										<TableCell className="text-sm text-muted-foreground font-mono">
											{staff.email}
										</TableCell>
										<TableCell className="text-sm text-muted-foreground">{staff.phone}</TableCell>
										<TableCell className="text-slate-900">{staff.city}</TableCell>
										<TableCell>
											<Badge variant="secondary" className="text-xs">
												{staff.role}
											</Badge>
										</TableCell>
										<TableCell>{getStatusBadge(staff.status)}</TableCell>
										<TableCell className="text-sm text-muted-foreground">
											{staff.lastLogin}
										</TableCell>
										<TableCell className="text-right">
											<div className="flex gap-2 justify-end">
												<Button variant="outline" size="sm" className="h-8 shadow-sm">
													<KeyRound className="h-3 w-3 mr-1" />
													{t('admin.users.actions.reset')}
												</Button>
												<Button variant="outline" size="sm" className="h-8 shadow-sm">
													<FileText className="h-3 w-3 mr-1" />
													{t('admin.users.actions.activity')}
												</Button>
											</div>
										</TableCell>
									</TableRow>
								))}
							</TableBody>
						</Table>
					</Card>
				</TabsContent>
			</Tabs>
		</div>
	)
}
