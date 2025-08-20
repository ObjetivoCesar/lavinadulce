"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Upload, CheckCircle } from "lucide-react"

interface FormData {
  name: string
  phone: string
  email: string
  eventDate: string
  description: string
  flavor: string
  size: string
  image: File | null
  comments: string
}

export default function CustomCakeForm() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    phone: "",
    email: "",
    eventDate: "",
    description: "",
    flavor: "",
    size: "",
    image: null,
    comments: "",
  })

  const [errors, setErrors] = useState<Partial<FormData>>({})
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const validateForm = () => {
    const newErrors: Partial<FormData> = {}

    if (!formData.name.trim()) newErrors.name = "El nombre es requerido"
    if (!formData.phone.trim()) newErrors.phone = "El teléfono es requerido"
    if (!formData.eventDate) newErrors.eventDate = "La fecha del evento es requerida"
    if (!formData.description.trim()) newErrors.description = "La descripción es requerida"
    if (!formData.flavor) newErrors.flavor = "Selecciona un sabor"
    if (!formData.size) newErrors.size = "Selecciona un tamaño"

    // Phone validation
    if (formData.phone && !/^\d{10}$/.test(formData.phone.replace(/\D/g, ""))) {
      newErrors.phone = "Ingresa un teléfono válido (10 dígitos)"
    }

    // Email validation (optional but if provided, must be valid)
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Ingresa un email válido"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null
    setFormData((prev) => ({ ...prev, image: file }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setIsSubmitted(true)
    setIsSubmitting(false)
  }

  if (isSubmitted) {
    return (
      <div className="bg-card p-8 rounded-lg border border-border text-center">
        <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
        <h3 className="text-2xl font-semibold text-primary mb-2">¡Solicitud Enviada!</h3>
        <p className="text-muted-foreground mb-4">
          Hemos recibido tu solicitud de torta personalizada. Nos pondremos en contacto contigo en las próximas 24 horas
          para confirmar los detalles y enviarte la cotización.
        </p>
        <p className="text-sm text-muted-foreground">
          También puedes contactarnos directamente por WhatsApp:
          <a href="https://wa.me/593995639050" className="text-primary hover:underline ml-1">
            +593 99 563 9050
          </a>
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="bg-card p-8 rounded-lg border border-border space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        {/* Name */}
        <div>
          <Label htmlFor="name">Nombre *</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => handleInputChange("name", e.target.value)}
            className={errors.name ? "border-red-500" : ""}
            placeholder="Tu nombre completo"
          />
          {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
        </div>

        {/* Phone */}
        <div>
          <Label htmlFor="phone">Teléfono *</Label>
          <Input
            id="phone"
            value={formData.phone}
            onChange={(e) => handleInputChange("phone", e.target.value)}
            className={errors.phone ? "border-red-500" : ""}
            placeholder="0999123456"
          />
          {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
        </div>

        {/* Email */}
        <div>
          <Label htmlFor="email">Correo (opcional)</Label>
          <Input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => handleInputChange("email", e.target.value)}
            className={errors.email ? "border-red-500" : ""}
            placeholder="tu@email.com"
          />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
        </div>

        {/* Event Date */}
        <div>
          <Label htmlFor="eventDate">Fecha del Evento *</Label>
          <Input
            id="eventDate"
            type="date"
            value={formData.eventDate}
            onChange={(e) => handleInputChange("eventDate", e.target.value)}
            className={errors.eventDate ? "border-red-500" : ""}
            min={new Date().toISOString().split("T")[0]}
          />
          {errors.eventDate && <p className="text-red-500 text-sm mt-1">{errors.eventDate}</p>}
        </div>

        {/* Flavor */}
        <div>
          <Label htmlFor="flavor">Sabor Preferido *</Label>
          <Select value={formData.flavor} onValueChange={(value) => handleInputChange("flavor", value)}>
            <SelectTrigger className={errors.flavor ? "border-red-500" : ""}>
              <SelectValue placeholder="Selecciona un sabor" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="vainilla">Vainilla</SelectItem>
              <SelectItem value="chocolate">Chocolate</SelectItem>
              <SelectItem value="red-velvet">Red Velvet</SelectItem>
              <SelectItem value="tres-leches">Tres Leches</SelectItem>
              <SelectItem value="frutos-rojos">Frutos Rojos</SelectItem>
              <SelectItem value="maracuya">Maracuyá</SelectItem>
              <SelectItem value="oreo">Oreo</SelectItem>
              <SelectItem value="otro">Otro (especificar en comentarios)</SelectItem>
            </SelectContent>
          </Select>
          {errors.flavor && <p className="text-red-500 text-sm mt-1">{errors.flavor}</p>}
        </div>

        {/* Size */}
        <div>
          <Label htmlFor="size">Tamaño/Porciones *</Label>
          <Select value={formData.size} onValueChange={(value) => handleInputChange("size", value)}>
            <SelectTrigger className={errors.size ? "border-red-500" : ""}>
              <SelectValue placeholder="Selecciona el tamaño" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="10-15">10-15 porciones</SelectItem>
              <SelectItem value="20-25">20-25 porciones</SelectItem>
              <SelectItem value="30-40">30-40 porciones</SelectItem>
              <SelectItem value="50-60">50-60 porciones</SelectItem>
              <SelectItem value="80-100">80-100 porciones</SelectItem>
              <SelectItem value="mas-100">Más de 100 porciones</SelectItem>
            </SelectContent>
          </Select>
          {errors.size && <p className="text-red-500 text-sm mt-1">{errors.size}</p>}
        </div>
      </div>

      {/* Description */}
      <div>
        <Label htmlFor="description">Descripción de la Idea *</Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) => handleInputChange("description", e.target.value)}
          className={errors.description ? "border-red-500" : ""}
          placeholder="Describe tu idea: colores, temática, elementos decorativos, mensaje especial, etc."
          rows={4}
        />
        {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description}</p>}
      </div>

      {/* File Upload */}
      <div>
        <Label htmlFor="image">Subir Imagen de Referencia</Label>
        <div className="mt-2">
          <label
            htmlFor="image"
            className="flex items-center justify-center w-full h-32 border-2 border-dashed border-border rounded-lg cursor-pointer hover:bg-accent/50 transition-colors"
          >
            <div className="text-center">
              <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">
                {formData.image ? formData.image.name : "Arrastra tu imagen aquí o haz clic para seleccionar"}
              </p>
              <p className="text-xs text-muted-foreground mt-1">JPG, PNG o PDF (máx. 5MB)</p>
            </div>
          </label>
          <input id="image" type="file" accept="image/*,.pdf" onChange={handleFileChange} className="hidden" />
        </div>
      </div>

      {/* Comments */}
      <div>
        <Label htmlFor="comments">Comentarios Adicionales</Label>
        <Textarea
          id="comments"
          value={formData.comments}
          onChange={(e) => handleInputChange("comments", e.target.value)}
          placeholder="Cualquier detalle adicional que consideres importante..."
          rows={3}
        />
      </div>

      <Button type="submit" className="w-full py-4 text-lg font-semibold" disabled={isSubmitting}>
        {isSubmitting ? "Enviando Solicitud..." : "Enviar Solicitud"}
      </Button>
    </form>
  )
}
