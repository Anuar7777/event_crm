'use client'

import { useState } from 'react'
import Link from 'next/link'
import QRCode from 'react-qr-code'
import { Card, CardContent, CardHeader } from '@/app/components/ui/card'
import { Badge } from '@/app/components/ui/badge'
import { Button } from '@/app/components/ui/button'
import { Input } from '@/app/components/ui/input'
import { LogOut, User, Check, Copy } from 'lucide-react'
import { useT } from '@/app/providers/language'

export function UserProfile(): React.ReactElement {
	const userName = 'Жубаев Арманбай Сапарбаевич'
	const userId = 'USER-2024-001234'
	const referralLink = 'https://event.kz/?ref=nXCcEblxbDaI'
	const [copied, setCopied] = useState(false)
	const t = useT()

	const handleCopyLink = (): void => {
		navigator.clipboard.writeText(referralLink)
		setCopied(true)
		setTimeout(() => setCopied(false), 2000)
	}

	const renderCopyButtonContent = (): React.ReactElement => {
		if (!copied) {
			return (
				<>
					<Copy className="mr-2 h-4 w-4" />
					{t('profile.copy')}
				</>
			)
		}

		return (
			<>
				<Check className="mr-2 h-4 w-4" />
				{t('profile.copied')}
			</>
		)
	}

	return (
		<div className="min-h-screen bg-background p-4">
			<div className="max-w-md mx-auto space-y-4 pt-8">
				<div className="flex justify-between items-center mb-6">
					<h1 className="text-slate-900">{t('profile.title')}</h1>
					<Button asChild variant="outline" size="icon" className="border shadow-sm">
						<Link href="/">
							<LogOut className="h-4 w-4" />
						</Link>
					</Button>
				</div>

				<Card className="shadow-sm border">
					<CardHeader className="pb-4">
						<div className="flex items-center gap-4">
							<div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center border shadow-sm">
								<User className="h-8 w-8 text-primary" />
							</div>
							<div className="flex-1">
								<h3 className="text-slate-900 mb-1">{userName}</h3>
								<p className="text-sm text-muted-foreground">ID: {userId}</p>
							</div>
						</div>
					</CardHeader>
					<CardContent className="space-y-6">
						<div className="flex items-center gap-2">
							<span className="text-sm text-muted-foreground">{t('profile.statusLabel')}</span>
							<Badge className="bg-accent text-accent-foreground shadow-sm">
								{t('profile.statusActive')}
							</Badge>
						</div>

						<div className="flex flex-col items-center gap-4 py-4">
							<div className="bg-white p-4 border shadow-sm rounded-lg">
								<QRCode
									value={userId}
									size={200}
									style={{ height: 'auto', maxWidth: '100%', width: '100%' }}
									level="H"
									fgColor="#0f172a"
									bgColor="#ffffff"
								/>
							</div>
							<p className="text-sm text-muted-foreground text-center">{t('profile.qrHint')}</p>
						</div>
					</CardContent>
				</Card>

				<Card className="shadow-sm border">
					<CardHeader>
						<h3 className="text-slate-900">{t('profile.inviteTitle')}</h3>
						<p className="text-sm text-muted-foreground mt-1">{t('profile.inviteDescription')}</p>
					</CardHeader>
					<CardContent className="space-y-3">
						<div className="space-y-2">
							<Input
								value={referralLink}
								readOnly
								className="border shadow-sm bg-slate-50 font-mono text-sm"
							/>
						</div>
						<Button onClick={handleCopyLink} className="w-full h-11 shadow-sm">
							{renderCopyButtonContent()}
						</Button>
					</CardContent>
				</Card>

				<Card className="shadow-sm border">
					<CardContent className="pt-6">
						<div className="space-y-3">
							<div className="flex justify-between py-2 border-b">
								<span className="text-sm text-muted-foreground">{t('profile.phoneLabel')}</span>
								<span className="text-sm text-slate-900">+7 (777) 123-45-67</span>
							</div>
							<div className="flex justify-between py-2 border-b">
								<span className="text-sm text-muted-foreground">{t('profile.emailLabel')}</span>
								<span className="text-sm text-slate-900">user@example.com</span>
							</div>
							<div className="flex justify-between py-2">
								<span className="text-sm text-muted-foreground">{t('profile.regionLabel')}</span>
								<span className="text-sm text-slate-900">Алматы</span>
							</div>
						</div>
					</CardContent>
				</Card>
			</div>
		</div>
	)
}
