/* eslint-disable react-hooks/set-state-in-effect */
'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'

// Menu Items Configuration with icons
const menuItems = [
  {
    label: 'GAMBARAN UMUM',
    href: '/gambaran-umum',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    label: 'DAMPAK KESEHATAN',
    href: '/dampak-kesehatan',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
  {
    label: 'PETA RESPON',
    href: '/peta-respon',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
      </svg>
    ),
  },
  {
    label: 'KAPASITAS KESEHATAN',
    href: '/kapasitas-kesehatan',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    label: 'TENAGA KESEHATAN',
    href: '/tenaga-kesehatan',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
]

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isSticky, setIsSticky] = useState(false)
  const pathname = usePathname()
  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  useEffect(() => {
    setMobileMenuOpen(false)
  }, [pathname])

  const isHomePage = pathname === '/'

  return (
    <nav
      className={`bg-white border-b border-gray-300 transition-all duration-300 ${
        isSticky ? 'fixed top-0 left-0 right-0 z-[1000] shadow-md' : 'relative z-[1000]'
      }`}
      aria-label="Navigasi utama"
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="relative py-4 lg:py-5">
          {/* ===== DESKTOP LAYOUT ===== */}
          <div className="hidden lg:flex items-center justify-between gap-8">
            {/* Logo */}
            <Link
              href="/"
              className="block w-[120px] xl:w-[200px] hover:opacity-80 transition-opacity flex-shrink-0"
              aria-label={
                isHomePage
                  ? 'Beranda Kemenkes'
                  : 'Kembali ke beranda'
              }
            >
              <Image
                src="/assets-dashboard/logo kemkes.png"
                alt="Kemenkes"
                title="Kementerian Kesehatan RI"
                width={600}
                height={300}
                priority
                className="w-full h-auto"
              />
            </Link>

            {/* Menu Items */}
            <div className="flex items-center gap-2 xl:gap-4">
              {menuItems.map((item) => {
                const isActive = pathname === item.href
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative flex items-center gap-2 px-3 py-2 font-semibold text-sm xl:text-base transition-all duration-300 whitespace-nowrap rounded-lg ${
                      isActive
                        ? 'text-primary bg-primary/5'
                        : 'text-gray-700 hover:text-primary hover:bg-gray-50'
                    }`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {item.icon}
                    {item.label}
                    {/* Active indicator */}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
                    )}
                  </Link>
                )
              })}
            </div>
          </div>

          {/* ===== MOBILE LAYOUT ===== */}
          <div className="flex lg:hidden items-center justify-between">
            <Link
              href="/"
              className="block w-[60px] hover:opacity-80 transition-opacity"
              aria-label={isHomePage ? 'Beranda' : 'Kembali ke beranda'}
            >
              <Image
                src="/assets/Document.svg"
                alt="Kemenkes"
                width={60}
                height={60}
                priority
                className="w-full h-auto"
              />
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-primary p-2 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* ===== MOBILE MENU DROPDOWN ===== */}
        {mobileMenuOpen && (
          <div className="lg:hidden pb-4 space-y-2 border-t border-gray-200 pt-4 bg-white animate-slide-down">
            {menuItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium text-sm transition-all duration-300 ${
                    isActive
                      ? 'bg-primary text-white'
                      : 'text-gray-700 hover:bg-primary/10 hover:text-primary'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {item.icon}
                  {item.label}
                </Link>
              )
            })}
          </div>
        )}
      </div>
    </nav>
  )
}