'use client'

import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useRef, useEffect, useState } from 'react'
import {
  ArrowRight,
  Minus,
  Mail,
  Phone,
  MapPin,
  Globe,
  Instagram,
  Twitter,
  Linkedin,
  Github,
  ArrowUpRight,
  Sparkles,
  CheckCircle,
  Star,
  Users,
  Zap
} from 'lucide-react'
import Logo from './Logo'

export default function Footer() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"])
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.9, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.95])

  const springConfig = { damping: 30, stiffness: 200 }
  const springY = useSpring(y, springConfig)
  const springOpacity = useSpring(opacity, springConfig)
  const springScale = useSpring(scale, springConfig)

  const trustedBrands = [
    { name: "TechCorp", logo: "TC", category: "E-commerce" },
    { name: "CloudFlow", logo: "CF", category: "SaaS" },
    { name: "WorldBrand", logo: "WB", category: "Branding" },
    { name: "InnovateLab", logo: "IL", category: "AI" },
    { name: "FutureTech", logo: "FT", category: "Fintech" },
    { name: "DigitalCore", logo: "DC", category: "Platform" }
  ]

  const socialLinks = [
    { name: "Instagram", icon: Instagram, href: "#" },
    { name: "Twitter", icon: Twitter, href: "#" },
    { name: "LinkedIn", icon: Linkedin, href: "#" },
    { name: "GitHub", icon: Github, href: "#" }
  ]

  return (
    <footer 
      ref={containerRef}
      className="bg-slate-100 relative overflow-hidden py-32"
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
            backgroundSize: '140px 140px, 140px 140px, 70px 70px, 70px 70px'
          }} />
        </div>

        {/* Sophisticated Floating Elements */}
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            animate={{
              y: [0, -20, 0],
              opacity: [0.02, 0.04, 0.02]
            }}
            transition={{
              duration: 40 + i * 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 2
            }}
            style={{
              left: `${20 + i * 25}%`,
              top: `${25 + i * 20}%`,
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
            duration: 20,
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
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 10
          }}
        />
      </div>

      <div className="container-custom relative z-10">
        {/* Sophisticated Trusted Brands Section - Integrated Design */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
          className="mb-32"
        >
          {/* Sophisticated Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl font-extralight text-black mb-6 leading-[0.9] tracking-tight">
              Trusted by
              <span className="block font-light">Innovation Leaders</span>
            </h2>
            <p className="text-xl text-black/60 max-w-2xl mx-auto leading-relaxed font-light tracking-wide">
              Companies that trust us to deliver exceptional digital experiences
            </p>
          </motion.div>

          {/* Sophisticated Brands Grid - Better Flow */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {trustedBrands.map((brand, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.6 + index * 0.1, ease: "easeOut" }}
                className="group text-center"
                whileHover={{ y: -8, scale: 1.05 }}
              >
                <div className="w-20 h-20 bg-white/80 border border-black/5 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-white group-hover:border-black/20 transition-all duration-500 mx-auto shadow-sm group-hover:shadow-lg">
                  <span className="text-2xl font-light text-black/70 group-hover:text-black transition-colors duration-500">
                    {brand.logo}
                  </span>
                </div>
                <div className="text-sm font-light text-black/60 group-hover:text-black/80 transition-colors duration-500 mb-2">
                  {brand.name}
                </div>
                <div className="text-xs text-black/40 font-light tracking-wide">
                  {brand.category}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Sophisticated Stats Section - Integrated */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, delay: 1.0, ease: "easeOut" }}
          className="mb-32"
        >
          <div className="bg-white/80 border border-black/5 rounded-3xl p-12">
            <h3 className="text-3xl font-extralight text-black text-center mb-16">
              Our Impact in Numbers
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
              {[
                { number: '500+', label: 'Projects Delivered', icon: CheckCircle, color: 'bg-green-500/10' },
                { number: '99.9%', label: 'Client Satisfaction', icon: Star, color: 'bg-yellow-500/10' },
                { number: '50M+', label: 'Users Reached', icon: Users, color: 'bg-blue-500/10' },
                { number: '24/7', label: 'Support Available', icon: Zap, color: 'bg-purple-500/10' }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 1.2 + index * 0.1, ease: "easeOut" }}
                  className="text-center group"
                  whileHover={{ y: -5 }}
                >
                  <div className={`w-20 h-20 ${stat.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 mx-auto`}>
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



        {/* Sophisticated Main Footer Content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.4, delay: 2.4, ease: "easeOut" }}
          className="grid grid-cols-1 lg:grid-cols-4 gap-12 mb-16"
        >
          {/* Sophisticated Brand Section */}
          <div className="lg:col-span-2">
            <Logo variant="default" size="lg" className="mb-8" />
            <p className="text-black/60 font-light leading-relaxed tracking-wide mb-8 max-w-md">
              We're a creative & tech collective crafting digital experiences that transform businesses and inspire innovation.
            </p>
            <div className="flex items-center gap-6">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 2.6 + index * 0.1, ease: "easeOut" }}
                  className="w-12 h-12 bg-black/5 rounded-xl flex items-center justify-center hover:bg-black/10 transition-all duration-500 group"
                  whileHover={{ y: -3, scale: 1.05 }}
                >
                  <social.icon className="w-5 h-5 text-black/50 group-hover:text-black transition-colors duration-500" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Sophisticated Quick Links */}
          <div>
            <h3 className="text-xl font-light text-black mb-8 tracking-wide">Quick Links</h3>
            <div className="space-y-4">
              {['Work', 'About', 'Services', 'Contact'].map((link, index) => (
                <motion.a
                  key={index}
                  href="#"
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 2.8 + index * 0.1, ease: "easeOut" }}
                  className="block text-black/60 hover:text-black transition-colors duration-500 font-light tracking-wide group"
                >
                  <span className="flex items-center gap-2">
                    {link}
                    <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </span>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Sophisticated Contact Info */}
          <div>
            <h3 className="text-xl font-light text-black mb-8 tracking-wide">Get in Touch</h3>
            <div className="space-y-6">
              {[
                { icon: Mail, text: "hello@beloopdynamic.com", href: "mailto:hello@beloopdynamic.com" },
                { icon: Phone, text: "+1 (555) 123-4567", href: "tel:+15551234567" },
                { icon: MapPin, text: "San Francisco | New York", href: "#" }
              ].map((contact, index) => (
                <motion.a
                  key={index}
                  href={contact.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 3.0 + index * 0.1, ease: "easeOut" }}
                  className="flex items-center gap-3 text-black/60 hover:text-black transition-colors duration-500 group"
                >
                  <contact.icon className="w-5 h-5 text-black/40 group-hover:text-black/60 transition-colors duration-500" />
                  <span className="font-light tracking-wide">{contact.text}</span>
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Sophisticated Bottom Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, delay: 3.4, ease: "easeOut" }}
          className="pt-16 border-t border-black/10"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-black/40 font-light text-sm tracking-wide">
              © 2025 Beloop Dynamic. All rights reserved.
            </div>
            <div className="flex items-center gap-8 text-black/40 font-light text-sm tracking-wide">
              <a href="#" className="hover:text-black transition-colors duration-500">Privacy Policy</a>
              <a href="#" className="hover:text-black transition-colors duration-500">Terms of Service</a>
              <a href="#" className="hover:text-black transition-colors duration-500">Cookie Policy</a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
