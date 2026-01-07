import { Brain, Heart } from "lucide-react"

export function Footer() {
  return (
    <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-border/50">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-medical-blue to-medical-orange flex items-center justify-center">
              <Brain className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold text-foreground">NeuroAI</span>
          </div>

          {/* Copyright */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Жасалған</span>
            <Heart className="w-4 h-4 text-medical-orange fill-medical-orange" />
            <span>арқылы</span>
          </div>

          {/* Disclaimer */}
          <p className="text-xs text-muted-foreground text-center sm:text-right max-w-xs">
            Бұл жүйе тек ақпараттық мақсатта жасалған. Медициналық кеңес үшін дәрігерге хабарласыңыз.
          </p>
        </div>
      </div>
    </footer>
  )
}
