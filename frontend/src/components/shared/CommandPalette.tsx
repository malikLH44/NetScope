import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { PanelLeft } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { navigationItems } from '../../app/navigation'

type Command = {
  id: string
  label: string
  hint: string
  icon: LucideIcon
  run: () => void
}

type CommandPaletteProps = {
  open: boolean
  onClose: () => void
  onToggleExplorer: () => void
}

function PaletteDialog({
  onClose,
  onToggleExplorer,
}: Omit<CommandPaletteProps, 'open'>) {
  const navigate = useNavigate()
  const inputRef = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const commands = useMemo<Command[]>(
    () => [
      ...navigationItems.map((item) => ({
        id: `go-${item.path}`,
        label: `Go to ${item.label}`,
        hint: item.path,
        icon: item.icon,
        run: () => navigate(item.path),
      })),
      {
        id: 'toggle-explorer',
        label: 'Toggle explorer',
        hint: 'view',
        icon: PanelLeft,
        run: onToggleExplorer,
      },
    ],
    [navigate, onToggleExplorer],
  )

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase()
    if (!needle) return commands
    return commands.filter((command) => command.label.toLowerCase().includes(needle))
  }, [commands, query])

  const execute = (command: Command | undefined) => {
    if (!command) return
    command.run()
    onClose()
  }

  return (
    <div className="palette-overlay" onMouseDown={onClose}>
      <div
        className="palette"
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <input
          ref={inputRef}
          className="palette-input"
          placeholder="Type a command or a view name"
          value={query}
          role="combobox"
          aria-expanded="true"
          aria-controls="palette-list"
          aria-activedescendant={results[activeIndex] ? `cmd-${results[activeIndex].id}` : undefined}
          onChange={(event) => {
            setQuery(event.target.value)
            setActiveIndex(0)
          }}
          onKeyDown={(event) => {
            if (event.key === 'ArrowDown') {
              event.preventDefault()
              setActiveIndex((index) => Math.min(index + 1, results.length - 1))
            } else if (event.key === 'ArrowUp') {
              event.preventDefault()
              setActiveIndex((index) => Math.max(index - 1, 0))
            } else if (event.key === 'Enter') {
              event.preventDefault()
              execute(results[activeIndex])
            } else if (event.key === 'Escape') {
              event.preventDefault()
              onClose()
            }
          }}
        />

        <ul id="palette-list" className="palette-list" role="listbox">
          {results.map((command, index) => {
            const Icon = command.icon
            return (
              <li
                key={command.id}
                id={`cmd-${command.id}`}
                role="option"
                aria-selected={index === activeIndex}
                className={`palette-item${index === activeIndex ? ' palette-item-active' : ''}`}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => execute(command)}
              >
                <Icon size={15} strokeWidth={1.7} />
                <span>{command.label}</span>
                <span className="palette-hint mono">{command.hint}</span>
              </li>
            )
          })}
          {results.length === 0 && <li className="palette-empty">No matching command</li>}
        </ul>
      </div>
    </div>
  )
}

function CommandPalette({ open, ...rest }: CommandPaletteProps) {
  if (!open) return null
  return <PaletteDialog {...rest} />
}

export default CommandPalette