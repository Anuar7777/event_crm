'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card'
import { Input } from '@/app/components/ui/input'
import { Button } from '@/app/components/ui/button'
import { Label } from '@/app/components/ui/label'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/app/components/ui/select'
import { RefreshCw } from 'lucide-react'
import { useT } from '@/app/providers/language'

export function CreateStaff(): React.ReactElement {
	const router = useRouter()
	const t = useT()
	const [fullName, setFullName] = useState('')
	const [phone, setPhone] = useState('')
	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')
	const [city, setCity] = useState('')
	const [role, setRole] = useState('')

	const generateRandomPassword = (): void => {
		const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%'
		let pass = ''
		for (let i = 0; i < 12; i++) {
			pass += chars.charAt(Math.floor(Math.random() * chars.length))
		}
		setPassword(pass)
	}

	const handleSave = (): void => {
		if (fullName && phone && email && password && city && role) {
			router.push('/admin/staff')
		}
	}

	return (
		<div className="space-y-6">
			<div>
				<h1 className="text-slate-900 mb-2">{t('admin.createStaff.title')}</h1>
				<p className="text-muted-foreground">{t('admin.createStaff.subtitle')}</p>
			</div>

			<div className="max-w-2xl">
				<Card className="shadow-sm border">
					<CardHeader>
						<CardTitle className="text-slate-900">{t('admin.createStaff.cardTitle')}</CardTitle>
					</CardHeader>
					<CardContent className="space-y-6">
						<div className="space-y-2">
							<Label htmlFor="fullName">{t('admin.createStaff.fullNameLabel')}</Label>
							<Input
								id="fullName"
								type="text"
								placeholder={t('admin.createStaff.fullNamePlaceholder')}
								value={fullName}
								onChange={(e) => setFullName(e.target.value)}
								className="border shadow-sm"
							/>
						</div>

						<div className="space-y-2">
							<Label htmlFor="phone">{t('admin.createStaff.phoneLabel')}</Label>
							<Input
								id="phone"
								type="tel"
								placeholder={t('admin.createStaff.phonePlaceholder')}
								value={phone}
								onChange={(e) => setPhone(e.target.value)}
								className="border shadow-sm"
							/>
						</div>

						<div className="space-y-2">
							<Label htmlFor="email">{t('admin.createStaff.emailLabel')}</Label>
							<Input
								id="email"
								type="email"
								placeholder={t('admin.createStaff.emailPlaceholder')}
								value={email}
								onChange={(e) => setEmail(e.target.value)}
								className="border shadow-sm"
							/>
						</div>

						<div className="space-y-2">
							<Label htmlFor="password">{t('admin.createStaff.passwordLabel')}</Label>
							<div className="flex gap-2">
								<Input
									id="password"
									type="text"
									placeholder={t('admin.createStaff.passwordPlaceholder')}
									value={password}
									onChange={(e) => setPassword(e.target.value)}
									className="border shadow-sm font-mono"
								/>
								<Button
									type="button"
									variant="outline"
									onClick={generateRandomPassword}
									className="shadow-sm"
								>
									<RefreshCw className="h-4 w-4 mr-2" />
									{t('admin.createStaff.generate')}
								</Button>
							</div>
						</div>

						<div className="space-y-2">
							<Label htmlFor="city">{t('admin.createStaff.cityLabel')}</Label>
							<Select value={city} onValueChange={setCity}>
								<SelectTrigger className="border shadow-sm">
									<SelectValue placeholder={t('admin.createStaff.cityPlaceholder')} />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="almaty">Алматы</SelectItem>
									<SelectItem value="astana">Астана</SelectItem>
									<SelectItem value="shymkent">Шымкент</SelectItem>
									<SelectItem value="aktau">Актау</SelectItem>
									<SelectItem value="all">Все города</SelectItem>
								</SelectContent>
							</Select>
						</div>

						<div className="space-y-2">
							<Label htmlFor="role">{t('admin.createStaff.roleLabel')}</Label>
							<Select value={role} onValueChange={setRole}>
								<SelectTrigger className="border shadow-sm">
									<SelectValue placeholder={t('admin.createStaff.rolePlaceholder')} />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="admin">{t('admin.createStaff.role.admin')}</SelectItem>
									<SelectItem value="staff">{t('admin.createStaff.role.staff')}</SelectItem>
								</SelectContent>
							</Select>
						</div>

						<div className="flex gap-4 pt-4">
							<Button
								variant="outline"
								onClick={() => router.push('/admin/staff')}
								className="flex-1 h-11 shadow-sm"
							>
								{t('admin.createStaff.cancel')}
							</Button>
							<Button
								onClick={handleSave}
								className="flex-1 h-11 shadow-sm"
								disabled={!fullName || !phone || !email || !password || !city || !role}
							>
								{t('admin.createStaff.save')}
							</Button>
						</div>
					</CardContent>
				</Card>
			</div>
		</div>
	)
}
