'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card'
import { Button } from '@/app/components/ui/button'
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/app/components/ui/input-otp'
import { useT } from '@/app/providers/language'

export function OTPScreen(): React.ReactElement {
	const router = useRouter()
	const [value, setValue] = useState('')
	const [countdown, setCountdown] = useState(60)
	const t = useT()

	useEffect(() => {
		if (countdown > 0) {
			const timer = setTimeout(() => setCountdown(countdown - 1), 1000)
			return () => clearTimeout(timer)
		}
	}, [countdown])

	const handleComplete = (code: string): void => {
		setValue(code)
		if (code.length === 4) {
			setTimeout(() => {
				router.push('/profile')
			}, 500)
		}
	}

	return (
		<div className="min-h-screen bg-background flex items-center justify-center p-4">
			<Card className="w-full max-w-md shadow-sm border">
				<CardHeader>
					<CardTitle className="text-center">{t('otp.title')}</CardTitle>
					<CardDescription className="text-center">{t('otp.description')}</CardDescription>
				</CardHeader>
				<CardContent className="space-y-6">
					<div className="flex justify-center">
						<InputOTP maxLength={4} value={value} onChange={handleComplete} className="gap-2">
							<InputOTPGroup className="gap-2">
								<InputOTPSlot index={0} className="w-14 h-14 text-lg border shadow-sm" />
								<InputOTPSlot index={1} className="w-14 h-14 text-lg border shadow-sm" />
								<InputOTPSlot index={2} className="w-14 h-14 text-lg border shadow-sm" />
								<InputOTPSlot index={3} className="w-14 h-14 text-lg border shadow-sm" />
							</InputOTPGroup>
						</InputOTP>
					</div>

					<div className="text-center">
						<p className="text-sm text-muted-foreground">
							{countdown > 0 ? (
								<>
									{t('otp.resendIn')}{' '}
									<span className="text-foreground">{countdown}с</span>
								</>
							) : (
								<Button variant="link" className="p-0 h-auto text-primary">
									{t('otp.resend')}
								</Button>
							)}
						</p>
					</div>

					<Button asChild variant="outline" className="w-full h-11">
						<Link href="/auth">{t('otp.back')}</Link>
					</Button>
				</CardContent>
			</Card>
		</div>
	)
}
