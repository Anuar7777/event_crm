import { AdminLayout } from '@/app/components/AdminLayout'

export default function AdminLayoutWrapper({
	children,
}: {
	children: React.ReactNode
}): React.ReactElement {
	return <AdminLayout>{children}</AdminLayout>
}
