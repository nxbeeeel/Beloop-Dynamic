'use client'

import { useState, useRef } from 'react'
import { ArrowRight, Minus, ArrowUpRight, Menu } from 'lucide-react'
import Logo from './Logo'

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isMouseMoving, setIsMouseMoving] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      setMousePosition({ x, y })
      setIsMouseMoving(true)
    }
  }

  const handleMouseEnter = () => setIsMouseMoving(true)
  const handleMouseLeave = () => setIsMouseMoving(false)

  return (
    <section
      ref={containerRef}
      className="min-h-screen bg-gray-50 relative overflow-hidden"
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Background Grid */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0,0,0,0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,0,0,0.3) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px'
          }}
        />

        {/* Mouse Hover Effect - Only on desktop */}
        <div className="absolute inset-0 pointer-events-none hidden md:block">
          {isMouseMoving && (
            <div
              className="absolute w-8 h-8 rounded-full"
              style={{
                left: mousePosition.x - 16,
                top: mousePosition.y - 16,
                background: 'radial-gradient(circle, rgba(251,146,60,0.6) 0%, transparent 60%)',
                zIndex: 10
              }}
            />
          )}
        </div>
      </div>

      <div className="container-custom relative z-10 px-4 sm:px-6 lg:px-8">
        {/* Navigation */}
        <nav className="flex items-center justify-between py-6 sm:py-8 lg:py-12">
          <Logo variant="default" size="lg" />

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8 lg:gap-12">
            {['Work', 'About', 'Contact'].map((link, index) => (
              <a
                key={index}
                href="#"
                className="text-black/70 font-light tracking-wide hover:text-black transition-colors duration-300"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Desktop CTA Button */}
          <button className="hidden md:block bg-black text-white px-6 lg:px-8 py-2 lg:py-3 font-light tracking-wide hover:bg-black/90 transition-all duration-300 hover:scale-105">
            Start Project
          </button>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <Menu className="w-6 h-6 text-black" />
          </button>
        </nav>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-gray-200 z-50">
            <div className="px-4 py-6 space-y-4">
              {['Work', 'About', 'Contact'].map((link, index) => (
                <a
                  key={index}
                  href="#"
                  className="block text-black/70 font-light tracking-wide hover:text-black transition-colors duration-300 py-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link}
                </a>
              ))}
              <button className="w-full bg-black text-white px-6 py-3 font-light tracking-wide hover:bg-black/90 transition-all duration-300 mt-4">
                Start Project
              </button>
            </div>
          </div>
        )}

        {/* Hero Content */}
        <div className="flex flex-col items-start justify-center min-h-[70vh] sm:min-h-[80vh] pt-12 sm:pt-16 lg:pt-20">
          <div className="flex items-center gap-2 sm:gap-3 mb-8 sm:mb-10 lg:mb-12 text-black/40 font-light text-xs sm:text-sm tracking-[0.2em] uppercase">
            <Minus className="w-3 h-3 sm:w-4 sm:h-4" />
            <span>Digital Excellence</span>
            <Minus className="w-3 h-3 sm:w-4 sm:h-4" />
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extralight text-black mb-6 sm:mb-8 leading-[0.9] tracking-tight max-w-4xl sm:max-w-5xl">
            Minimal
            <span className="block font-light">Masterpiece</span>
          </h1>

          <p className="text-lg sm:text-xl text-black/60 max-w-2xl sm:max-w-3xl leading-relaxed font-light tracking-wide mb-8 sm:mb-10 lg:mb-12">
            Where sophistication meets innovation. We craft digital experiences that are minimal, powerful, and unforgettable.
          </p>

          {/* Stats - Responsive Grid */}
          <div className="grid grid-cols-3 gap-4 sm:gap-8 lg:gap-12 mb-12 sm:mb-14 lg:mb-16 w-full">
            {[
              { number: '500+', label: 'Projects Delivered' },
              { number: '99.9%', label: 'Client Satisfaction' },
              { number: '24/7', label: 'Support Available' }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-xl sm:text-2xl lg:text-3xl font-extralight text-black mb-1 sm:mb-2">
                  {stat.number}
                </div>
                <div className="text-xs sm:text-sm text-black/50 font-light tracking-wide leading-tight">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* CTA Buttons - Responsive Layout */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 w-full sm:w-auto">
            <button className="group bg-black text-white px-8 sm:px-10 lg:px-12 py-4 sm:py-5 font-light tracking-wide hover:bg-black/90 transition-all duration-300 flex items-center justify-center gap-3 hover:scale-105">
              <span>Begin Journey</span>
              <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
            
            <button className="group border border-black/20 text-black px-8 sm:px-10 lg:px-12 py-4 sm:py-5 font-light tracking-wide hover:border-black/40 hover:bg-black/5 transition-all duration-300 flex items-center justify-center gap-3 hover:scale-105">
              <span>Explore Work</span>
              <ArrowUpRight className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
            </button>
          </div>
        </div>

        {/* Bottom Elements */}
        <div className="absolute bottom-6 sm:bottom-8 lg:bottom-12 left-1/2 transform -translate-x-1/2 text-center">
          <div className="text-black/40 font-light text-xs sm:text-sm tracking-wide mb-2 sm:mb-4">
            Scroll to explore
          </div>
          <div className="text-black/30 font-light text-xs tracking-wide">
            2025
          </div>
        </div>

        {/* Computing Interface - Mobile Responsive */}
        <div className="mt-16 sm:mt-20 mb-20 sm:mb-24 lg:mb-32">
          <div className="text-center mb-12 sm:mb-16 lg:mb-20">
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extralight text-black mb-4 sm:mb-6">
              Advanced Computing
            </h3>
            <p className="text-base sm:text-lg lg:text-xl text-black/60 max-w-2xl sm:max-w-3xl mx-auto leading-relaxed font-light tracking-wide px-4">
              Professional-grade computing infrastructure with seamless data flow
            </p>
          </div>

          <div className="relative max-w-4xl lg:max-w-6xl mx-auto px-4">
            {/* Central Computer - Responsive Sizing */}
            <div className="relative mx-auto mb-20 sm:mb-24 lg:mb-32">
              <div className="w-[160px] h-[112px] sm:w-[180px] sm:h-[126px] md:w-[200px] md:h-[140px] bg-gradient-to-br from-slate-800 via-slate-900 to-black rounded-xl mx-auto relative overflow-hidden shadow-xl border border-slate-600/50">
                <div className="absolute inset-0 rounded-xl border border-blue-400/60 shadow-[0_0_20px_rgba(59,130,246,0.3)]" />
                
                <div className="absolute inset-2 sm:inset-3 md:inset-4">
                  <div className="space-y-1 sm:space-y-2">
                    <div className="flex items-center justify-between mb-2 sm:mb-3">
                      <div className="flex items-center space-x-1 sm:space-x-2">
                        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-red-500 rounded-full"></div>
                        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-yellow-500 rounded-full"></div>
                        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-500 rounded-full"></div>
                      </div>
                      <div className="text-slate-400 text-xs font-mono">terminal</div>
                    </div>
                    
                    <div className="space-y-0.5 sm:space-y-1 font-mono text-xs">
                      <div className="text-blue-400">
                        <span className="text-green-400">$</span> npm install @ai/core
                      </div>
                      <div className="text-emerald-400">
                        <span className="text-green-400">$</span> git commit -m "AI"
                      </div>
                      <div className="text-violet-400">
                        <span className="text-green-400">$</span> docker build
                      </div>
                    </div>
                    
                    <div className="mt-2 sm:mt-4">
                      <div className="flex items-center space-x-1 sm:space-x-2 mb-1">
                        <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-green-400 rounded-full" />
                        <span className="text-slate-300 text-xs">Processing...</span>
                      </div>
                      <div className="w-full bg-slate-700 rounded-full h-0.5 sm:h-1">
                        <div className="h-full bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full w-3/4" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="w-[144px] h-5 sm:w-[162px] sm:h-5.5 md:w-[180px] md:h-6 bg-gradient-to-br from-slate-700 to-slate-800 rounded-b-xl mx-auto relative shadow-lg border border-slate-600/50 border-t-0">
                <div className="absolute inset-0 rounded-b-xl border border-blue-400/30 shadow-[0_0_15px_rgba(59,130,246,0.15)]" />
              </div>
            </div>

            {/* Connection Lines - Hidden on very small screens */}
            <div className="hidden sm:block">
              <svg className="absolute inset-0 w-full h-full" style={{ zIndex: -1 }}>
                <path
                  d="M 50% 70% Q 50% 50% 50% 25%"
                  stroke="url(#gradient1)"
                  strokeWidth="2"
                  fill="none"
                />
                <path
                  d="M 70% 50% Q 80% 50% 90% 50%"
                  stroke="url(#gradient2)"
                  strokeWidth="2"
                  fill="none"
                />
                <path
                  d="M 50% 30% Q 50% 50% 50% 75%"
                  stroke="url(#gradient3)"
                  strokeWidth="2"
                  fill="none"
                />
                <path
                  d="M 30% 50% Q 20% 50% 10% 50%"
                  stroke="url(#gradient2)"
                  strokeWidth="2"
                  fill="none"
                />
               
               <defs>
                 <linearGradient id="gradient1" x1="0%" y1="0%" x2="0%" y2="100%">
                   <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.9" />
                   <stop offset="100%" stopColor="#10B981" stopOpacity="0.6" />
                 </linearGradient>
                 <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="0%">
                   <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.9" />
                   <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.6" />
                 </linearGradient>
                 <linearGradient id="gradient3" x1="0%" y1="0%" x2="0%" y2="100%">
                   <stop offset="0%" stopColor="#EF4444" stopOpacity="0.9" />
                   <stop offset="100%" stopColor="#EC4899" stopOpacity="0.6" />
                 </linearGradient>
               </defs>
             </svg>
           </div>

           {/* Network Nodes - Responsive Positioning */}
           <div className="relative">
             {/* Top Node */}
             <div className="absolute top-[-60px] sm:top-[-70px] lg:top-[-80px] left-1/2 transform -translate-x-1/2 w-[120px] sm:w-[140px] lg:w-auto">
               <div className="bg-white/90 backdrop-blur-sm border border-slate-200/60 rounded-xl px-3 py-3 sm:px-4 sm:py-4 lg:px-6 lg:py-4 shadow-lg">
                 <div className="text-center">
                   <div className="text-sm sm:text-base font-medium text-slate-800 mb-1">Data Processing</div>
                   <div className="text-xs sm:text-sm text-slate-600">Real-time analytics</div>
                 </div>
               </div>
             </div>
             
             {/* Right Node */}
             <div className="absolute top-1/2 right-[-60px] sm:right-[-80px] lg:right-[-100px] transform translate-y-[-50%] w-[120px] sm:w-[140px] lg:w-auto">
               <div className="bg-white/90 backdrop-blur-sm border border-slate-200/60 rounded-xl px-3 py-3 sm:px-4 sm:py-4 lg:px-6 lg:py-4 shadow-lg">
                 <div className="text-center">
                   <div className="text-sm sm:text-base font-medium text-slate-800 mb-1">Output Systems</div>
                   <div className="text-xs sm:text-sm text-slate-600">Results delivery</div>
                 </div>
               </div>
             </div>
             
             {/* Bottom Node */}
             <div className="absolute bottom-[-60px] sm:bottom-[-70px] lg:bottom-[-80px] left-1/2 transform -translate-x-1/2 w-[120px] sm:w-[140px] lg:w-auto">
               <div className="bg-white/90 backdrop-blur-sm border border-slate-200/60 rounded-xl px-3 py-3 sm:px-4 sm:py-4 lg:px-6 lg:py-4 shadow-lg">
                 <div className="text-center">
                   <div className="text-sm sm:text-base font-medium text-slate-800 mb-1">Storage & Backup</div>
                   <div className="text-xs sm:text-sm text-slate-600">Secure data management</div>
                 </div>
               </div>
             </div>
             
             {/* Left Node */}
             <div className="absolute top-1/2 left-[-60px] sm:left-[-80px] lg:left-[-100px] transform translate-y-[-50%] w-[120px] sm:w-[140px] lg:w-auto">
               <div className="bg-white/90 backdrop-blur-sm border border-slate-200/60 rounded-xl px-3 py-3 sm:px-4 sm:py-4 lg:px-6 lg:py-4 shadow-lg">
                 <div className="text-center">
                   <div className="text-sm sm:text-base font-medium text-slate-800 mb-1">Input Systems</div>
                   <div className="text-xs sm:text-sm text-slate-600">User interfaces</div>
                 </div>
               </div>
             </div>
           </div>
         </div>

         {/* System Metrics - Responsive Grid */}
         <div className="mt-16 sm:mt-20 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 px-4">
           <div className="text-center">
             <div className="text-2xl sm:text-3xl font-medium text-black mb-1 sm:mb-2">99.99%</div>
             <div className="text-xs sm:text-sm text-black/50">Uptime</div>
           </div>
           <div className="text-center">
             <div className="text-2xl sm:text-3xl font-medium text-black mb-1 sm:mb-2">25ms</div>
             <div className="text-xs sm:text-sm text-black/50">Latency</div>
           </div>
           <div className="text-center">
             <div className="text-2xl sm:text-3xl font-medium text-black mb-1 sm:mb-2">2M+</div>
             <div className="text-xs sm:text-sm text-black/50">Requests/sec</div>
           </div>
           <div className="text-center">
             <div className="text-2xl sm:text-3xl font-medium text-black mb-1 sm:mb-2">24/7</div>
             <div className="text-xs sm:text-sm text-black/50">Monitoring</div>
           </div>
         </div>
       </div>
     </div>
   </section>
 )
}
