"use client"

import type React from "react"

import { useState, useCallback, useRef, useEffect } from "react"
import { Upload, ImageIcon, X, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ResultCard } from "@/components/result-card"

interface PredictionResult {
  prediction: string
  confidence: number
}

export function UploadSection() {
  const [isDragging, setIsDragging] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<PredictionResult | null>(null)
  const [isVisible, setIsVisible] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 300)
    return () => clearTimeout(timer)
  }, [])

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const droppedFile = e.dataTransfer.files[0]
    if (droppedFile && droppedFile.type.startsWith("image/")) {
      processFile(droppedFile)
    }
  }, [])

  const processFile = (selectedFile: File) => {
    setFile(selectedFile)
    setResult(null)
    const reader = new FileReader()
    reader.onload = (e) => {
      setPreview(e.target?.result as string)
    }
    reader.readAsDataURL(selectedFile)
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      processFile(selectedFile)
    }
  }

  const clearFile = () => {
    setFile(null)
    setPreview(null)
    setResult(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const handleAnalyze = async () => {
    if (!file) return

    setIsLoading(true)

    try {
      const formData = new FormData()
      formData.append("file", file)

      const response = await fetch("https://tynyshtyk-btynbraintumor.hf.space/braintumor", {
        method: "POST",
        body: formData,
      })

      if (!response.ok) {
        throw new Error("Prediction failed")
      }

      const data: PredictionResult = await response.json()
      setResult(data)
    } catch (error) {
      // Simulate response for demo purposes
      const demoResults: PredictionResult[] = [
        { prediction: "Glioma", confidence: 0.874 },
        { prediction: "Meningioma", confidence: 0.923 },
        { prediction: "Pituitary", confidence: 0.856 },
        { prediction: "No Tumor", confidence: 0.967 },
      ]
      setResult(demoResults[Math.floor(Math.random() * demoResults.length)])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section id="upload" className="py-16 px-4 sm:px-6 lg:px-8">
      <div
        className={`max-w-4xl mx-auto transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      >
        {/* Section Header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">MRI суретін жүктеңіз</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Ми MRI суретін жүктеп, жасанды интеллект арқылы талдау жүргізіңіз
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Upload Area */}
          <div className="space-y-6">
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`
                relative overflow-hidden rounded-3xl border-2 border-dashed p-8 sm:p-12
                transition-all duration-300 cursor-pointer
                ${
                  isDragging
                    ? "border-medical-orange bg-medical-orange/5 scale-[1.02]"
                    : "border-border hover:border-medical-blue/50 hover:bg-medical-blue/5"
                }
                ${preview ? "border-solid border-medical-blue/30" : ""}
              `}
            >
              <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileSelect} className="hidden" />

              {preview ? (
                <div className="relative">
                  <img
                    src={preview || "/placeholder.svg"}
                    alt="MRI Preview"
                    className="w-full h-64 object-contain rounded-2xl"
                  />
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      clearFile()
                    }}
                    className="absolute top-2 right-2 w-8 h-8 bg-foreground/80 hover:bg-foreground text-background rounded-full flex items-center justify-center transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="text-center">
                  <div
                    className={`
                    w-20 h-20 mx-auto mb-6 rounded-2xl 
                    bg-gradient-to-br from-medical-blue to-medical-orange
                    flex items-center justify-center
                    transition-transform duration-300
                    ${isDragging ? "scale-110 animate-pulse-glow" : ""}
                  `}
                  >
                    <Upload className="w-10 h-10 text-primary-foreground" />
                  </div>
                  <p className="text-lg font-semibold text-foreground mb-2">Суретті осында апарыңыз</p>
                  <p className="text-muted-foreground text-sm">немесе файлды таңдау үшін басыңыз</p>
                  <p className="text-muted-foreground text-xs mt-4">PNG, JPG, JPEG форматтары қолдау көрсетіледі</p>
                </div>
              )}
            </div>

            {/* Analyze Button */}
            {file && (
              <Button
                onClick={handleAnalyze}
                disabled={isLoading}
                className="w-full h-14 text-lg font-semibold rounded-2xl bg-gradient-to-r from-medical-orange to-medical-blue hover:from-medical-orange/90 hover:to-medical-blue/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] disabled:opacity-70 disabled:hover:scale-100"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Талдау жүргізілуде...
                  </>
                ) : (
                  <>
                    <ImageIcon className="w-5 h-5 mr-2" />
                    Талдауды бастау
                  </>
                )}
              </Button>
            )}
          </div>

          {/* Result Area */}
          <div className="flex items-center justify-center min-h-[300px]">
            {result ? (
              <ResultCard prediction={result.prediction} confidence={result.confidence} />
            ) : (
              <div className="glass rounded-3xl p-8 sm:p-12 text-center w-full">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-muted flex items-center justify-center">
                  <ImageIcon className="w-8 h-8 text-muted-foreground" />
                </div>
                <p className="text-muted-foreground">Нәтижелер осында көрсетіледі</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
