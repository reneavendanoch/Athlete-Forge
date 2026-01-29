"use client"

import {
    Toast,
    ToastClose,
    ToastDescription,
    ToastProvider,
    ToastTitle,
    ToastViewport,
} from "@/components/ui/toast"
import { useToast } from "@/components/ui/use-toast"

export function Toaster() {
    const { toasts } = useToast()

    return (
        <ToastProvider>
            {Array.isArray(toasts) && toasts.map(function (toast, index) {
                // Defensive check: Ensure toast is an object
                if (!toast || typeof toast !== 'object') return null

                const { id, title, description, action, onOpenChange, ...props } = toast as any
                // Fallback key if id is missing (shouldn't happen but preventive)
                const uniqueKey = id || `toast-${index}`;

                return (
                    <Toast key={uniqueKey} {...props}>
                        <div className="grid gap-1">
                            {title && <ToastTitle>{title}</ToastTitle>}
                            {description && (
                                <ToastDescription>{description}</ToastDescription>
                            )}
                        </div>
                        {action}
                        <ToastClose />
                    </Toast>
                )
            })}
            <ToastViewport />
        </ToastProvider>
    )
}
