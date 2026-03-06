import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Toaster } from 'sonner'
import './globals.css'
import { AppShell } from '@/app/providers/app-shell'

const inter = Inter({
	subsets: ['latin', 'cyrillic'],
	variable: '--font-inter',
	display: 'swap',
})

export const metadata: Metadata = {
	title: 'Birlik CRM',
	description: 'Event CRM — гости, сотрудники, админ-портал',
}

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<html lang="ru">
			<body className={`${inter.variable} font-sans antialiased`}>
				<AppShell>{children}</AppShell>
				<Toaster richColors position="top-center" />
			</body>
		</html>
	)
}
