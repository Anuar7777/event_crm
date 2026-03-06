'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card'
import { Badge } from '@/app/components/ui/badge'
import { Progress } from '@/app/components/ui/progress'
import {
	BarChart,
	Bar,
	XAxis,
	YAxis,
	CartesianGrid,
	Tooltip,
	Legend,
	ResponsiveContainer,
	PieChart,
	Pie,
	Cell,
} from 'recharts'
import { User, TrendingUp, ClockIcon, Activity } from 'lucide-react'
import { useT } from '@/app/providers/language'

const cityData = [
	{ city: 'Алматы', registrations: 450, arrivals: 387 },
	{ city: 'Астана', registrations: 320, arrivals: 298 },
	{ city: 'Шымкент', registrations: 180, arrivals: 165 },
	{ city: 'Актау', registrations: 95, arrivals: 82 },
]

const topReferrers = [
	{ name: 'Амангелді Данияр', referrals: 45, value: 45 },
	{ name: 'Серікбай Аружан', referrals: 38, value: 38 },
	{ name: 'Болатұлы Нұрсұлтан', referrals: 32, value: 32 },
	{ name: 'Оспанова Меруерт', referrals: 28, value: 28 },
	{ name: 'Қасымбек Әлихан', referrals: 21, value: 21 },
]

const recentScans = [
	{
		id: 1,
		guest: 'Амангелді Данияр',
		staff: 'Алексеев Алексей',
		time: '06.03.2026 14:32:15',
		city: 'Алматы',
	},
	{
		id: 2,
		guest: 'Серікбай Аружан',
		staff: 'Камалова Айгуль',
		time: '06.03.2026 14:28:42',
		city: 'Астана',
	},
	{
		id: 3,
		guest: 'Болатұлы Нұрсұлтан',
		staff: 'Алексеев Алексей',
		time: '06.03.2026 14:25:18',
		city: 'Алматы',
	},
	{
		id: 4,
		guest: 'Оспанова Меруерт',
		staff: 'Нурланова Дина',
		time: '06.03.2026 14:20:07',
		city: 'Алматы',
	},
	{
		id: 5,
		guest: 'Қасымбек Әлихан',
		staff: 'Камалова Айгуль',
		time: '06.03.2026 14:15:33',
		city: 'Астана',
	},
]

const COLORS = ['#4d2180', '#ffb342', '#7c3aed', '#f59e0b', '#8b5cf6']

