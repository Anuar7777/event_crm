'use client'

import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card'
import { Button } from '@/app/components/ui/button'
import { Badge } from '@/app/components/ui/badge'
import { useT } from '@/app/providers/language'

export default function HomePage(): React.ReactElement {
	const t = useT()

	return (
		<div className="min-h-screen bg-background flex items-center justify-center p-4">
			<Card className="w-full max-w-md shadow-sm border">
				<CardHeader>
					<CardTitle className="text-center text-slate-900">{t('home.title')}</CardTitle>
					<CardDescription className="text-center">{t('home.subtitle')}</CardDescription>
				</CardHeader>
				<CardContent className="space-y-3">
					<div className="mb-4">
						<Badge className="w-full justify-center py-2">{t('home.guestSection')}</Badge>
					</div>
					<Button asChild className="w-full h-11 shadow-sm" variant="outline">
						<Link href="/auth">{t('home.button.guestAuth')}</Link>
					</Button>
					<Button asChild className="w-full h-11 shadow-sm" variant="outline">
						<Link href="/otp">{t('home.button.otp')}</Link>
					</Button>
					<Button asChild className="w-full h-11 shadow-sm" variant="outline">
						<Link href="/profile">{t('home.button.profile')}</Link>
					</Button>

					<div className="my-4">
						<Badge className="w-full justify-center py-2">{t('home.staffSection')}</Badge>
					</div>
					<Button asChild className="w-full h-11 shadow-sm" variant="outline">
						<Link href="/staff/login">{t('home.button.staffLogin')}</Link>
					</Button>
					<Button asChild className="w-full h-11 shadow-sm" variant="outline">
						<Link href="/staff">{t('home.button.staffPortal')}</Link>
					</Button>

					<div className="my-4">
						<Badge className="w-full justify-center py-2">{t('home.adminSection')}</Badge>
					</div>
					<Button asChild className="w-full h-11 shadow-sm" variant="outline">
						<Link href="/admin">{t('home.button.adminPortal')}</Link>
					</Button>
				</CardContent>
			</Card>
		</div>
	)
}
