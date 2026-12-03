import React from 'react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  text?: React.ReactNode
  loading?: boolean
}

function Button({ text, children, loading = false, ...props }: ButtonProps) {
  const content = children ?? text

  return (
    <button {...props}>
      {loading ? (
        <>
          {content}
          ...
        </>
      ) : (
        content
      )}
    </button>
  )
}

export default Button
