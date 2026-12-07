import './Icon.css'

type IconSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

export function Icon({ name, size = 'md' }: { name: string; size?: IconSize }) {
  return (
    <span className="icon-host">
      <span className={`icon icon-${name} icon-${size}`} aria-hidden="true" />
    </span>
  )
}
