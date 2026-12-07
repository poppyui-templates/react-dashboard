import { useState } from 'react'
import { Icon } from './Icon.tsx'
import './SearchField.css'

export function SearchField({
  placeholder = 'Search here',
  label = 'Search',
  className,
}: {
  placeholder?: string
  label?: string
  className?: string
}) {
  const [value, setValue] = useState('')

  return (
    <div className={['search-host', className].filter(Boolean).join(' ')}>
      <label className="input input-sm search-field">
        <Icon name="search" size="sm" />
        <input
          type="search"
          placeholder={placeholder}
          aria-label={label}
          value={value}
          onChange={(event) => setValue(event.target.value)}
        />
      </label>
    </div>
  )
}
