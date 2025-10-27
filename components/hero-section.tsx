import { Button } from "@/components/ui/button"
import { ArrowRight, Heart } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-secondary to-background"
    >
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6 animate-fade-in-up">
            <Heart className="text-primary" size={20} />
            <span className="text-sm font-medium text-primary">Psicología Profesional</span>
          </div>

          <h1
            className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold mb-6 text-balance animate-fade-in-up"
            style={{ animationDelay: "0.1s" }}
          >
            Tu bienestar emocional es mi prioridad
          </h1>

          <p
            className="text-xl sm:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed text-pretty animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            Soy la Lic. Martina Schieda, psicóloga especializada en conectarte con el profesional ideal para tus
            necesidades específicas.
          </p>

          <div
            className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up"
            style={{ animationDelay: "0.3s" }}
          >
            <Button size="lg" asChild className="text-lg px-8">
              <Link href="#contacto">
                Consultar ahora
                <ArrowRight className="ml-2" size={20} />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="text-lg px-8 bg-transparent">
              <Link href="#quien-soy">Conocer más</Link>
            </Button>
          </div>

          <div
            className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto animate-fade-in-up"
            style={{ animationDelay: "0.4s" }}
          >
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">10+</div>
              <div className="text-muted-foreground">Años de experiencia</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">500+</div>
              <div className="text-muted-foreground">Pacientes derivados</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">50+</div>
              <div className="text-muted-foreground">Profesionales en red</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
