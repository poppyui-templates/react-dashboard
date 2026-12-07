type AvatarSize = 'sm' | 'md' | 'lg'

export function UserAvatar({
  initials = '??',
  label,
  src = null,
  size = 'md',
  online = false,
}: {
  initials?: string
  label: string
  src?: string | null
  size?: AvatarSize
  online?: boolean
}) {
  const className = ['avatar', size === 'md' ? '' : `avatar-${size}`, online ? 'avatar-online' : '']
    .filter(Boolean)
    .join(' ')

  if (src) {
    return <img className={className} src={src} alt={label} />
  }

  return (
    <span className={className} role="img" aria-label={label}>
      {initials}
    </span>
  )
}
