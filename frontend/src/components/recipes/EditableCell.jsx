import { useState } from 'react'

const EditableCell = ({ value, onSave, type = 'number', min = 0, step = '1' }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [editValue, setEditValue] = useState(value)

  const handleBlur = () => {
    const numValue = type === 'number' ? parseFloat(editValue) || 0 : editValue
    onSave(numValue)
    setIsEditing(false)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleBlur()
    } else if (e.key === 'Escape') {
      setEditValue(value)
      setIsEditing(false)
    }
  }

  if (isEditing) {
    return (
      <input
        type={type}
        value={editValue}
        onChange={(e) => setEditValue(e.target.value)}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        min={min}
        step={step}
        className="w-full px-2 py-1 border border-primary-500 rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
        autoFocus
      />
    )
  }

  return (
    <span
      onClick={() => setIsEditing(true)}
      className="cursor-pointer hover:bg-gray-100 px-2 py-1 rounded transition-colors"
      title="Click to edit"
    >
      {value}
    </span>
  )
}

export default EditableCell

