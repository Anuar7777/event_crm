'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/app/components/ui/card'
import { Button } from '@/app/components/ui/button'
import { Badge } from '@/app/components/ui/badge'
import {
	Sheet,
	SheetContent,
	SheetDescription,
	SheetHeader,
	SheetTitle,
} from '@/app/components/ui/sheet'
import { Camera, CheckCircle2, Scan, XCircle } from 'lucide-react'
import { useT } from '@/app/providers/language'

export function StaffScanner(): React.ReactElement {
	const t = useT()
	const [isDrawerOpen, setIsDrawerOpen] = useState(false)
	const [scanResult, setScanResult] = useState<{
		name: string
		id: string
		status: 'active' | 'inactive'
		city: string
	} | null>(null)

	const handleScan = (): void => {
		setScanResult({
			name: 'Жубаев Арманбай Сапарбаевич',
			id: 'USER-2024-001234',
			status: 'active',
			city: 'Алматы',
		})
		setIsDrawerOpen(true)
	}

	const handleConfirm = (): void => {
		setIsDrawerOpen(false)
		setScanResult(null)
	}

	const scanStatusLabel = scanResult?.status === 'active'
		? t('staff.scanner.status.active')
		: t('staff.scanner.status.inactive')

	const scanDetails =
		!isDrawerOpen || !scanResult ? null : (
			<div className="mt-6 space-y-4">
				<div className="space-y-3 p-4 bg-slate-50 rounded-lg border">
					<div className="flex justify-between">
						<span className="text-sm text-muted-foreground">{t('staff.scanner.field.name')}</span>
						<span className="text-sm text-slate-900">{scanResult.name}</span>
					</div>
					<div className="flex justify-between">
						<span className="text-sm text-muted-foreground">{t('staff.scanner.field.id')}</span>
						<span className="text-sm text-slate-900 font-mono">{scanResult.id}</span>
					</div>
					<div className="flex justify-between">
						<span className="text-sm text-muted-foreground">{t('staff.scanner.field.city')}</span>
						<span className="text-sm text-slate-900">{scanResult.city}</span>
					</div>
					<div className="flex justify-between items-center">
						<span className="text-sm text-muted-foreground">{t('staff.scanner.field.status')}</span>
						<Badge
							className={
								scanResult.status === 'active'
									? 'bg-accent text-accent-foreground shadow-sm'
									: 'bg-slate-200 text-slate-700'
							}
						>
							{scanStatusLabel}
						</Badge>
					</div>
				</div>

				<Button onClick={handleConfirm} className="w-full h-11 shadow-sm">
					{t('staff.scanner.confirm')}
				</Button>
			</div>
		)

	return (
		<div className="min-h-screen bg-background flex flex-col">
			<div className="flex-1 flex items-center justify-center p-4">
				<div className="w-full max-w-md">
					<Card className="shadow-sm border overflow-hidden">
						<CardContent className="p-0">
							<div className="aspect-square bg-slate-100 relative flex items-center justify-center">
								<div className="absolute inset-0 flex items-center justify-center">
									<div className="relative w-64 h-64 border-2 border-primary/50 rounded-lg">
										<div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-primary rounded-tl-lg" />
										<div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-primary rounded-tr-lg" />
										<div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-primary rounded-bl-lg" />
										<div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-primary rounded-br-lg" />
										<div className="absolute inset-0 flex items-center justify-center">
											<Camera className="h-16 w-16 text-muted-foreground" />
										</div>
									</div>
								</div>
								<div className="absolute bottom-4 left-0 right-0 text-center">
									<p className="text-sm text-muted-foreground bg-white/90 inline-block px-3 py-1 rounded-full">
										{t('staff.scanner.cameraHint')}
									</p>
								</div>
							</div>
						</CardContent>
					</Card>

					<div className="mt-6 flex justify-center">
						<Button size="lg" onClick={handleScan} className="h-14 px-8 shadow-sm">
							<Scan className="mr-2 h-5 w-5" />
							{t('staff.scanner.button')}
						</Button>
					</div>
				</div>
			</div>

			<Sheet open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
				<SheetContent side="bottom" className="h-auto max-w-md mx-auto rounded-t-lg">
					<SheetHeader className="text-left">
						<SheetTitle className="flex items-center gap-2">
							{scanResult?.status === 'active' ? (
								<CheckCircle2 className="h-5 w-5 text-green-600" />
							) : (
								<XCircle className="h-5 w-5 text-red-600" />
							)}
							{t('staff.scanner.resultTitle')}
						</SheetTitle>
						<SheetDescription>{t('staff.scanner.resultDescription')}</SheetDescription>
					</SheetHeader>
					{scanDetails}
				</SheetContent>
			</Sheet>
		</div>
	)
}