export function AnalyticsDashboard(): React.ReactElement {
	const t = useT()
	const totalRegistrations = 1045
	const totalArrivals = 932
	const attendanceRate = ((totalArrivals / totalRegistrations) * 100).toFixed(1)
	const peakArrivalTime = '14:00 - 15:00'

	return (
		<div className="space-y-6">
			<div>
				<h1 className="text-slate-900 mb-2">{t('admin.analytics.title')}</h1>
				<p className="text-muted-foreground">{t('admin.analytics.subtitle')}</p>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
				<Card className="shadow-sm border">
					<CardHeader className="flex flex-row items-center justify-between pb-2">
						<CardTitle className="text-sm text-muted-foreground">
							{t('admin.analytics.totalRegistrations')}
						</CardTitle>
						<User className="h-4 w-4 text-primary" />
					</CardHeader>
					<CardContent>
						<div className="text-2xl text-slate-900">{totalRegistrations}</div>
						<p className="text-xs text-muted-foreground mt-1">
							{t('admin.analytics.totalRegistrationsHint')}
						</p>
					</CardContent>
				</Card>

				<Card className="shadow-sm border">
					<CardHeader className="flex flex-row items-center justify-between pb-2">
						<CardTitle className="text-sm text-muted-foreground">
							{t('admin.analytics.attendanceRate')}
						</CardTitle>
						<TrendingUp className="h-4 w-4 text-accent" />
					</CardHeader>
					<CardContent>
						<div className="text-2xl text-slate-900">{attendanceRate}%</div>
						<Progress value={parseFloat(attendanceRate)} className="mt-2" />
						<p className="text-xs text-muted-foreground mt-1">
							{totalArrivals} из {totalRegistrations} прибыли
						</p>
					</CardContent>
				</Card>

				<Card className="shadow-sm border">
					<CardHeader className="flex flex-row items-center justify-between pb-2">
						<CardTitle className="text-sm text-muted-foreground">
							{t('admin.analytics.peakTime')}
						</CardTitle>
						<ClockIcon className="h-4 w-4 text-primary" />
					</CardHeader>
					<CardContent>
						<div className="text-2xl text-slate-900">{peakArrivalTime}</div>
						<p className="text-xs text-muted-foreground mt-1">
							{t('admin.analytics.peakTimeHint')}
						</p>
					</CardContent>
				</Card>
			</div>

			<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
				<Card className="shadow-sm border">
					<CardHeader>
						<CardTitle className="text-slate-900">
							{t('admin.analytics.cityChartTitle')}
						</CardTitle>
						<p className="text-sm text-muted-foreground">
							{t('admin.analytics.cityChartSubtitle')}
						</p>
					</CardHeader>
					<CardContent>
						<ResponsiveContainer width="100%" height={300}>
							<BarChart data={cityData}>
								<CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
								<XAxis dataKey="city" tick={{ fill: '#64748b', fontSize: 12 }} />
								<YAxis tick={{ fill: '#64748b', fontSize: 12 }} />
								<Tooltip
									contentStyle={{
										backgroundColor: '#ffffff',
										border: '1px solid #e5e7eb',
										borderRadius: '8px',
										boxShadow: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
									}}
								/>
								<Legend />
								<Bar
									dataKey="registrations"
									fill="#4d2180"
									name={t('admin.analytics.registrations')}
									radius={[4, 4, 0, 0]}
								/>
								<Bar
									dataKey="arrivals"
									fill="#ffb342"
									name={t('admin.analytics.arrivals')}
									radius={[4, 4, 0, 0]}
								/>
							</BarChart>
						</ResponsiveContainer>
					</CardContent>
				</Card>

				<Card className="shadow-sm border">
					<CardHeader>
						<CardTitle className="text-slate-900">
							{t('admin.analytics.topReferrersTitle')}
						</CardTitle>
						<p className="text-sm text-muted-foreground">
							{t('admin.analytics.topReferrersSubtitle')}
						</p>
					</CardHeader>
					<CardContent>
						<div className="space-y-4">
							<ResponsiveContainer width="100%" height={200}>
								<PieChart>
									<Pie
										data={topReferrers}
										cx="50%"
										cy="50%"
										labelLine={false}
										label={({ name, percent }) =>
											`${name.split(' ')[0]} ${(percent * 100).toFixed(0)}%`
										}
										outerRadius={80}
										fill="#8884d8"
										dataKey="value"
									>
										{topReferrers.map((entry, index) => (
											<Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
										))}
									</Pie>
									<Tooltip />
								</PieChart>
							</ResponsiveContainer>
							<div className="space-y-2">
								{topReferrers.map((referrer, index) => (
									<div
										key={index}
										className="flex items-center justify-between p-2 bg-slate-50 rounded-lg border"
									>
										<div className="flex items-center gap-3">
											<div
												className="w-2 h-2 rounded-full"
												style={{
													backgroundColor: COLORS[index % COLORS.length],
												}}
											/>
											<span className="text-sm text-slate-900">{referrer.name}</span>
										</div>
										<Badge className="bg-accent text-accent-foreground shadow-sm">
											{referrer.referrals}
										</Badge>
									</div>
								))}
							</div>
						</div>
					</CardContent>
				</Card>
			</div>

			<Card className="shadow-sm border">
				<CardHeader>
					<CardTitle className="text-slate-900 flex items-center gap-2">
						<Activity className="h-5 w-5 text-primary" />
						{t('admin.analytics.recentScansTitle')}
					</CardTitle>
					<p className="text-sm text-muted-foreground">
						{t('admin.analytics.recentScansSubtitle')}
					</p>
				</CardHeader>
				<CardContent>
					<div className="space-y-3">
						{recentScans.map((scan) => (
							<div
								key={scan.id}
								className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border"
							>
								<div className="flex-1">
									<div className="flex items-center gap-2 mb-1">
										<span className="text-sm text-slate-900">{scan.guest}</span>
										<Badge variant="outline" className="text-xs">
											{scan.city}
										</Badge>
									</div>
									<p className="text-xs text-muted-foreground">
										{t('admin.analytics.scannedBy')} {scan.staff}
									</p>
								</div>
								<div className="text-right">
									<p className="text-xs text-muted-foreground font-mono">{scan.time}</p>
								</div>
							</div>
						))}
					</div>
				</CardContent>
			</Card>
		</div>
	)
}
