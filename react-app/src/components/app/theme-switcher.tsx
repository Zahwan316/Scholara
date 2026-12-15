import { Check, ChevronDown, Palette } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { THEMES, useTheme } from '@/lib/theme'
import { cn } from '@/lib/utils'

export function ThemeSwitcher({ className }: { className?: string }) {
  const { theme, setTheme, currentTheme } = useTheme()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label={`Pilih tema tampilan (saat ini: ${currentTheme.name})`}
          className={cn(
            'brutal-btn inline-flex min-h-[40px] items-center gap-2 rounded-[4px] bg-white px-3 py-1.5 text-[12px] font-extrabold text-[#111111]',
            className,
          )}
        >
          <Palette className="size-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
          <span className="hidden sm:inline">{currentTheme.shortLabel}</span>
          <span className="flex items-center -space-x-1" aria-hidden="true">
            {currentTheme.swatches.map((hex, index) => (
              <span
                key={index}
                data-ui="theme-swatch"
                className="size-2.5 rounded-full border border-[#111111]"
                style={{ backgroundColor: hex }}
              />
            ))}
          </span>
          <ChevronDown className="size-3.5 opacity-75" strokeWidth={2.5} aria-hidden="true" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-72 rounded-[6px] border-2 border-[#111111] bg-white p-1.5 shadow-[4px_4px_0px_#111111]"
      >
        <DropdownMenuLabel className="px-2 py-1.5 font-[family-name:var(--font-mono)] text-[10.5px] font-bold tracking-wider text-[#4B5563] uppercase">
          Pilih Gaya Desain (7 Tema)
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="bg-[#111111]/20" />
        {THEMES.map((item) => {
          const active = item.id === theme
          return (
            <DropdownMenuItem
              key={item.id}
              onClick={() => setTheme(item.id)}
              className={cn(
                'flex cursor-pointer items-start gap-2.5 rounded-[4px] px-2.5 py-2 transition-colors',
                active ? 'bg-[#FACC15]/40 font-bold text-[#111111]' : 'hover:bg-[#FFFDF5]',
              )}
            >
              <div className="mt-0.5 flex shrink-0 items-center -space-x-1" aria-hidden="true">
                {item.swatches.map((hex, index) => (
                  <span
                    key={index}
                    data-ui="theme-swatch"
                    className="size-3 rounded-full border border-[#111111]"
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[12.5px] leading-tight font-bold text-[#111111]">
                  {item.name}
                </p>
                <p className="mt-0.5 truncate text-[10.5px] font-normal text-[#4B5563]">
                  {item.description}
                </p>
              </div>
              {active ? <Check className="mt-0.5 size-4 shrink-0 text-[#111111]" strokeWidth={2.5} /> : null}
            </DropdownMenuItem>
          )
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
