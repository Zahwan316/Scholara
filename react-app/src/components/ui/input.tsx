import * as React from "react"
import { cn } from "cn"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-9 w-full min-w-0 rounded-[4px] border-2 border-[#111111] bg-white px-3 py-1 text-base font-medium text-[#111111] transition-all outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-bold file:text-[#111111] placeholder:text-[#4B5563] focus-visible:shadow-[3px_3px_0px_#38BDF8] disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-neutral-100 disabled:opacity-60 aria-invalid:border-[#FB7185] md:text-sm",
        className
      )}
      {...props}
    />
  )
}

export { Input }
