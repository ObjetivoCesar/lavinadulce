"use client"

import type React from "react"
import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import WhatsAppButton from "@/components/whatsapp-button"

export default function ContactoPage() {
  const [formData, setFormData] = useState({
    nombre: "",
    correo: "",
    telefono: "",
    tipoConsulta: "",
    mensaje: "",
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const whatsappUrgente = "https://wa.me/593995639050?text=Hola%2C%20tengo%20una%20consulta%20urgente"

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.nombre.trim()) newErrors.nombre = "El nombre es requerido"
    if (!formData.correo.trim()) {
      newErrors.correo = "El correo es requerido"
    } else if (!/\S+@\S+\.\S+/.test(formData.correo)) {
      newErrors.correo = "El correo no es válido"
    }
    if (!formData.telefono.trim()) newErrors.telefono = "El teléfono es requerido"
    if (!formData.tipoConsulta) newErrors.tipoConsulta = "Selecciona el tipo de consulta"
    if (!formData.mensaje.trim()) newErrors.mensaje = "El mensaje es requerido"

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    setIsSubmitting(true)
    // Simular envío
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Crear mensaje de WhatsApp con los datos del formulario
    const mensaje = `Hola, soy ${formData.nombre}. 
Consulta: ${formData.tipoConsulta}
Teléfono: ${formData.telefono}
Email: ${formData.correo}
Mensaje: ${formData.mensaje}`

    const whatsappUrl = `https://wa.me/593995639050?text=${encodeURIComponent(mensaje)}`
    window.open(whatsappUrl, "_blank")

    setIsSubmitting(false)
    setFormData({ nombre: "", correo: "", telefono: "", tipoConsulta: "", mensaje: "" })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }))
    }
  }

  return (
    <>
      <Header />
      <main className="pt-16">
        <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
          {/* Breadcrumbs */}
          <div className="container mx-auto px-4 py-4">
            <nav className="text-sm text-muted-foreground">
              <Link href="/" className="hover:text-primary transition-colors">
                Inicio
              </Link>
              <span className="mx-2">{">"}</span>
              <span className="text-foreground">Contacto</span>
            </nav>
          </div>

          {/* Hero Section */}
          <section className="relative min-h-[calc(100vh-4rem)] flex items-center">
            <div className="absolute inset-0">
              <img src="/portada_reposteria-cafeteria-loja.webp" alt="" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-[#820064]/50"></div>
            </div>
            <div className="relative z-10 container mx-auto px-4 text-center text-white drop-shadow-lg">
              <h1 className="text-4xl md:text-5xl font-bold mb-6" style={{ fontFamily: "var(--font-pacifico)" }}>
                Contacta a La Viña Dulce
              </h1>
              <p className="text-xl max-w-3xl mx-auto mb-8">
                Estamos cerca de ti en el centro de Loja. Haz tu pedido, resuelve tus dudas o agenda tu catering en minutos.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="https://wa.me/593995639050?text=Hola%2C%20tengo%20una%20consulta"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  📲 Escríbenos por WhatsApp
                </a>
              </div>
            </div>
          </section>

          <div className="container mx-auto px-4 py-12">
            <div className="max-w-6xl mx-auto">
              <div className="grid lg:grid-cols-3 gap-8">
                {/* Contact Form */}
                <div className="lg:col-span-2 bg-background rounded-2xl p-6 shadow-xl">
                  <h2 className="text-2xl font-bold text-primary mb-6 font-pacifico">Envíanos un Mensaje</h2>
                  <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                      <label htmlFor="nombre" className="block text-sm font-medium text-foreground mb-1">
                        Nombre Completo *
                      </label>
                      <input
                        type="text"
                        id="nombre"
                        name="nombre"
                        value={formData.nombre}
                        onChange={handleChange}
                        className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-colors ${
                          errors.nombre ? "border-red-500" : "border-border"
                        }`}
                        placeholder="Tu nombre completo"
                      />
                      {errors.nombre && <p className="text-red-500 text-xs mt-1">{errors.nombre}</p>}
                    </div>

                    <div>
                      <label htmlFor="correo" className="block text-sm font-medium text-foreground mb-1">
                        Correo Electrónico *
                      </label>
                      <input
                        type="email"
                        id="correo"
                        name="correo"
                        value={formData.correo}
                        onChange={handleChange}
                        className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-colors ${
                          errors.correo ? "border-red-500" : "border-border"
                        }`}
                        placeholder="tu@email.com"
                      />
                      {errors.correo && <p className="text-red-500 text-xs mt-1">{errors.correo}</p>}
                    </div>

                    <div>
                      <label htmlFor="telefono" className="block text-sm font-medium text-foreground mb-1">
                        Teléfono *
                      </label>
                      <input
                        type="tel"
                        id="telefono"
                        name="telefono"
                        value={formData.telefono}
                        onChange={handleChange}
                        className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-colors ${
                          errors.telefono ? "border-red-500" : "border-border"
                        }`}
                        placeholder="+593 99 123 4567"
                      />
                      {errors.telefono && <p className="text-red-500 text-xs mt-1">{errors.telefono}</p>}
                    </div>

                    <div className="md:col-span-2">
                      <label htmlFor="tipoConsulta" className="block text-sm font-medium text-foreground mb-1">
                        Tipo de Consulta *
                      </label>
                      <select
                        id="tipoConsulta"
                        name="tipoConsulta"
                        value={formData.tipoConsulta}
                        onChange={handleChange}
                        className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-colors ${
                          errors.tipoConsulta ? "border-red-500" : "border-border"
                        }`}
                      >
                        <option value="">Selecciona una opción</option>
                        <option value="Torta Personalizada">Torta Personalizada</option>
                        <option value="Catering">Catering</option>
                        <option value="Productos del Día">Productos del Día</option>
                        <option value="Repostería">Repostería</option>
                        <option value="Otro">Otro</option>
                      </select>
                      {errors.tipoConsulta && <p className="text-red-500 text-xs mt-1">{errors.tipoConsulta}</p>}
                    </div>

                    <div className="md:col-span-2">
                      <label htmlFor="mensaje" className="block text-sm font-medium text-foreground mb-1">
                        Mensaje/Pedido *
                      </label>
                      <textarea
                        id="mensaje"
                        name="mensaje"
                        rows={4}
                        value={formData.mensaje}
                        onChange={handleChange}
                        className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-colors ${
                          errors.mensaje ? "border-red-500" : "border-border"
                        }`}
                        placeholder="Cuéntanos cómo podemos ayudarte..."
                      ></textarea>
                      {errors.mensaje && <p className="text-red-500 text-xs mt-1">{errors.mensaje}</p>}
                    </div>

                    <div className="md:col-span-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-primary hover:bg-primary/90 text-white font-medium py-3 px-6 rounded-lg transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? "Enviando..." : "Enviar Mensaje"}
                      </button>
                    </div>
                  </form>
                </div>

                {/* Contact Info Sidebar */}
                <div className="space-y-6">
                  {/* Quick Contact */}
                  <div className="bg-background rounded-2xl p-6 shadow-xl">
                    <h3 className="text-xl font-bold text-primary mb-4 font-pacifico">Contacto Rápido</h3>
                    <div className="space-y-4">
                      <a
                        href="https://wa.me/593995639050"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 p-3 bg-green-50 hover:bg-green-100 rounded-lg transition-colors"
                      >
                        <div className="bg-green-100 p-2 rounded-full">
                          <span className="text-xl">💬</span>
                        </div>
                        <div>
                          <p className="font-medium">WhatsApp</p>
                          <p className="text-xs text-muted-foreground">Respuesta inmediata</p>
                        </div>
                      </a>

                      <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                        <div className="bg-blue-100 p-2 rounded-full">
                          <span className="text-xl">📞</span>
                        </div>
                        <div>
                          <p className="font-medium">Llámanos</p>
                          <p className="text-sm text-muted-foreground">+593 99 563 9050</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                        <div className="bg-purple-100 p-2 rounded-full">
                          <span className="text-xl">✉️</span>
                        </div>
                        <div>
                          <p className="font-medium">Email</p>
                          <p className="text-sm text-muted-foreground">pedidos@lavinadulce.com</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Location & Hours */}
                  <div className="bg-background rounded-2xl p-6 shadow-xl">
                    <h3 className="text-xl font-bold text-primary mb-4 font-pacifico">Visítanos</h3>
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <div className="bg-amber-100 p-2 rounded-full mt-1">
                          <span className="text-lg">📍</span>
                        </div>
                        <div>
                          <p className="font-medium">Ubicación</p>
                          <p className="text-sm text-muted-foreground">
                            Calle 18 de Noviembre, cerca del Parque San Sebastián, Loja
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <div className="bg-amber-100 p-2 rounded-full mt-1">
                          <span className="text-lg">🕒</span>
                        </div>
                        <div>
                          <p className="font-medium">Horario</p>
                          <p className="text-sm text-muted-foreground">Lun-Sáb: 8h00-20h00</p>
                          <p className="text-sm text-muted-foreground">Dom: 9h00-14h00</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Section */}
              <div className="mt-8 bg-background rounded-2xl p-6 shadow-xl">
                <h3 className="text-xl font-bold text-primary mb-4 font-pacifico">Nuestra Ubicación</h3>
                <div className="rounded-xl overflow-hidden">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3980.091279446212!2d-79.20631532425733!3d-4.001655644624821!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91cb4801bfbd8e7f%3A0x76dd4d348a7beab6!2sPasteler%C3%ADa%20La%20Vi%C3%B1a%20Dulce!5e0!3m2!1ses-419!2snl!4v1755645976028!5m2!1ses-419!2snl" 
                    width="100%" 
                    height="350" 
                    style={{border: 0}} 
                    allowFullScreen 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-[350px]"
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
        <WhatsAppButton />
      </main>
    </>
  )
}
