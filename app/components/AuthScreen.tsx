'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card'
import { Input } from '@/app/components/ui/input'
import { Button } from '@/app/components/ui/button'
import { Label } from '@/app/components/ui/label'
import { useT } from '@/app/providers/language'

export function AuthScreen(): React.ReactElement {
	const router = useRouter()
	const [phone, setPhone] = useState('')
	const t = useT()

	const handleSendCode = (): void => {
		if (phone.length >= 10) {
			router.push('/otp')
		}
	}

	return (
		<div className="min-h-screen bg-background flex items-center justify-center p-4">
			<Card className="w-full max-w-md shadow-sm border">
				<CardHeader className="space-y-4">
					<CardTitle className="text-center">{t('auth.title')}</CardTitle>
					<CardDescription className="text-center">{t('auth.description')}</CardDescription>
				</CardHeader>
				<CardContent className="space-y-6">
					<div className="space-y-2">
						<Label htmlFor="phone">{t('auth.phoneLabel')}</Label>
						<Input
							id="phone"
							type="tel"
							placeholder={t('auth.phonePlaceholder')}
							value={phone}
							onChange={(e) => setPhone(e.target.value)}
							className="h-11 border"
						/>
					</div>
					<Button onClick={handleSendCode} className="w-full h-11" disabled={phone.length < 10}>
						{t('auth.sendCode')}
					</Button>
				</CardContent>
			</Card>
		</div>
	)
}
