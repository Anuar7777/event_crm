declare module 'lucide-react' {
  import type * as React from 'react'

  export type LucideIcon = React.ComponentType<React.SVGProps<SVGSVGElement>>

  export const Activity: LucideIcon
  export const ArrowLeft: LucideIcon
  export const BarChart3: LucideIcon
  export const Building2: LucideIcon
  export const CalendarIcon: LucideIcon
  export const Camera: LucideIcon
  export const Check: LucideIcon
  export const CheckCircle2: LucideIcon
  export const CheckIcon: LucideIcon
  export const ChevronDownIcon: LucideIcon
  export const ChevronLeft: LucideIcon
  export const ChevronRight: LucideIcon
  export const ChevronUpIcon: LucideIcon
  export const ClockIcon: LucideIcon
  export const Copy: LucideIcon
  export const Download: LucideIcon
  export const Eye: LucideIcon
  export const EyeOff: LucideIcon
  export const FileText: LucideIcon
  export const History: LucideIcon
  export const KeyRound: LucideIcon
  export const LayoutDashboard: LucideIcon
  export const LogOut: LucideIcon
  export const MapPin: LucideIcon
  export const MinusIcon: LucideIcon
  export const MoreHorizontal: LucideIcon
  export const RefreshCw: LucideIcon
  export const Scan: LucideIcon
  export const Search: LucideIcon
  export const Settings: LucideIcon
  export const TrendingUp: LucideIcon
  export const User: LucideIcon
  export const UserCog: LucideIcon
  export const UserPlus: LucideIcon
  export const Users: LucideIcon
  export const XCircle: LucideIcon
  export const XIcon: LucideIcon
}

declare module 'react-qr-code' {
  import type * as React from 'react'

  const QRCode: React.ComponentType<{
    value: string
    size?: number
    level?: 'L' | 'M' | 'Q' | 'H'
    bgColor?: string
    fgColor?: string
    [key: string]: unknown
  }>

  export default QRCode
}

declare module 'react-day-picker' {
  import type * as React from 'react'

  export interface DateRange {
    from?: Date
    to?: Date
  }

  export interface DayPickerProps {
    mode?: 'single' | 'multiple' | 'range'
    selected?: Date | Date[] | DateRange
    defaultMonth?: Date
    numberOfMonths?: number
    onSelect?: (value: DateRange | undefined) => void
    className?: string
    classNames?: Record<string, string>
    showOutsideDays?: boolean
    components?: Record<string, React.ComponentType<{ className?: string; [key: string]: unknown }>>
    [key: string]: unknown
  }

  export function DayPicker(props: DayPickerProps): React.ReactElement
}

declare module '@radix-ui/react-label' {
  import type * as React from 'react'

  export const Root: React.ComponentType<React.ComponentProps<'label'>>
}

declare module '@radix-ui/react-slot' {
  import type * as React from 'react'

  export const Slot: React.ComponentType<React.HTMLAttributes<HTMLElement> & Record<string, unknown>>
}

declare module 'react-hook-form' {
  import type * as React from 'react'

  export type FieldValues = Record<string, unknown>
  export type FieldPath<TFieldValues extends FieldValues = FieldValues> = keyof TFieldValues & string

  export interface ControllerProps<
    TFieldValues extends FieldValues = FieldValues,
    TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  > {
    name: TName
    control?: unknown
    render: (props: { field: { value: unknown; onChange: (value: unknown) => void } }) => React.ReactElement
    [key: string]: unknown
  }

  export const Controller: <TFieldValues extends FieldValues, TName extends FieldPath<TFieldValues>>(
    props: ControllerProps<TFieldValues, TName>,
  ) => React.ReactElement | null

  export const FormProvider: React.ComponentType<{ children?: React.ReactNode }>

  export function useFormContext(): {
    getFieldState: (name: string, formState: unknown) => { error?: { message?: string } }
  }

  export function useFormState(props: { name: string }): unknown
}

