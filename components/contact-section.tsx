"use client"

import type React from "react"
import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { MessageCircle, Mail, Phone, MapPin } from "lucide-react"

export function ContactSection() {
  const [formData, setFormData] = useState({
    nombre: "",
    telefono: "",
    edad: "",
    motivoConsulta: "",
    obraSocial: "",
    disponibilidadHoraria: "",
    preferenciaModalidad: "",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const whatsappMessage = `*SOLICITUD DE DERIVACIÓN*

📋 *Datos del Paciente:*
• Nombre: ${formData.nombre}
• Teléfono: ${formData.telefono}
• Edad: ${formData.edad} años

🔍 *Motivo de Consulta:*
${formData.motivoConsulta}

💳 *Obra Social:*
${formData.obraSocial || "No especificada"}

⏰ *Disponibilidad Horaria:*
${formData.disponibilidadHoraria || "No especificada"}

💻 *Preferencia de Modalidad:*
${formData.preferenciaModalidad || "No especificada"}`

    const encodedMessage = encodeURIComponent(whatsappMessage)
    const whatsappNumber = "5492302200186"
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`

    window.open(whatsappUrl, "_blank")

    // Clear form
    setFormData({
      nombre: "",
      telefono: "",
      edad: "",
      motivoConsulta: "",
      obraSocial: "",
      disponibilidadHoraria: "",
      preferenciaModalidad: "",
    })
  }

  const handleDirectWhatsApp = () => {
    const whatsappNumber = "5492302200186"
    const defaultMessage = encodeURIComponent("Hola, me gustaría consultar sobre tus servicios de derivación.")
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${defaultMessage}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <section id="contacto" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-serif font-bold mb-4 text-balance">Contacto</h2>
            <p className="text-xl text-muted-foreground text-pretty">
              Completá el formulario con tu información y te ayudaré a encontrar el profesional ideal para vos.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="p-8">
              <h3 className="text-2xl font-semibold mb-2">Formulario de Derivación</h3>
              <p className="text-sm text-muted-foreground mb-6">
                Completá tus datos y te contactaré por WhatsApp para coordinar la derivación.
              </p>
              <form onSubmit={handleWhatsAppSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="nombre">Nombre completo *</Label>
                  <Input
                    id="nombre"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleInputChange}
                    required
                    placeholder="Tu nombre completo"
                  />
                </div>

                <div>
                  <Label htmlFor="telefono">Teléfono *</Label>
                  <Input
                    id="telefono"
                    name="telefono"
                    type="tel"
                    value={formData.telefono}
                    onChange={handleInputChange}
                    required
                    placeholder="+54 9 11 1234-5678"
                  />
                </div>

                <div>
                  <Label htmlFor="edad">Edad *</Label>
                  <Input
                    id="edad"
                    name="edad"
                    type="number"
                    value={formData.edad}
                    onChange={handleInputChange}
                    required
                    placeholder="Ej: 28"
                    min="1"
                    max="120"
                  />
                </div>

                <div>
                  <Label htmlFor="motivoConsulta">Motivo de consulta *</Label>
                  <Textarea
                    id="motivoConsulta"
                    name="motivoConsulta"
                    value={formData.motivoConsulta}
                    onChange={handleInputChange}
                    required
                    placeholder="Contame brevemente qué te gustaría trabajar en terapia..."
                    rows={4}
                  />
                </div>

                <div>
                  <Label htmlFor="obraSocial">Obra Social / Prepaga</Label>
                  <Input
                    id="obraSocial"
                    name="obraSocial"
                    value={formData.obraSocial}
                    onChange={handleInputChange}
                    placeholder="Ej: OSDE, Swiss Medical, Particular"
                  />
                </div>

                <div>
                  <Label htmlFor="disponibilidadHoraria">Disponibilidad horaria</Label>
                  <Input
                    id="disponibilidadHoraria"
                    name="disponibilidadHoraria"
                    value={formData.disponibilidadHoraria}
                    onChange={handleInputChange}
                    placeholder="Ej: Lunes y miércoles por la tarde"
                  />
                </div>

                <div>
                  <Label htmlFor="preferenciaModalidad">Preferencia de modalidad</Label>
                  <select
                    id="preferenciaModalidad"
                    name="preferenciaModalidad"
                    value={formData.preferenciaModalidad}
                    onChange={handleInputChange}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    <option value="">Seleccionar...</option>
                    <option value="Presencial">Presencial</option>
                    <option value="Virtual">Virtual</option>
                    <option value="Sin preferencia">Sin preferencia</option>
                  </select>
                </div>

                <Button type="submit" className="w-full" size="lg">
                  <MessageCircle className="mr-2" size={20} />
                  Enviar Solicitud por WhatsApp
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  Al enviar, se abrirá WhatsApp con tu información organizada
                </p>
              </form>
            </Card>

            {/* Contact Info */}
            <div className="space-y-6">
              <Card className="p-8 bg-primary text-primary-foreground">
                <h3 className="text-2xl font-semibold mb-4">Consulta Directa</h3>
                <p className="mb-6 opacity-90">
                  ¿Preferís una conversación más directa? Contactame por WhatsApp y responderé a la brevedad.
                </p>
                <Button
                  onClick={handleDirectWhatsApp}
                  variant="secondary"
                  size="lg"
                  className="w-full bg-primary-foreground text-primary hover:bg-primary-foreground/90"
                >
                  <MessageCircle className="mr-2" size={20} />
                  Abrir WhatsApp
                </Button>
              </Card>

              <Card className="p-8">
                <h3 className="text-xl font-semibold mb-6">Información de contacto</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Mail className="text-primary" size={20} />
                    </div>
                    <div>
                      <p className="font-medium">Email</p>
                      <a
                        href="mailto:lic.martinaschieda@gmail.com"
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        lic.martinaschieda@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone className="text-primary" size={20} />
                    </div>
                    <div>
                      <p className="font-medium">Teléfono</p>
                      <a
                        href="tel:+5492302200186"
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        +54 9 2302 20-0186
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="text-primary" size={20} />
                    </div>
                    <div>
                      <p className="font-medium">Ubicación</p>
                      <p className="text-muted-foreground">Córdoba, Argentina</p>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-secondary">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  <strong className="text-foreground">Horario de atención:</strong>
                  <br />
                  Lunes a Viernes: 9:00 - 18:00 hs
                  <br />
                  Respondo consultas dentro de las 24 horas hábiles.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
