'use client'

import Image from 'next/image'
import { useState, useEffect } from 'react'

interface SchoolLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
  showText?: boolean
  textColor?: string
}

const sizeMap = {
  sm: { container: 'w-10 h-10', emoji: 'text-xl', image: 40 },
  md: { container: 'w-12 h-12', emoji: 'text-2xl', image: 48 },
  lg: { container: 'w-14 h-14', emoji: 'text-3xl', image: 56 },
  xl: { container: 'w-16 h-16', emoji: 'text-4xl', image: 64 }
}

export default function SchoolLogo({ 
  size = 'md', 
  className = '',
  showText = false,
  textColor = 'text-white'
}: SchoolLogoProps) {
  const [hasLogo, setHasLogo] = useState(false)
  const [imageError, setImageError] = useState(false)

  useEffect(() => {
    // Check if logo exists
    fetch('/images/logo.png', { method: 'HEAD' })
      .then(res => {
        if (res.ok) {
          setHasLogo(true)
        }
      })
      .catch(() => {
        setHasLogo(false)
      })
  }, [])

  const sizes = sizeMap[size]

  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      <div className={`${sizes.container} bg-gradient-to-br from-[#d4af37] to-[#f4d03f] rounded-xl flex items-center justify-center shadow-lg flex-shrink-0 overflow-hidden`}>
        {hasLogo && !imageError ? (
          <Image
            src="/images/logo.png"
            alt="Logo SDIT An-Najm"
            width={sizes.image}
            height={sizes.image}
            className="object-contain p-1"
            onError={() => setImageError(true)}
          />
        ) : (
          <span className={sizes.emoji}>🕌</span>
        )}
      </div>
      
      {showText && (
        <div>
          <h2 className={`text-xl font-bold ${textColor}`}>SDIT An-Najm</h2>
          <p className="text-xs text-[#d4af37]">Sekolah Islam Terpadu</p>
        </div>
      )}
    </div>
  )
}
