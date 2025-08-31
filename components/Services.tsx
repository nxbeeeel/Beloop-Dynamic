'use client'

import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useRef, useEffect, useState } from 'react'
import {
  ArrowRight,
  Minus,
  Code,
  Cpu,
  Zap,
  Shield,
  Rocket,
  Target,
  Star,
  Sparkles,
  Brain,
  Globe,
  Layers,
  Palette,
  CpuIcon,
  Database,
  Network,
  Cloud,
  Lock,
  Eye
} from 'lucide-react'

export default function Services() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"])
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.9, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.95])

  const [hoveredService, setHoveredService] = useState<number | null>(null)

  const services = [
    {
      icon: Brain,
      title: "Revolutionary Code",
      description: "Every line crafted with precision, every function designed with purpose.",
      features: ["TypeScript", "React", "Node.js", "Python"],
      price: "Premium",
      badge: "MOST ADVANCED"
    },
    {
      icon: Palette,
      title: "Intelligent Design",
      description: "Designs that don't just look good, they think and adapt.",
      features: ["Framer Motion", "Tailwind CSS", "Three.js", "WebGL"],
      price: "Elite",
      badge: "INNOVATIVE"
    },
    {
      icon: Sparkles,
      title: "Lightning Performance",
      description: "Speed isn't just a feature, it's our philosophy.",
      features: ["Next.js", "Vercel", "CDN", "Optimization"],
      price: "Ultra",
      badge: "FASTEST"
    }
  ]

  const springConfig = { damping: 30, stiffness: 200 }
  const springY = useSpring(y, springConfig)
  const springOpacity = useSpring(opacity, springConfig)
  const springScale = useSpring(scale, springConfig)

  return (
    <section 
      ref={containerRef}
      className="min-h-screen bg-slate-100 relative overflow-hidden py-32"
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

        {/* Sophisticated Light Design Pattern */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="absolute inset-0" style={{
            backgroundImage: `
              radial-gradient(circle at 25% 25%, rgba(0,0,0,0.02) 0%, transparent 50%),
              radial-gradient(circle at 75% 75%, rgba(0,0,0,0.02) 0%, transparent 50%),
              linear-gradient(rgba(0,0,0,0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,0,0,0.03) 1px, transparent 1px)
            `,
            backgroundSize: '200px 200px, 200px 200px, 100px 100px, 100px 100px'
          }} />
        </div>

        {/* Sophisticated Floating Elements */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            animate={{
              y: [0, -25, 0],
              opacity: [0.012, 0.025, 0.012]
            }}
            transition={{
              duration: 28 + i * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 1.2
            }}
            style={{
              left: `${10 + i * 20}%`,
              top: `${20 + i * 12}%`,
            }}
          >
            <div className="w-20 h-20 border border-black/3 rounded-full" />
          </motion.div>
        ))}

        {/* Sophisticated Lines */}
        <motion.div
          className="absolute top-1/4 left-0 w-full h-px bg-black/3"
          animate={{
            scaleX: [0, 1, 0]
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute top-3/4 left-0 w-full h-px bg-black/3"
          animate={{
            scaleX: [0, 1, 0]
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 6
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
            <span>Premium Solutions</span>
            <Minus className="w-4 h-4" />
          </motion.div>

          {/* Sophisticated Main Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.2, delay: 0.6, ease: "easeOut" }}
            className="text-6xl md:text-7xl font-extralight text-black mb-8 leading-[0.9] tracking-tight max-w-4xl mx-auto"
          >
            Zero-Friction
            <span className="block font-light">Code Upkeep</span>
          </motion.h2>

          {/* Sophisticated Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
            className="text-xl text-black/60 max-w-3xl mx-auto leading-relaxed font-light tracking-wide"
          >
            We don't just build solutions, we craft experiences that evolve with your business. Every interaction, every moment, engineered for excellence.
          </motion.p>
        </motion.div>

        {/* Sophisticated Services Grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.4, delay: 1.0, ease: "easeOut" }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-32"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 1.2 + index * 0.2, ease: "easeOut" }}
              className="group relative"
              onMouseEnter={() => setHoveredService(index)}
              onMouseLeave={() => setHoveredService(null)}
              whileHover={{ y: -8 }}
            >
              {/* Sophisticated Service Card */}
                             <div className="bg-white/90 border border-black/5 p-8 h-full relative overflow-hidden group-hover:border-black/20 transition-all duration-500">
                {/* Sophisticated Badge */}
                <div className="absolute top-6 right-6">
                  <span className="text-xs font-light tracking-[0.2em] uppercase text-black/40 bg-black/5 px-3 py-1 rounded-full">
                    {service.badge}
                  </span>
                </div>

                {/* Sophisticated Icon */}
                <div className="w-16 h-16 bg-black rounded-xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500">
                  <service.icon className="w-8 h-8 text-white" />
                </div>

                {/* Sophisticated Content */}
                <h3 className="text-2xl font-light text-black mb-4 group-hover:text-black/80 transition-colors duration-500">
                  {service.title}
                </h3>
                <p className="text-black/60 font-light leading-relaxed tracking-wide mb-6">
                  {service.description}
                </p>

                {/* Sophisticated Features */}
                <div className="space-y-2 mb-8">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 bg-black/30 rounded-full" />
                      <span className="text-sm text-black/50 font-light tracking-wide">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Sophisticated Price */}
                <div className="text-2xl font-extralight text-black mb-6">
                  {service.price}
                </div>

                {/* Sophisticated CTA */}
                <button className="w-full bg-black text-white py-4 font-light tracking-wide hover:bg-black/90 transition-all duration-500 flex items-center justify-center gap-3 group-hover:scale-[1.02]">
                  <span>Get Started</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-500" />
                </button>
              </div>

              {/* Sophisticated Hover Effect */}
              {hoveredService === index && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="absolute inset-0 bg-black/2 border border-black/10 rounded-lg -z-10"
                />
              )}
            </motion.div>
          ))}
        </motion.div>

        {/* Sophisticated Terminal Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.4, delay: 2.0, ease: "easeOut" }}
          className="mb-32"
        >
          <div className="max-w-4xl mx-auto">
            {/* Sophisticated Terminal */}
            <div className="bg-black rounded-2xl p-6 shadow-2xl">
              {/* Terminal Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="flex gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full" />
                  <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                  <div className="w-3 h-3 bg-green-500 rounded-full" />
                </div>
                <span className="text-gray-400 text-sm font-mono">Terminal — beloop-dynamic</span>
              </div>

              {/* Terminal Content */}
              <div className="font-mono text-sm text-gray-300 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-green-400">$</span>
                  <span>npm run deploy</span>
                </div>
                <div className="text-gray-500">Deploying to production...</div>
                <div className="text-gray-500">✓ Build completed</div>
                <div className="text-gray-500">✓ Tests passed</div>
                <div className="text-gray-500">✓ Deployed successfully</div>
                <div className="flex items-center gap-2">
                  <span className="text-green-400">$</span>
                  <span className="text-green-400">Ready for the world!</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Sophisticated Workflow Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, delay: 2.4, ease: "easeOut" }}
          className="mb-32"
        >
          <h3 className="text-3xl font-extralight text-black text-center mb-20">
            Our Workflow
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Discovery", description: "Understanding your vision", icon: Eye },
              { step: "02", title: "Design", description: "Crafting the experience", icon: Palette },
              { step: "03", title: "Development", description: "Building the future", icon: Code },
              { step: "04", title: "Deployment", description: "Launching excellence", icon: Rocket }
            ].map((workflow, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 2.6 + index * 0.1, ease: "easeOut" }}
                className="text-center group"
                whileHover={{ y: -5 }}
              >
                               <div className="w-16 h-16 bg-black/5 rounded-xl flex items-center justify-center mb-6 group-hover:bg-black/10 transition-colors duration-500">
                 <workflow.icon className="w-8 h-8 text-black/30 group-hover:text-black/50 transition-colors duration-500" />
               </div>
               <div className="text-6xl font-extralight text-black/20 mb-4 group-hover:text-black/40 transition-colors duration-500">
                 {workflow.step}
               </div>
                <h4 className="text-xl font-light text-black mb-3 tracking-wide">
                  {workflow.title}
                </h4>
                <p className="text-black/50 font-light text-sm leading-relaxed tracking-wide">
                  {workflow.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Sophisticated CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, delay: 3.0, ease: "easeOut" }}
          className="text-center"
        >
          <motion.button
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="group bg-black text-white px-16 py-5 font-light tracking-wide hover:bg-black/90 transition-all duration-500 flex items-center gap-4 mx-auto"
          >
            <span>Start Your Project</span>
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-500" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
