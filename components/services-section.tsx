import { Card } from "@/components/ui/card"
import { Users, Heart, MessageCircle, UserCheck } from "lucide-react"

export function ServicesSection() {
  const services = [
    {
      icon: UserCheck,
      title: "Derivaciones Personalizadas",
      description:
        "Analizo tu situación y te conecto con el psicólogo que mejor se adapte a tus necesidades específicas.",
    },
    {
      icon: Users,
      title: "Red de Profesionales",
      description:
        "Trabajo con una amplia red de psicólogos especializados en diferentes áreas y enfoques terapéuticos.",
    },
    {
      icon: Heart,
      title: "Acompañamiento Inicial",
      description: "Te guío en el proceso inicial para que te sientas cómodo y seguro al comenzar tu terapia.",
    },
    {
      icon: MessageCircle,
      title: "Asesoramiento Continuo",
      description: "Estoy disponible para responder tus dudas y asegurarme de que encuentres el apoyo que necesitas.",
    },
  ]

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-serif font-bold mb-4 text-balance">¿Cómo puedo ayudarte?</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Mi objetivo es facilitar tu acceso a la ayuda profesional que necesitas
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <service.icon className="text-primary" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{service.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
