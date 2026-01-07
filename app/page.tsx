import { HeroSection } from "@/components/hero-section"
import { UploadSection } from "@/components/upload-section"
import { FeaturesSection } from "@/components/features-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-medical-blue-light/20 via-background to-medical-orange-light/10">
      {/* Background decorative elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-medical-blue/10 rounded-full blur-3xl animate-float" />
        <div
          className="absolute top-1/2 -left-40 w-80 h-80 bg-medical-orange/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute -bottom-40 right-1/3 w-72 h-72 bg-medical-yellow/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="relative z-10">
        <HeroSection />
        <UploadSection />
        <FeaturesSection />
        <Footer />
      </div>
    </main>
  )
}
