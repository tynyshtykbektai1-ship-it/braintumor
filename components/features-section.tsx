"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { Zap, Shield, Brain, Clock, Target, Stethoscope } from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "Терең оқыту",
    description: "Заманауи нейрондық желілер арқылы жоғары дәлдікті талдау",
    color: "blue",
  },
  {
    icon: Shield,
    title: "99.3% дәлдік",
    description: "Тест деректерінде расталған жоғары сенімділік көрсеткіші",
    color: "orange",
  },
  {
    icon: Clock,
    title: "Жылдам нәтиже",
    description: "Бір секундтан аз уақытта талдау нәтижесін алыңыз",
    color: "yellow",
  },
  {
    icon: Target,
    title: "4 класс",
    description: "Glioma, Meningioma, Pituitary және No Tumor анықтау",
    color: "blue",
  },
  {
    icon: Zap,
    title: "Қолдануға оңай",
    description: "Суретті жүктеп, бір түймені басу арқылы талдау",
    color: "orange",
  },
  {
    icon: Stethoscope,
    title: "Медициналық көмек",
    description: "Дәрігерлерге диагностика процесін жеңілдету",
    color: "yellow",
  },
]

export function FeaturesSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">
            Неліктен біздің жүйені таңдау керек?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Заманауи жасанды интеллект технологиясы медициналық диагностиканы жаңа деңгейге көтереді
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} {...feature} delay={index * 100} isVisible={isVisible} />
          ))}
        </div>
      </div>
    </section>
  )
}

interface FeatureCardProps {
  icon: React.ElementType
  title: string
  description: string
  color: "blue" | "orange" | "yellow"
  delay: number
  isVisible: boolean
}

function FeatureCard({ icon: Icon, title, description, color, delay, isVisible }: FeatureCardProps) {
  const colorClasses = {
    blue: "from-medical-blue/20 to-medical-blue/5 text-medical-blue group-hover:shadow-medical-blue/20",
    orange: "from-medical-orange/20 to-medical-orange/5 text-medical-orange group-hover:shadow-medical-orange/20",
    yellow: "from-medical-yellow/20 to-medical-yellow/5 text-medical-yellow group-hover:shadow-medical-yellow/20",
  }

  const iconColorClasses = {
    blue: "from-medical-blue to-medical-blue-light",
    orange: "from-medical-orange to-medical-orange-light",
    yellow: "from-medical-yellow to-medical-yellow-light",
  }

  return (
    <div
      className={`
        group glass rounded-2xl p-6 
        transition-all duration-500 hover:scale-[1.02] hover:shadow-xl
        ${colorClasses[color]}
        ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}
      `}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div
        className={`
        w-12 h-12 rounded-xl mb-4 flex items-center justify-center
        bg-gradient-to-br ${iconColorClasses[color]}
        transition-transform duration-300 group-hover:scale-110
      `}
      >
        <Icon className="w-6 h-6 text-primary-foreground" />
      </div>
      <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
    </div>
  )
}
