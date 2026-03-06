'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card'
import { Input } from '@/app/components/ui/input'
import { Button } from '@/app/components/ui/button'
import { Label } from '@/app/components/ui/label'
import { Checkbox } from '@/app/components/ui/checkbox'
import { Eye, EyeOff, Building2 } from 'lucide-react'
import { useT } from '@/app/providers/language'

export function StaffLogin(): React.ReactElement {
	const router = useRouter()
	const t = useT()
	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')
	const [showPassword, setShowPassword] = useState(false)
	const [keepLoggedIn, setKeepLoggedIn] = useState(false)

	const handleLogin = (): void => {
		if (email && password) {
			router.push('/staff')
		}
	}

	return (
		<div className="min-h-screen bg-background flex items-center justify-center p-4">
			<Card className="w-full max-w-md shadow-sm border">
				<CardHeader className="space-y-4">
					<div className="flex justify-center mb-4">
						<div className="h-16 w-16 rounded-lg bg-primary/10 flex items-center justify-center border shadow-sm">
							<Building2 className="h-8 w-8 text-primary" />
						</div>
					</div>
					<CardTitle className="text-center text-slate-900">{t('staff.login.title')}</CardTitle>
					<CardDescription className="text-center">{t('staff.login.subtitle')}</CardDescription>
				</CardHeader>
				<CardContent className="space-y-6">
					<div className="space-y-4">
						<div className="space-y-2">
							<Label htmlFor="email">{t('staff.login.emailLabel')}</Label>
							<Input
								id="email"
								type="text"
								placeholder={t('staff.login.emailPlaceholder')}
								value={email}
								onChange={(e) => setEmail(e.target.value)}
								className="h-11 border"
								autoComplete="username"
							/>
						</div>

						<div className="space-y-2">
							<Label htmlFor="password">{t('staff.login.passwordLabel')}</Label>
							<div className="relative">
								<Input
									id="password"
									type={showPassword ? 'text' : 'password'}
									placeholder={t('staff.login.passwordPlaceholder')}
									value={password}
									onChange={(e) => setPassword(e.target.value)}
									className="h-11 border pr-10"
									autoComplete="current-password"
								/>
								<button
									type="button"
									onClick={() => setShowPassword(!showPassword)}
									className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
								>
									{showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
								</button>
							</div>
						</div>

						<div className="flex items-center space-x-2">
							<Checkbox
								id="keep-logged-in"
								checked={keepLoggedIn}
								onCheckedChange={(checked) => setKeepLoggedIn(checked === true)}
							/>
							<Label
								htmlFor="keep-logged-in"
								className="text-sm text-muted-foreground cursor-pointer"
							>
								{t('staff.login.keepLoggedIn')}
							</Label>
						</div>
					</div>

					<Button
						onClick={handleLogin}
						className="w-full h-11 shadow-sm"
						disabled={!email || !password}
					>
						{t('staff.login.button')}
					</Button>

					<Button asChild variant="outline" className="w-full h-11">
						<Link href="/">{t('staff.login.back')}</Link>
					</Button>

					<div className="text-center">
						<Button asChild variant="link" className="text-sm text-primary p-0 h-auto">
							<Link href="/">{t('staff.login.forgot')}</Link>
						</Button>
					</div>
				</CardContent>
			</Card>
		</div>
	)
}
