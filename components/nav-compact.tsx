// Compact Navigation (Professional)
// Based on: Patas4Land v5.0

import Image from 'next/image'
import Link from 'next/link'

export default function NavCompact() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-xl border-b border-gray-900">
      <div className="container mx-auto px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <Image 
            src="/logo.png" 
            alt="Logo" 
            width={40} 
            height={40}
          />
        </Link>
        
        {/* Navigation */}
        <div className="flex items-center gap-6">
          <Link 
            href="/features" 
            className="text-sm tracking-wider uppercase text-gray-400 hover:text-white transition-colors"
          >
            Features
          </Link>
          <Link 
            href="/pricing" 
            className="text-sm tracking-wider uppercase text-gray-400 hover:text-white transition-colors"
          >
            Pricing
          </Link>
          <Link 
            href="/contact" 
            target="_blank"
            className="px-5 py-2 bg-yellow-500 text-black rounded-full text-sm font-semibold hover:bg-yellow-400 transition-all"
          >
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  )
}

// Notes:
// - py-4 (not py-6) for compact feel
// - Logo 40x40 (not 48x48)
// - Uppercase tracking-wider for nav links
// - Single bold CTA with yellow accent
