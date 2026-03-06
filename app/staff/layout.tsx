import { StaffLayout } from '@/app/components/StaffLayout'

export default function StaffLayoutWrapper({
	children,
}: {
	children: React.ReactNode
}): React.ReactElement {
	return <StaffLayout>{children}</StaffLayout>
}
