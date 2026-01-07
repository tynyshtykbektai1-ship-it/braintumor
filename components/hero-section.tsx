"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { Brain, Sparkles, Shield, Activity } from "lucide-react"

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="relative pt-8 pb-16 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <header className="max-w-7xl mx-auto mb-16">
        <nav
          className={`flex items-center justify-between transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}`}
        >
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-medical-blue to-medical-orange flex items-center justify-center animate-brain-pulse">
                <Brain className="w-7 h-7 text-primary-foreground" />
              </div>
            </div>
            <span className="text-xl font-bold text-foreground">NeuroAI</span>
          </div>

          <div className="hidden sm:flex items-center gap-2">
            <div className="glass px-4 py-2 rounded-full flex items-center gap-2">
              <Shield className="w-4 h-4 text-medical-blue" />
              <span className="text-sm font-medium text-foreground">99.3% дәлдік</span>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Content */}
      <div className="max-w-5xl mx-auto text-center">
        <div
          className={`transition-all duration-700 delay-150 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-8">
            <Sparkles className="w-4 h-4 text-medical-orange" />
            <span className="text-sm font-medium text-foreground">Жасанды интеллект технологиясы</span>
          </div>

          {/* Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight text-balance">
            Ми ісігін анықтайтын{" "}
            <span className="bg-gradient-to-r from-medical-blue via-medical-orange to-medical-yellow bg-clip-text text-transparent animate-gradient">
              жасанды интеллект
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 text-pretty">
            MRI суреттері негізінде автоматты диагностика. Жоғары дәлдікпен ми ісігінің түрін анықтаңыз.
          </p>

          {/* Stats */}
          <div
            className={`flex flex-wrap justify-center gap-6 sm:gap-12 transition-all duration-700 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <StatCard icon={<Activity className="w-5 h-5" />} value="99.3%" label="Модель дәлдігі" color="blue" />
            <StatCard icon={<Brain className="w-5 h-5" />} value="4" label="Ісік түрлері" color="orange" />
            <StatCard icon={<Shield className="w-5 h-5" />} value="<1с" label="Талдау уақыты" color="yellow" />
          </div>
        </div>
      </div>
    </section>
  )
}

function StatCard({
  icon,
  value,
  label,
  color,
}: { icon: React.ReactNode; value: string; label: string; color: "blue" | "orange" | "yellow" }) {
  const colorClasses = {
    blue: "from-medical-blue/20 to-medical-blue/5 text-medical-blue border-medical-blue/20",
    orange: "from-medical-orange/20 to-medical-orange/5 text-medical-orange border-medical-orange/20",
    yellow: "from-medical-yellow/20 to-medical-yellow/5 text-medical-yellow border-medical-yellow/20",
  }

  return (
    <div
      className={`glass px-6 py-4 rounded-2xl bg-gradient-to-br ${colorClasses[color]} border transition-transform hover:scale-105`}
    >
      <div className="flex items-center gap-3">
        <div className={colorClasses[color].split(" ")[3]}>{icon}</div>
        <div className="text-left">
          <div className="text-2xl font-bold text-foreground">{value}</div>
          <div className="text-sm text-muted-foreground">{label}</div>
        </div>
      </div>
    </div>
  )
}
