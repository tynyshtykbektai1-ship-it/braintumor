"use client"

import { useEffect, useState } from "react"
import { Shield, CheckCircle2, AlertTriangle, Brain } from "lucide-react"
import { CircularProgress } from "@/components/circular-progress"

interface ResultCardProps {
  prediction: string
  confidence: number
}

const MODEL_ACCURACY = 99.3

export function ResultCard({ prediction, confidence }: ResultCardProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [displayConfidence, setDisplayConfidence] = useState(0)
  const confidencePercent = Math.round(confidence * 1000) / 10

  useEffect(() => {
    setIsVisible(true)

    // Animate confidence from 0 to actual value
    const duration = 1500
    const steps = 60
    const increment = confidencePercent / steps
    let current = 0

    const timer = setInterval(() => {
      current += increment
      if (current >= confidencePercent) {
        setDisplayConfidence(confidencePercent)
        clearInterval(timer)
      } else {
        setDisplayConfidence(Math.round(current * 10) / 10)
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [confidencePercent])

  const isHighRisk = prediction !== "No Tumor"
  const confidenceColor =
    confidence > 0.8 ? "text-green-500" : confidence > 0.6 ? "text-medical-yellow" : "text-medical-orange"

  return (
    <div
      className={`
      w-full glass rounded-3xl p-6 sm:p-8 
      transition-all duration-500
      ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"}
      ${isHighRisk ? "shadow-lg shadow-medical-orange/20" : "shadow-lg shadow-green-500/20"}
    `}
    >
      {/* Header with prediction */}
      <div className="flex items-center gap-4 mb-6">
        <div
          className={`
          w-14 h-14 rounded-2xl flex items-center justify-center
          ${
            isHighRisk
              ? "bg-gradient-to-br from-medical-orange/20 to-medical-yellow/20"
              : "bg-gradient-to-br from-green-500/20 to-medical-blue/20"
          }
        `}
        >
          {isHighRisk ? (
            <AlertTriangle className="w-7 h-7 text-medical-orange" />
          ) : (
            <CheckCircle2 className="w-7 h-7 text-green-500" />
          )}
        </div>
        <div>
          <p className="text-sm text-muted-foreground mb-1">Анықталған класс</p>
          <h3 className="text-2xl font-bold text-foreground">{prediction}</h3>
        </div>
      </div>

      {/* Confidence Section */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        {/* Prediction Confidence - Dynamic */}
        <div className="glass-dark rounded-2xl p-4 text-center">
          <div className="flex justify-center mb-3">
            <CircularProgress
              value={displayConfidence}
              maxValue={100}
              size={80}
              strokeWidth={8}
              color={confidence > 0.8 ? "#22c55e" : confidence > 0.6 ? "#eab308" : "#f97316"}
            />
          </div>
          <p className="text-sm text-muted-foreground mb-1">Болжам сенімділігі</p>
          <p className={`text-2xl font-bold ${confidenceColor}`}>{displayConfidence.toFixed(1)}%</p>
        </div>

        {/* Model Accuracy - Static */}
        <div className="relative glass-dark rounded-2xl p-4 text-center overflow-hidden group">
          {/* Glow effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-medical-blue/10 to-medical-yellow/10 opacity-0 group-hover:opacity-100 transition-opacity" />

          <div className="relative">
            <div className="flex justify-center mb-3">
              <div className="w-20 h-20 rounded-full border-4 border-medical-blue/30 flex items-center justify-center bg-gradient-to-br from-medical-blue/10 to-medical-yellow/10">
                <Shield className="w-8 h-8 text-medical-blue" />
              </div>
            </div>
            <p className="text-sm text-muted-foreground mb-1">Модель дәлдігі</p>
            <div className="flex items-center justify-center gap-2">
              <p className="text-2xl font-bold text-medical-blue">{MODEL_ACCURACY}%</p>
              <div className="group/tooltip relative">
                <CheckCircle2 className="w-4 h-4 text-green-500 cursor-help" />
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-foreground text-background text-xs rounded-lg opacity-0 group-hover/tooltip:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                  Тест деректерінде алынған жалпы модель дәлдігі
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="flex items-start gap-3 p-4 rounded-xl bg-muted/50">
        <Brain className="w-5 h-5 text-medical-blue shrink-0 mt-0.5" />
        <p className="text-xs text-muted-foreground leading-relaxed">
          Бұл нәтиже тек ақпараттық мақсатта берілген. Нақты диагноз үшін медицина мамандарына хабарласыңыз.
        </p>
      </div>
    </div>
  )
}
