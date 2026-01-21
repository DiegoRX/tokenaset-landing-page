"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Building, Activity, Landmark, Shield, Lock, Eye, ArrowRight, Menu, X, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useState } from "react"

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
}

export default function TokenasetLanding() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  
  // Estado para el formulario
  const [formStatus, setFormStatus] = useState(null) // null | "submitting" | "success" | "error"

  async function handleSubmit(e) {
    e.preventDefault()
    setFormStatus("submitting")
    
    const formData = new FormData(e.target)
    
    try {
      // Tu ID de Formspree integrado aquí
      const response = await fetch("https://formspree.io/f/xqeedvlr", {
        method: "POST",
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      })

      if (response.ok) {
        setFormStatus("success")
        e.target.reset() 
      } else {
        setFormStatus("error")
      }
    } catch (error) {
      setFormStatus("error")
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-zinc-300">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-slate-950/80 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
<div className="flex items-center gap-2">
              <Image 
                src="https://i.postimg.cc/hP60RMdt/Diseno-sin-titulo-removebg-preview.png" 
                alt="Tokenaset Logo" 
                width={40} 
                height={40} 
                className="rounded-full"
              />
              <span className="text-xl font-bold tracking-tight text-white">TokenAset</span>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#solutions" className="text-sm text-zinc-400 hover:text-white transition-colors">
                Solutions
              </a>
              <a href="#infrastructure" className="text-sm text-zinc-400 hover:text-white transition-colors">
                Infrastructure
              </a>
              <a href="#contact" className="text-sm text-zinc-400 hover:text-white transition-colors">
                Contact
              </a>
            </div>

            <div className="hidden md:block">
               <a href="#contact" className="block text-sm text-blue-400 hover:text-white transition-colors">
              <Button  variant="outline" className="w-full border-blue-500/50 text-blue-400 hover:bg-blue-500/10 hover:text-white bg-transparent">
                Request Access
              </Button>
                 </a>
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden text-zinc-400 hover:text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/5 bg-slate-950/95 backdrop-blur-xl">
            <div className="px-4 py-4 space-y-3">
              <a href="#solutions" className="block text-sm text-zinc-400 hover:text-white transition-colors">
                Solutions
              </a>
              <a href="#infrastructure" className="block text-sm text-zinc-400 hover:text-white transition-colors">
                Infrastructure
              </a>
              <a href="#contact" className="block text-sm text-zinc-400 hover:text-white transition-colors">
                Company
              </a>
              <a href="#contact" className="block text-sm text-blue-400 hover:text-white transition-colors">
              <Button  variant="outline" className="w-full border-blue-500/50 text-blue-400 hover:bg-blue-500/10 hover:text-white bg-transparent">
                Request Access
              </Button>
                 </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section - Dramatic with Glowing Gradient */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Animated mesh gradient background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-950 to-slate-950" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-blue-600/30 via-indigo-600/20 to-cyan-500/10 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute top-1/3 left-1/3 w-[400px] h-[400px] bg-gradient-to-br from-indigo-500/20 to-transparent rounded-full blur-[80px]" />
        </div>
        
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:72px_72px]" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="initial"
            animate="animate"
            variants={staggerContainer}
            className="space-y-8"
          >
            {/* Glowing headline container */}
            <motion.div variants={fadeInUp} className="relative">
              {/* Glow effect behind headline */}
              <div className="absolute inset-0 -z-10 flex items-center justify-center">
                <div className="w-full max-w-4xl h-32 bg-gradient-to-r from-blue-500/40 via-indigo-500/50 to-blue-500/40 blur-[100px] rounded-full" />
              </div>
              
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white text-balance">
                Institutional infrastructure for{" "}
                <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                  digital asset settlement
                </span>
              </h1>
            </motion.div>

            <motion.p
              variants={fadeInUp}
              className="mx-auto max-w-3xl text-lg sm:text-xl text-zinc-400 text-balance"
            >
              A bridge between traditional finance and blockchain efficiency. 
              Settlement, treasury, and custody for regulated institutions.
            </motion.p>
          </motion.div> 
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-950 to-transparent" />
      </section>

      {/* Trust/Compliance Strip */}
      <section className="relative z-10 border-y border-white/5 bg-slate-900/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 text-zinc-500 text-sm">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              <span>SOC2 Compliance</span>
            </div>
            <div className="flex items-center gap-2">
              <Lock className="h-5 w-5" />
              <span>Audited</span>
            </div>
            <div className="flex items-center gap-2">
              <Eye className="h-5 w-5" />
              <span>Regulated Partners</span>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Section - Grid of Cards with Hover Effects */}
      <section id="solutions" className="relative py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
              Institutional Solutions
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              Three fundamental pillars for managing digital assets at an institutional scale.
            </p>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-6"
          >
            {/* Card 1 - Institutional Settlement */}
            <motion.div variants={fadeInUp}>
              <Card className="group relative h-full bg-slate-900/50 border-zinc-800/50 hover:border-blue-500/50 transition-all duration-300 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <CardContent className="relative p-8">
                  <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-500/10 border border-blue-500/20">
                    <Building className="h-8 w-8 text-blue-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">
                    Institutional Settlement
                  </h3>
                  <p className="text-zinc-400 leading-relaxed">
                    Operation settlement with immediate finality and reduced counterparty risk.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Card 2 - Liquidity Operations */}
            <motion.div variants={fadeInUp}>
              <Card className="group relative h-full bg-slate-900/50 border-zinc-800/50 hover:border-blue-500/50 transition-all duration-300 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <CardContent className="relative p-8">
                  <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-500/10 border border-blue-500/20">
                    <Activity className="h-8 w-8 text-blue-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">
                    Liquidity Operations
                  </h3>
                  <p className="text-zinc-400 leading-relaxed">
                    Access to deep markets for efficient capital management.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Card 3 - Corporate Treasury */}
            <motion.div variants={fadeInUp}>
              <Card className="group relative h-full bg-slate-900/50 border-zinc-800/50 hover:border-blue-500/50 transition-all duration-300 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <CardContent className="relative p-8">
                  <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-500/10 border border-blue-500/20">
                    <Landmark className="h-8 w-8 text-blue-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">
                    Corporate Treasury
                  </h3>
                  <p className="text-zinc-400 leading-relaxed">
                    Advanced tools for holding and transferring proprietary crypto assets.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Infrastructure Section */}
      <section id="infrastructure" className="relative py-24 md:py-32 bg-slate-900/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Visual/Graphic placeholder */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 border border-zinc-800/50 overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,_var(--tw-gradient-stops))] from-blue-500/10 via-transparent to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="grid grid-cols-3 gap-4 p-8">
                    {[...Array(9)].map((_, i) => {
                      const row = Math.floor(i / 3)
                      const col = i % 3
                      const delay = (row + col) * 0.15
                      
                      return (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
                          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                          viewport={{ once: true }}
                          transition={{ 
                            duration: 0.5, 
                            delay: delay,
                            type: "spring",
                            stiffness: 200
                          }}
                          animate={{
                            y: [0, -8, 0],
                            boxShadow: [
                              "0 0 0 rgba(59, 130, 246, 0)",
                              "0 0 20px rgba(59, 130, 246, 0.3)",
                              "0 0 0 rgba(59, 130, 246, 0)"
                            ]
                          }}
                          whileHover={{ 
                            scale: 1.15, 
                            rotate: 5,
                            boxShadow: "0 0 30px rgba(59, 130, 246, 0.5)"
                          }}
                          className="w-16 h-16 rounded-lg bg-gradient-to-br from-blue-500/30 to-indigo-500/20 border border-blue-500/30 cursor-pointer backdrop-blur-sm"
                          style={{
                            animationDelay: `${delay + i * 0.3}s`,
                            animationDuration: `${2 + (i * 0.2)}s`,
                            animationIterationCount: "infinite",
                            animationName: "float"
                          }}
                        />
                      )
                    })}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Text content */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
                  Security and Compliance
                </h2>
                <p className="text-zinc-400 text-lg">
                  Institutional-grade security infrastructure designed for regulated counterparties.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                    <Shield className="h-6 w-6 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-1">MPC Protocols</h3>
                    <p className="text-zinc-400">Multi-party computation for maximum key security.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                    <Lock className="h-6 w-6 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-1">Segregated Custody</h3>
                    <p className="text-zinc-400">Complete asset isolation per client.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                    <Eye className="h-6 w-6 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-1">Real-Time Audits</h3>
                    <p className="text-zinc-400">Continuous monitoring and compliance reporting.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section - Functionality Integrated */}
      <section id="contact" className="relative py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
                Contact
              </h2>
              <p className="text-zinc-400">
                Ready to transform your digital asset infrastructure? Contact us.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Card className="bg-slate-900/80 border-zinc-800/50 backdrop-blur-sm">
                <CardContent className="p-8">
                  
                  {/* Mensaje de éxito si el formulario se envió */}
                  {formStatus === 'success' ? (
                     <div className="text-center py-12 space-y-4 animate-in fade-in zoom-in duration-500">
                        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-500/10 text-green-500 mb-4 border border-green-500/20">
                           <CheckCircle className="h-10 w-10" />
                        </div>
                        <h3 className="text-2xl font-bold text-white">Message Sent</h3>
                        <p className="text-zinc-400">Thank you for contacting TokenAset. We will get back to you shortly.</p>
                        <Button 
                          variant="outline" 
                          onClick={() => setFormStatus(null)}
                          className="mt-4 border-zinc-700 text-zinc-300 hover:bg-slate-800 bg-transparent"
                        >
                          Send another message
                        </Button>
                     </div>
                  ) : (
                    /* Formulario Activo */
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label htmlFor="name" className="text-sm font-medium text-zinc-300">
                            Name
                          </label>
                          <Input
                            id="name"
                            name="name" // Obligatorio para Formspree
                            required
                            placeholder="Your name"
                            className="bg-slate-800/50 border-zinc-700/50 text-white placeholder:text-zinc-500 focus:border-blue-500/50 focus:ring-blue-500/20"
                          />
                        </div>
                        <div className="space-y-2">
                          <label htmlFor="company" className="text-sm font-medium text-zinc-300">
                            Company
                          </label>
                          <Input
                            id="company"
                            name="company" // Obligatorio para Formspree
                            required
                            placeholder="Your company"
                            className="bg-slate-800/50 border-zinc-700/50 text-white placeholder:text-zinc-500 focus:border-blue-500/50 focus:ring-blue-500/20"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="email" className="text-sm font-medium text-zinc-300">
                          Email
                        </label>
                        <Input
                          id="email"
                          name="email" // Obligatorio para Formspree
                          type="email"
                          required
                          placeholder="you@company.com"
                          className="bg-slate-800/50 border-zinc-700/50 text-white placeholder:text-zinc-500 focus:border-blue-500/50 focus:ring-blue-500/20"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="message" className="text-sm font-medium text-zinc-300">
                          Message
                        </label>
                        <textarea
                          id="message"
                          name="message" // Obligatorio para Formspree
                          required
                          rows={4}
                          placeholder="Tell us about your needs..."
                          className="w-full rounded-md bg-slate-800/50 border border-zinc-700/50 text-white placeholder:text-zinc-500 focus:border-blue-500/50 focus:ring-blue-500/20 focus:ring-[3px] focus:outline-none px-3 py-2 text-sm transition-[color,box-shadow]"
                        />
                      </div>
                      <Button
                        type="submit"
                        disabled={formStatus === "submitting"}
                        className="w-full bg-blue-600 hover:bg-blue-500 text-white h-12 text-base disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {formStatus === "submitting" ? "Sending..." : "Send Message"}
                        {!formStatus && <ArrowRight className="ml-2 h-4 w-4" />}
                      </Button>

                      {formStatus === "error" && (
                         <p className="text-red-400 text-sm text-center">Something went wrong. Please try again.</p>
                      )}
                    </form>
                  )}

                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-slate-900/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                  <Image 
                src="https://i.postimg.cc/hP60RMdt/Diseno-sin-titulo-removebg-preview.png" 
                alt="TokenAset Logo" 
                width={40} 
                height={40} 
                className="rounded-full"
              />
                <span className="text-xl font-bold tracking-tight text-white">TokenAset</span>
              </div>
              <p className="text-sm text-zinc-500">
                Institutional infrastructure for digital assets.
              </p>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-zinc-500">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Press</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-zinc-500">
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Compliance</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-white mb-4">Socials</h4>
              <ul className="space-y-2 text-sm text-zinc-500">
                <li><a href="#" className="hover:text-white transition-colors">Twitter</a></li>
                <li><a href="#" className="hover:text-white transition-colors">LinkedIn</a></li>
                <li><a href="#" className="hover:text-white transition-colors">GitHub</a></li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-white/5 text-center text-sm text-zinc-500">
            © 2026 Tokenaset. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}
