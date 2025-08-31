'use client'

import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useRef, useEffect, useState } from 'react'
import {
  ArrowRight,
  Minus,
  TrendingUp,
  Users,
  Globe,
  Zap,
  Award,
  Star,
  CheckCircle,
  ArrowUpRight
} from 'lucide-react'

export default function CaseStudies() {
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

  const [hoveredCase, setHoveredCase] = useState<number | null>(null)

  const caseStudies = [
    {
      icon: TrendingUp,
      title: "E-commerce Revolution",
      company: "TechCorp",
      description: "Transformed a struggling online store into a $10M revenue powerhouse.",
      results: ["300% increase in conversions", "50% reduction in cart abandonment", "2.5x faster page load"],
      category: "E-commerce",
      duration: "3 months"
    },
    {
      icon: Users,
      title: "SaaS Platform Scaling",
      company: "CloudFlow",
      description: "Scaled a SaaS platform to handle 100K+ concurrent users seamlessly.",
      results: ["99.9% uptime achieved", "10x performance improvement", "Zero downtime deployments"],
      category: "SaaS",
      duration: "6 months"
    },
    {
      icon: Globe,
      title: "Global Brand Launch",
      company: "WorldBrand",
      description: "Launched a global brand presence across 25+ countries simultaneously.",
      results: ["25 countries launched", "15 languages supported", "Global CDN optimization"],
      category: "Branding",
      duration: "4 months"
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
              radial-gradient(circle at 20% 20%, rgba(0,0,0,0.02) 0%, transparent 50%),
              radial-gradient(circle at 80% 80%, rgba(0,0,0,0.02) 0%, transparent 50%),
              linear-gradient(rgba(0,0,0,0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,0,0,0.03) 1px, transparent 1px)
            `,
            backgroundSize: '180px 180px, 180px 180px, 90px 90px, 90px 90px'
          }} />
        </div>

        {/* Sophisticated Floating Elements */}
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            animate={{
              y: [0, -20, 0],
              opacity: [0.015, 0.03, 0.015]
            }}
            transition={{
              duration: 30 + i * 3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 1.5
            }}
            style={{
              left: `${15 + i * 22}%`,
              top: `${20 + i * 18}%`,
            }}
          >
            <div className="w-16 h-16 border border-black/4 rounded-full" />
          </motion.div>
        ))}

        {/* Sophisticated Lines */}
        <motion.div
          className="absolute top-1/3 left-0 w-full h-px bg-black/3"
          animate={{
            scaleX: [0, 1, 0]
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute top-2/3 left-0 w-full h-px bg-black/3"
          animate={{
            scaleX: [0, 1, 0]
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 7.5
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
            <span>Success Stories</span>
            <Minus className="w-4 h-4" />
          </motion.div>

          {/* Sophisticated Main Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.2, delay: 0.6, ease: "easeOut" }}
            className="text-6xl md:text-7xl font-extralight text-black mb-8 leading-[0.9] tracking-tight max-w-4xl mx-auto"
          >
            Results That
            <span className="block font-light">Speak Volumes</span>
          </motion.h2>

          {/* Sophisticated Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
            className="text-xl text-black/60 max-w-3xl mx-auto leading-relaxed font-light tracking-wide"
          >
            Every project tells a story of transformation. These are the stories that define our commitment to excellence and measurable results.
          </motion.p>
        </motion.div>

        {/* Sophisticated Case Studies Grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.4, delay: 1.0, ease: "easeOut" }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-32"
        >
          {caseStudies.map((caseStudy, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 1.2 + index * 0.2, ease: "easeOut" }}
              className="group relative"
              onMouseEnter={() => setHoveredCase(index)}
              onMouseLeave={() => setHoveredCase(null)}
              whileHover={{ y: -8 }}
            >
              {/* Sophisticated Case Study Card */}
              <div className="bg-white/90 border border-black/5 p-8 h-full relative overflow-hidden group-hover:border-black/20 transition-all duration-500">
                {/* Sophisticated Category Badge */}
                <div className="absolute top-6 right-6">
                  <span className="text-xs font-light tracking-[0.2em] uppercase text-black/40 bg-black/5 px-3 py-1 rounded-full">
                    {caseStudy.category}
                  </span>
                </div>

                {/* Sophisticated Icon */}
                <div className="w-16 h-16 bg-black rounded-xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500">
                  <caseStudy.icon className="w-8 h-8 text-white" />
                </div>

                {/* Sophisticated Content */}
                <h3 className="text-2xl font-light text-black mb-2 group-hover:text-black/80 transition-colors duration-500">
                  {caseStudy.title}
                </h3>
                <p className="text-black/50 font-light text-sm tracking-wide mb-4">
                  {caseStudy.company}
                </p>
                <p className="text-black/60 font-light leading-relaxed tracking-wide mb-6">
                  {caseStudy.description}
                </p>

                {/* Sophisticated Results */}
                <div className="space-y-3 mb-6">
                  {caseStudy.results.map((result, resultIndex) => (
                    <div key={resultIndex} className="flex items-center gap-3">
                      <CheckCircle className="w-4 h-4 text-black/40 flex-shrink-0" />
                      <span className="text-sm text-black/50 font-light tracking-wide">
                        {result}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Sophisticated Duration */}
                <div className="text-sm text-black/40 font-light tracking-wide mb-6">
                  Duration: {caseStudy.duration}
                </div>

                {/* Sophisticated CTA */}
                <button className="w-full bg-black text-white py-4 font-light tracking-wide hover:bg-black/90 transition-all duration-500 flex items-center justify-center gap-3 group-hover:scale-[1.02]">
                  <span>View Case Study</span>
                  <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-500" />
                </button>
              </div>

              {/* Sophisticated Hover Effect */}
              {hoveredCase === index && (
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

        {/* Sophisticated Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, delay: 2.0, ease: "easeOut" }}
          className="mb-32"
        >
          <div className="bg-white/80 border border-black/5 rounded-2xl p-12">
            <h3 className="text-3xl font-extralight text-black text-center mb-16">
              Our Impact in Numbers
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
              {[
                { number: '500+', label: 'Projects Completed', icon: CheckCircle },
                { number: '99.9%', label: 'Client Satisfaction', icon: Star },
                { number: '50M+', label: 'Users Reached', icon: Users },
                { number: '24/7', label: 'Support Available', icon: Zap }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 2.2 + index * 0.1, ease: "easeOut" }}
                  className="text-center group"
                  whileHover={{ y: -5 }}
                >
                  <div className="w-16 h-16 bg-black/5 rounded-xl flex items-center justify-center mb-6 group-hover:bg-black/10 transition-colors duration-500 mx-auto">
                    <stat.icon className="w-8 h-8 text-black/30 group-hover:text-black/50 transition-colors duration-500" />
                  </div>
                  <div className="text-5xl font-extralight text-black mb-4 group-hover:text-black/80 transition-colors duration-500">
                    {stat.number}
                  </div>
                  <div className="text-lg font-light text-black tracking-wide">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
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
            <span>Start Your Success Story</span>
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-500" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
