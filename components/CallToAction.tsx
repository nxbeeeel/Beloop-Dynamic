'use client'

import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useRef, useEffect, useState } from 'react'
import {
  ArrowRight,
  Minus,
  Star,
  CheckCircle,
  Clock,
  Users,
  Award,
  Sparkles,
  Heart,
  Shield
} from 'lucide-react'

export default function CallToAction() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"])
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.9, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.95])

  const springConfig = { damping: 30, stiffness: 200 }
  const springY = useSpring(y, springConfig)
  const springOpacity = useSpring(opacity, springConfig)
  const springScale = useSpring(scale, springConfig)

  return (
    <section 
      ref={containerRef}
      className="min-h-screen bg-slate-100 relative overflow-hidden py-32"
    >
      {/* Sophisticated Background System with Circular Shapes */}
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
            backgroundSize: '160px 160px, 160px 160px, 80px 80px, 80px 80px'
          }} />
        </div>

        {/* Sophisticated Circular Floating Elements */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            animate={{
              y: [0, -15, 0],
              rotate: [0, 180, 360],
              opacity: [0.02, 0.04, 0.02]
            }}
            transition={{
              duration: 35 + i * 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 1.8
            }}
            style={{
              left: `${12 + i * 18}%`,
              top: `${18 + i * 14}%`,
            }}
          >
            <div className={`${i % 2 === 0 ? 'w-20 h-20' : 'w-16 h-16'} border border-black/3 rounded-full`} />
          </motion.div>
        ))}

        {/* Sophisticated Organic Lines */}
        <motion.div
          className="absolute top-1/4 left-0 w-full h-px bg-black/3"
          animate={{
            scaleX: [0, 1, 0]
          }}
          transition={{
            duration: 18,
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
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 9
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
            <span>Ready to Transform</span>
            <Minus className="w-4 h-4" />
          </motion.div>

          {/* Sophisticated Main Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.2, delay: 0.6, ease: "easeOut" }}
            className="text-6xl md:text-7xl font-extralight text-black mb-8 leading-[0.9] tracking-tight max-w-4xl mx-auto"
          >
            Ready to Elevate
            <span className="block font-light">Your Digital Presence?</span>
          </motion.h2>

          {/* Sophisticated Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
            className="text-xl text-black/60 max-w-3xl mx-auto leading-relaxed font-light tracking-wide"
          >
            Join the companies already experiencing the transformation. Your journey to digital excellence starts with a single conversation.
          </motion.p>
        </motion.div>

        {/* Sophisticated Social Proof Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.4, delay: 1.0, ease: "easeOut" }}
          className="mb-32"
        >
          <div className="bg-white/80 border border-black/5 rounded-3xl p-12">
            <h3 className="text-3xl font-extralight text-black text-center mb-16">
              Trusted by Industry Leaders
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
              {[
                { number: '500+', label: 'Projects Delivered', icon: CheckCircle, color: 'bg-green-500/10' },
                { number: '99.9%', label: 'Client Satisfaction', icon: Star, color: 'bg-yellow-500/10' },
                { number: '24/7', label: 'Support Available', icon: Clock, color: 'bg-blue-500/10' },
                { number: '50M+', label: 'Users Reached', icon: Users, color: 'bg-purple-500/10' }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 1.2 + index * 0.1, ease: "easeOut" }}
                  className="text-center group"
                  whileHover={{ y: -5 }}
                >
                  <div className={`w-20 h-20 ${stat.color} rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 mx-auto`}>
                    <stat.icon className="w-10 h-10 text-black/50 group-hover:text-black/70 transition-colors duration-500" />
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

        {/* Sophisticated CTA Cards */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.4, delay: 1.6, ease: "easeOut" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-32"
        >
          {/* Sophisticated Primary CTA */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 1.8, ease: "easeOut" }}
            className="group relative"
            whileHover={{ y: -8 }}
          >
            <div className="bg-black text-white p-12 rounded-3xl relative overflow-hidden">
              {/* Sophisticated Background Pattern */}
              <div className="absolute inset-0 opacity-5">
                <div className="absolute inset-0" style={{
                  backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)`,
                  backgroundSize: '20px 20px'
                }} />
              </div>
              
              <div className="relative z-10">
                <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-3xl font-light text-white mb-4">
                  Start Your Project
                </h3>
                <p className="text-white/70 font-light leading-relaxed tracking-wide mb-8">
                  Ready to create something extraordinary? Let's discuss your vision and turn it into reality.
                </p>
                <button className="bg-white text-black px-8 py-4 font-light tracking-wide hover:bg-white/90 transition-all duration-500 flex items-center gap-3 group-hover:scale-[1.02]">
                  <span>Get Started</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-500" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Sophisticated Secondary CTA */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 2.0, ease: "easeOut" }}
            className="group relative"
            whileHover={{ y: -8 }}
          >
            <div className="bg-white/90 border border-black/5 p-12 rounded-3xl relative overflow-hidden">
              {/* Sophisticated Background Pattern */}
              <div className="absolute inset-0 opacity-[0.02]">
                <div className="absolute inset-0" style={{
                  backgroundImage: `radial-gradient(circle at 1px 1px, rgba(0,0,0,0.2) 1px, transparent 0)`,
                  backgroundSize: '20px 20px'
                }} />
              </div>
              
              <div className="relative z-10">
                <div className="w-16 h-16 bg-black/5 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500">
                  <Heart className="w-8 h-8 text-black" />
                </div>
                <h3 className="text-3xl font-light text-black mb-4">
                  Schedule a Call
                </h3>
                <p className="text-black/60 font-light leading-relaxed tracking-wide mb-8">
                  Let's have a conversation about your goals. No pressure, just insights and possibilities.
                </p>
                <button className="bg-black text-white px-8 py-4 font-light tracking-wide hover:bg-black/90 transition-all duration-500 flex items-center gap-3 group-hover:scale-[1.02]">
                  <span>Book Call</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-500" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Sophisticated Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, delay: 2.4, ease: "easeOut" }}
          className="mb-32"
        >
          <div className="text-center">
            <h3 className="text-2xl font-extralight text-black mb-12">
              Why Companies Choose Us
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: Shield, title: "Enterprise Security", description: "Bank-level security protocols" },
                { icon: Award, title: "Award-Winning", description: "Recognized for excellence" },
                { icon: Clock, title: "24/7 Support", description: "Always here when you need us" }
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 2.6 + index * 0.1, ease: "easeOut" }}
                  className="group"
                  whileHover={{ y: -5 }}
                >
                  <div className="w-16 h-16 bg-black/5 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-black/10 transition-colors duration-500 mx-auto">
                    <feature.icon className="w-8 h-8 text-black/40 group-hover:text-black/60 transition-colors duration-500" />
                  </div>
                  <h4 className="text-xl font-light text-black mb-3 tracking-wide">
                    {feature.title}
                  </h4>
                  <p className="text-black/50 font-light text-sm leading-relaxed tracking-wide">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Sophisticated Final CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, delay: 3.0, ease: "easeOut" }}
          className="text-center"
        >
          <motion.button
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="group bg-black text-white px-20 py-6 font-light tracking-wide hover:bg-black/90 transition-all duration-500 flex items-center gap-4 mx-auto text-xl"
          >
            <span>Begin Your Transformation</span>
            <ArrowRight className="w-7 h-7 group-hover:translate-x-1 transition-transform duration-500" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
