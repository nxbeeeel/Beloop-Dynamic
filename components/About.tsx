'use client'

import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useRef, useEffect, useState } from 'react'
import {
  ArrowRight,
  Minus,
  Code,
  Terminal,
  Monitor,
  Cpu,
  Zap
} from 'lucide-react'

export default function About() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"])
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.9, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.95])

  const [currentLine, setCurrentLine] = useState(0)
  const [isTyping, setIsTyping] = useState(false)

  // Code typing animation
  useEffect(() => {
    if (inView) {
      const interval = setInterval(() => {
        setCurrentLine(prev => {
          if (prev < 15) {
            setIsTyping(true)
            return prev + 1
          } else {
            setIsTyping(false)
            return prev
          }
        })
      }, 200)
      return () => clearInterval(interval)
    }
  }, [inView])

  const codeLines = [
    'const beloop = {',
    '  vision: "Revolutionary",',
    '  approach: "Minimalist",',
    '  quality: "Masterpiece",',
    '  innovation: "Boundless",',
    '  excellence: "99.9%",',
    '  future: "Now"',
    '};',
    '',
    'const createDigital = () => {',
    '  return {',
    '    sophistication: "Ultra",',
    '    design: "Mind-blowing",',
    '    experience: "Transcendent"',
    '  };',
    '};'
  ]

  const springConfig = { damping: 30, stiffness: 200 }
  const springY = useSpring(y, springConfig)
  const springOpacity = useSpring(opacity, springConfig)
  const springScale = useSpring(scale, springConfig)

  return (
    <section 
      ref={containerRef}
      className="min-h-screen bg-gray-50 relative overflow-hidden py-32"
    >
      {/* Sophisticated Background System */}
      <div className="absolute inset-0">
        {/* Base Grid - Full Section Coverage with Lighter Squares */}
        <div 
          className="absolute inset-0 opacity-[0.08] will-change-transform"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0,0,0,0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,0,0,0.3) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
            backgroundPosition: '0 0',
            transform: 'translateZ(0)',
            backfaceVisibility: 'hidden'
          }}
        />

        {/* Minimal Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.02]">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.08) 1px, transparent 1px)`,
            backgroundSize: '120px 120px'
          }} />
        </div>

        {/* Sophisticated Floating Elements */}
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            animate={{
              y: [0, -30, 0],
              opacity: [0.015, 0.03, 0.015]
            }}
            transition={{
              duration: 25 + i * 3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 1.5
            }}
            style={{
              left: `${15 + i * 25}%`,
              top: `${25 + i * 15}%`,
            }}
          >
            <div className="w-24 h-24 border border-black/4 rounded-full" />
          </motion.div>
        ))}

        {/* Sophisticated Lines */}
        <motion.div
          className="absolute top-1/3 left-0 w-full h-px bg-black/4"
          animate={{
            scaleX: [0, 1, 0]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute top-2/3 left-0 w-full h-px bg-black/4"
          animate={{
            scaleX: [0, 1, 0]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 5
          }}
        />
      </div>

      <div className="container-custom relative z-10">
        {/* Sophisticated Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
          className="text-center mb-24"
        >
          {/* Sophisticated Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
            className="flex items-center justify-center gap-3 mb-12 text-black/40 font-light text-sm tracking-[0.2em] uppercase"
          >
            <Minus className="w-4 h-4" />
            <span>The Vision</span>
            <Minus className="w-4 h-4" />
          </motion.div>

          {/* Sophisticated Main Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.2, delay: 0.6, ease: "easeOut" }}
            className="text-6xl md:text-7xl font-extralight text-black mb-8 leading-[0.9] tracking-tight max-w-4xl mx-auto"
          >
            Where Code Meets
            <span className="block font-light">Sophistication</span>
          </motion.h2>

          {/* Sophisticated Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
            className="text-xl text-black/60 max-w-3xl mx-auto leading-relaxed font-light tracking-wide"
          >
            We don't just write code. We craft digital experiences so refined, so elegant, they transcend the ordinary and become extraordinary.
          </motion.p>
        </motion.div>

        {/* Sophisticated MacBook Pro Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.4, delay: 1.0, ease: "easeOut" }}
          className="grid lg:grid-cols-2 gap-20 items-center mb-32"
        >
          {/* Sophisticated Content */}
          <div className="space-y-12">
            {/* Sophisticated Feature */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1, delay: 1.2, ease: "easeOut" }}
              className="group"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                  <Code className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-light text-black">Revolutionary Code</h3>
              </div>
              <p className="text-black/60 font-light leading-relaxed tracking-wide">
                Every line of code is crafted with precision, every function designed with purpose. We don't build features, we create experiences.
              </p>
            </motion.div>

            {/* Sophisticated Feature */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1, delay: 1.4, ease: "easeOut" }}
              className="group"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                  <Cpu className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-light text-black">Intelligent Design</h3>
              </div>
              <p className="text-black/60 font-light leading-relaxed tracking-wide">
                Our designs don't just look good, they think. Every pixel, every interaction, every moment is engineered for excellence.
              </p>
            </motion.div>

            {/* Sophisticated Feature */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1, delay: 1.6, ease: "easeOut" }}
              className="group"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-light text-black">Lightning Performance</h3>
              </div>
              <p className="text-black/60 font-light leading-relaxed tracking-wide">
                Speed isn't just a feature, it's a philosophy. We optimize for the future, ensuring your digital presence is always ahead of the curve.
              </p>
            </motion.div>
          </div>

          {/* Sophisticated MacBook Pro */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.4, delay: 1.2, ease: "easeOut" }}
            className="relative"
          >
            {/* MacBook Pro Body */}
            <div className="relative mx-auto">
              {/* MacBook Screen */}
              <div className="w-full max-w-md mx-auto bg-black rounded-t-2xl p-2 shadow-2xl">
                {/* Screen Bezel */}
                <div className="bg-gray-900 rounded-t-xl p-3">
                  {/* Camera */}
                  <div className="w-2 h-2 bg-gray-700 rounded-full mx-auto mb-2" />
                  
                  {/* Screen Content */}
                  <div className="bg-gray-950 rounded-lg p-4 h-80 overflow-hidden">
                    {/* Terminal Header */}
                    <div className="flex items-center gap-2 mb-4">
                      <div className="flex gap-1">
                        <div className="w-3 h-3 bg-red-500 rounded-full" />
                        <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                        <div className="w-3 h-3 bg-green-500 rounded-full" />
                      </div>
                      <span className="text-gray-400 text-xs font-mono">Terminal — beloop-dynamic</span>
                    </div>

                    {/* Code Content */}
                    <div className="font-mono text-sm text-gray-300 space-y-1">
                      {codeLines.map((line, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={inView ? { opacity: 1, x: 0 } : {}}
                          transition={{ duration: 0.5, delay: 1.8 + index * 0.1, ease: "easeOut" }}
                          className={`${index <= currentLine ? 'opacity-100' : 'opacity-30'}`}
                        >
                          {line}
                          {index === currentLine && isTyping && (
                            <motion.span
                              animate={{ opacity: [1, 0] }}
                              transition={{ duration: 0.8, repeat: Infinity }}
                              className="inline-block w-2 h-4 bg-green-400 ml-1"
                            />
                          )}
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* MacBook Base */}
              <div className="w-full max-w-md mx-auto bg-gray-800 h-2 rounded-b-2xl shadow-lg" />
              
              {/* MacBook Stand */}
              <div className="w-24 h-1 bg-gray-700 mx-auto mt-1 rounded-full" />
            </div>

            {/* Floating Elements Around MacBook */}
            <motion.div
              animate={{
                y: [0, -10, 0],
                rotate: [0, 5, 0]
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute -top-4 -right-4 w-16 h-16 border border-black/10 rounded-full"
            />
            <motion.div
              animate={{
                y: [0, 10, 0],
                rotate: [0, -5, 0]
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 2
              }}
              className="absolute -bottom-4 -left-4 w-12 h-12 border border-black/8 rounded-full"
            />
          </motion.div>
        </motion.div>

        {/* Sophisticated Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, delay: 2.0, ease: "easeOut" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-24"
        >
          {[
            { number: '500+', label: 'Projects Delivered', description: 'Each one a masterpiece of digital excellence' },
            { number: '99.9%', label: 'Client Satisfaction', description: 'Because excellence is not optional' },
            { number: '24/7', label: 'Innovation Engine', description: 'Constantly pushing the boundaries of possibility' }
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 2.2 + index * 0.1, ease: "easeOut" }}
              className="text-center group"
              whileHover={{ y: -5 }}
            >
              <div className="text-5xl font-extralight text-black mb-4 group-hover:text-black/80 transition-colors duration-500">
                {stat.number}
              </div>
              <div className="text-lg font-light text-black mb-3 tracking-wide">
                {stat.label}
              </div>
              <div className="text-black/50 font-light text-sm leading-relaxed tracking-wide">
                {stat.description}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Sophisticated CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, delay: 2.6, ease: "easeOut" }}
          className="text-center"
        >
          <motion.button
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="group bg-black text-white px-16 py-5 font-light tracking-wide hover:bg-black/90 transition-all duration-500 flex items-center gap-4 mx-auto"
          >
            <span>Explore Our Work</span>
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-500" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

