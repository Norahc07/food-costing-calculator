import { useState, useRef, useEffect } from 'react'
import { RiArrowDropDownLine, RiArrowDropUpLine } from 'react-icons/ri'

const Select = ({ label, name, value, onChange, options, required = false, className = '', error, disabled = false }) => {
  const [isOpen, setIsOpen] = useState(false)
  const selectRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (selectRef.current && !selectRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen])

  const handleFocus = () => {
    setIsOpen(true)
  }

  const handleBlur = () => {
    // Delay to allow onChange to fire first
    setTimeout(() => setIsOpen(false), 200)
  }

  const handleChange = (e) => {
    onChange(e)
    setIsOpen(false)
  }

  // Ensure value is a string
  const selectValue = value !== null && value !== undefined ? String(value) : ''

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <div className="relative" ref={selectRef}>
        <select
          id={name}
          name={name}
          value={selectValue}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          required={required}
          disabled={disabled || !options || options.length === 0}
          className={`w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent appearance-none bg-white cursor-pointer transition-colors ${error ? 'border-red-500' : ''} ${disabled || (!options || options.length === 0) ? 'bg-gray-100 cursor-not-allowed' : ''} ${className}`}
        >
          <option value="">{options && options.length > 0 ? `Select ${label}` : `No ${label} available`}</option>
          {options && options.length > 0 && options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
          {isOpen ? (
            <RiArrowDropUpLine className="h-5 w-5 text-gray-500" />
          ) : (
            <RiArrowDropDownLine className="h-5 w-5 text-gray-500" />
          )}
        </div>
      </div>
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
      {options && options.length === 0 && (
        <p className="mt-1 text-sm text-gray-500">No recipes available. Please add a recipe first.</p>
      )}
    </div>
  )
}

export default Select

