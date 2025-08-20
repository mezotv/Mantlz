'use client'

import C15TWrapper from "./c15t-wrapper"

interface ClientWrapperProps {
  children: React.ReactNode
}

export default function ClientWrapper({ children }: ClientWrapperProps) {
  return (
    <C15TWrapper>
      {children}
    </C15TWrapper>
  )
}