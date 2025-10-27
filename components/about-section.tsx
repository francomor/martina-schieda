import Image from "next/image"
import { Card } from "@/components/ui/card"
import { GraduationCap, Award, Users, BookOpen } from "lucide-react"

export function AboutSection() {
  const credentials = [
    {
      icon: GraduationCap,
      title: "Licenciada en Psicología",
      description: "Universidad de Buenos Aires (UBA)",
    },
    {
      icon: Award,
      title: "Especialización",
      description: "Derivaciones y coordinación terapéutica",
    },
    {
      icon: Users,
      title: "Red Profesional",
      description: "Más de 50 psicólogos especializados",
    },
    {
      icon: BookOpen,
      title: "Formación Continua",
      description: "Actualización constante en nuevas terapias",
    },
  ]

  return (
    <section id="quien-soy" className="py-20 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image Column */}
          <div className="relative">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/professional-psychologist-portrait-in-modern-offic.jpg"
                alt="Lic. Martina Schieda"
                fill
                className="object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary/10 rounded-2xl -z-10" />
          </div>

          {/* Content Column */}
          <div>
            <h2 className="text-4xl sm:text-5xl font-serif font-bold mb-6 text-balance">Sobre mí</h2>
            <div className="space-y-4 text-lg text-muted-foreground leading-relaxed mb-8">
              <p>
                Soy la <strong className="text-foreground">Licenciada Martina Schieda</strong>, psicóloga con más de 5
                años de experiencia en el campo de la salud mental. Mi pasión es ayudar a las personas a encontrar el
                apoyo profesional que necesitan para su bienestar emocional.
              </p>
              <p>
                A lo largo de mi carrera, he comprendido que cada persona es única y requiere un enfoque terapéutico
                específico. Por eso, me especialicé en{" "}
                <strong className="text-foreground">derivaciones personalizadas</strong>, conectando a cada paciente con
                el profesional más adecuado para sus necesidades particulares.
              </p>
              <p>
                Trabajo con una amplia red de psicólogos especializados en diferentes áreas: ansiedad, depresión,
                terapia de pareja, trauma, terapia infantil, y muchas más. Mi objetivo es que encuentres no solo un
                psicólogo, sino <strong className="text-foreground">tu psicólogo</strong>.
              </p>
            </div>

            {/* Credentials Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {credentials.map((credential, index) => (
                <Card key={index} className="p-4 bg-background">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <credential.icon className="text-primary" size={20} />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">{credential.title}</h4>
                      <p className="text-sm text-muted-foreground">{credential.description}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
