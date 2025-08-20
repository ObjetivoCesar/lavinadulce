import type { Metadata } from "next"
import { ChevronRight, Star, Coffee, Croissant } from "lucide-react"
import ImageSlider from "@/components/image-slider"
import Header from "@/components/header"
import Footer from "@/components/footer"
import WhatsAppButton from "@/components/whatsapp-button"
import ReposteriaCard from "@/components/reposteria-card"
import CafeteriaCard from "@/components/cafeteria-card"

export const metadata: Metadata = {
  title: "Repostería Artesanal, Pan y Cafetería en Loja | La Viña Dulce",
  description:
    "Repostería tradicional lojana, pan artesanal y café de especialidad. Disfruta en nuestro local de la 18 de Noviembre o lleva a casa.",
  keywords: "repostería Loja, pan lojano, cafetería, café especialidad, empanadas, galletas, bollos, La Viña Dulce",
}

// Función auxiliar para obtener la imagen según la categoría
function getImageForCategory(id: string) {
  const images: {[key: string]: string} = {
    'pan-lojano': '/pan1.webp',
    'bollos-roscas': '/panaderia.webp',
    'empanadas-dulces': '/rollito.webp',
    'galletas-gigantes': '/oreo.webp',
    'temporada': '/cupcake2.webp'
  };
  return images[id] || '/placeholder.jpg';
}

export default function ReposteriaCafeteria() {
  const reposteriaPan = [
    {
      id: "pan-lojano",
      emoji: "🥖",
      title: "Pan Lojano Tradicional",
      description: "Receta ancestral con ingredientes locales. Crujiente por fuera, suave por dentro.",
      specs: "Variedades: Integral, blanco, centeno | Horneado: Diario 6:00 AM | Disponibilidad: Todo el día",
      whatsapp: "https://wa.me/593995639050?text=Hola%2C%20quiero%20pedir%20pan%20lojano%20tradicional",
      images: [
        { src: "/pan1.webp", alt: "Pan Lojano Tradicional" },
        { src: "/pan artesanal.webp", alt: "Pan recién horneado" },
        { src: "/panaderia.webp", alt: "Variedades de pan" },
      ],
    },
    {
      id: "bollos-roscas",
      emoji: "🥯",
      title: "Bollos y Roscas Típicas",
      description: "Dulces tradicionales de la región sur del Ecuador. Perfectos para el desayuno.",
      specs: "Tipos: Bollos de yuca, roscas de maíz, pan de dulce | Horario: Mañanas | Ingredientes: Locales",
      whatsapp: "https://wa.me/593995639050?text=Hola%2C%20quiero%20pedir%20bollos%20y%20roscas%20típicas",
      images: [
        { src: "/roscas.webp", alt: "Roscas y bollos tradicionales" },
        { src: "/panaderia.webp", alt: "Panadería recién horneada" },
        { src: "/rollito.webp", alt: "Rollitos de canela" },
      ],
    },
    {
      id: "empanadas-dulces",
      emoji: "🥐",
      title: "Empanadas y Dulces Artesanales",
      description: "Empanadas de viento, quesadillas y dulces típicos hechos con técnicas ancestrales.",
      specs: "Rellenos: Queso, dulce de leche, frutas | Masa: Artesanal | Horneado: Fresco diario",
      whatsapp: "https://wa.me/593995639050?text=Hola%2C%20quiero%20pedir%20empanadas%20y%20dulces%20artesanales",
      images: [
        { src: "/enrollado.webp", alt: "Empanadas dulces" },
        { src: "/rollito.webp", alt: "Rollitos rellenos" },
        { src: "/cupcake.webp", alt: "Dulces artesanales" },
      ],
    },
    {
      id: "galletas-gigantes",
      emoji: "🍪",
      title: "Galletas Gigantes",
      description: "Galletas de tamaño generoso con chispas de chocolate, avena y frutas secas.",
      specs: "Sabores: Chocolate, avena-pasas, coco | Tamaño: 15cm diámetro | Textura: Crujiente-suave",
      whatsapp: "https://wa.me/593995639050?text=Hola%2C%20quiero%20pedir%20galletas%20gigantes",
      images: [
        { src: "/oreo.webp", alt: "Galletas decoradas" },
        { src: "/cupcake2.webp", alt: "Postres individuales" },
        { src: "/donas.webp", alt: "Variedad de donas" },
      ],
    },
    {
      id: "temporada",
      emoji: "🌿",
      title: "Repostería de Temporada",
      description: "Dulces especiales según la época del año con frutas y sabores estacionales.",
      specs: "Temporadas: Navidad, Carnaval, Finados | Ingredientes: Frutas de estación | Disponibilidad: Limitada",
      whatsapp: "https://wa.me/593995639050?text=Hola%2C%20quiero%20consultar%20repostería%20de%20temporada",
      images: [
        { src: "/cupcake3.webp", alt: "Postres de temporada" },
        { src: "/Torta_frutilla.webp", alt: "Torta de frutas de estación" },
        { src: "/portada_torta3.webp", alt: "Postres especiales" },
      ],
    },
  ]

  const cafeteria = [
    {
      id: "cafe-especialidad",
      emoji: "☕",
      title: "Café de Especialidad",
      description: "Café de altura cultivado en Loja, tostado artesanalmente para resaltar sus notas frutales y achocolatadas.",
      specs: "Métodos: Pour Over, Prensa Francesa, Espresso | Origen: Fincas de Loja | Tueste: Medio",
      whatsapp: "https://wa.me/593995639050?text=Hola%2C%20quiero%20pedir%20café%20de%20especialidad",
      images: [
        { src: "/cafe1.webp", alt: "Café de especialidad" },
        { src: "/cafe2.webp", alt: "Métodos de preparación" },
        { src: "/cafe3.webp", alt: "Granos de café" },
      ]
    },
    {
      id: "cafe-lojano",
      emoji: "🌄",
      title: "Café Lojano de Especialidad",
      description: "Granos selectos de las montañas de Loja, tostado artesanal y preparación perfecta.",
      specs: "Origen: Loja, Ecuador | Tostado: Medio, oscuro | Preparación: Espresso, filtrado, prensa",
      whatsapp: "https://wa.me/593995639050?text=Hola%2C%20quiero%20probar%20el%20café%20lojano%20de%20especialidad",
      images: [
        { src: "/cafe4.webp", alt: "Café lojano de altura" },
        { src: "/cafe5.webp", alt: "Proceso de tostado" },
        { src: "/cafe6.webp", alt: "Preparación de café" },
      ]
    },
    {
      id: "calientes",
      emoji: "🫖",
      title: "Capuchinos y Bebidas Calientes",
      description: "Capuchinos cremosos, lattes artísticos y bebidas calientes reconfortantes.",
      specs: "Opciones: Capuchino, latte, mocha, chocolate caliente | Leche: Entera, deslactosada, vegetal",
      whatsapp: "https://wa.me/593995639050?text=Hola%2C%20quiero%20pedir%20capuchino%20y%20bebidas%20calientes",
      images: [
        { src: "/bebida1.webp", alt: "Capuchino artístico" },
        { src: "/bebida2.webp", alt: "Variedad de bebidas calientes" },
        { src: "/bebida3.webp", alt: "Chocolate caliente" },
      ]
    },
    {
      id: "frios",
      emoji: "🥤",
      title: "Bebidas Frías y Refrescantes",
      description: "Deliciosas opciones frías para los días calurosos de Loja.",
      specs: "Opciones: Café helado, frappé, limonada, jugos naturales | Endulzantes: Azúcar, stevia, miel",
      whatsapp: "https://wa.me/593995639050?text=Hola%2C%20quiero%20pedir%20bebidas%20frías",
      images: [
        { src: "/frio1.webp", alt: "Café helado" },
        { src: "/frio2.webp", alt: "Frappé de frutas" },
        { src: "/frio3.webp", alt: "Jugos naturales" },
      ]
    },
    {
      id: "desayunos",
      emoji: "🥐",
      title: "Desayunos Completos",
      description: "Comienza tu día con energía con nuestros desayunos completos.",
      specs: "Incluye: Café, jugo, fruta, pan y plato principal | Opciones: Americano, lojano, vegetariano",
      whatsapp: "https://wa.me/593995639050?text=Hola%2C%20quiero%20pedir%20un%20desayuno",
      images: [
        { src: "/desayuno1.webp", alt: "Desayuno americano" },
        { src: "/desayuno2.webp", alt: "Desayuno lojano" },
        { src: "/desayuno3.webp", alt: "Desayuno vegetariano" },
      ]
    },
    {
      id: "snacks",
      emoji: "🥪",
      title: "Snacks y Opciones Ligeras",
      description: "Sándwiches artesanales, ensaladas frescas y opciones saludables.",
      specs: "Opciones: Sándwiches, wraps, ensaladas | Ingredientes: Frescos, locales | Horario: Todo el día",
      whatsapp: "https://wa.me/593995639050?text=Hola%2C%20quiero%20pedir%20snacks%20y%20opciones%20ligeras",
      images: [
        { src: "/snack1.webp", alt: "Sándwich artesanal" },
        { src: "/snack2.webp", alt: "Ensalada fresca" },
        { src: "/snack3.webp", alt: "Wrap saludable" },
      ],
    },
  ]

  return (
    <>
      <Header />
      <main className="pt-16">
        {/* Breadcrumbs */}
        <div className="bg-muted/30 py-4">
          <div className="container mx-auto px-4">
            <nav className="flex items-center space-x-2 text-sm text-muted-foreground">
              <a href="/" className="hover:text-secondary transition-colors">
                Inicio
              </a>
              <ChevronRight className="h-4 w-4" />
              <span className="hover:text-secondary transition-colors">Productos</span>
              <ChevronRight className="h-4 w-4" />
              <span className="text-foreground font-medium">Repostería, Pan y Cafetería</span>
            </nav>
          </div>
        </div>

        {/* Hero Section */}
        <section className="relative min-h-[calc(100vh-4rem)] flex items-center">
          <div className="absolute inset-0">
            <img src="/portada_reposteria-cafeteria-loja.webp" alt="" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-[#820064]/50"></div>
          </div>
          <div className="relative z-10 container mx-auto px-4 text-center text-white drop-shadow-lg">
            <h1
              className="text-4xl md:text-5xl font-bold mb-6"
              style={{ fontFamily: "var(--font-pacifico)" }}
            >
              Repostería Artesanal, Pan Lojano y Café de Origen
            </h1>
            <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
              Sabores de siempre con insumos de calidad. Disfruta la tradición lojana en nuestro local o llévala a casa.
              Te esperamos en la calle 18 de Noviembre.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#pan-lojano" className="bg-white/20 text-white px-8 py-3 rounded-full font-semibold hover:bg-white/30 transition-colors">
                Ver Menú de Repostería y Café
              </a>
              <a href="https://wa.me/593995639050?text=Hola%2C%20quiero%20pedir%20pan%20lojano%20tradicional" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white px-8 py-3 rounded-full font-semibold transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/></svg>
                Pedir Pan Lojano por WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* Repostería y Pan Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <div className="flex items-center justify-center space-x-3 mb-4">
                <Croissant className="h-8 w-8 text-secondary" />
                <h2 className="text-3xl font-bold text-foreground" style={{ fontFamily: "var(--font-pacifico)" }}>
                  Lo Más Pedido de Nuestra Tradición Lojana
                </h2>
              </div>
            </div>

            {/* Internal Navigation - Repostería */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-16">
              {reposteriaPan.map((item) => (
                <ReposteriaCard key={item.id} item={item} />
              ))}
            </div>

            <div className="space-y-20">
              {reposteriaPan.map((item, index) => (
                <div key={item.id} id={item.id} className="scroll-mt-24">
                  <div
                    className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "lg:grid-flow-col-dense" : ""}`}
                  >
                    <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
                      <ImageSlider images={item.images} alt={`${item.title} en La Viña Dulce Loja`} />
                    </div>
                    <div className={index % 2 === 1 ? "lg:col-start-1" : ""}>
                      <div className="flex items-center space-x-3 mb-4">
                        <span className="text-4xl">{item.emoji}</span>
                        <h3
                          className="text-3xl font-bold text-foreground"
                          style={{ fontFamily: "var(--font-pacifico)" }}
                        >
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-lg text-muted-foreground mb-6 leading-relaxed">{item.description}</p>
                      <div className="bg-muted/50 p-4 rounded-lg mb-6">
                        <h4 className="font-semibold text-foreground mb-2 flex items-center">
                          <Star className="h-5 w-5 mr-2 text-accent" />
                          Especificaciones
                        </h4>
                        <p className="text-muted-foreground">{item.specs}</p>
                      </div>
                      <a
                        href={item.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center bg-[#25D366] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#128C7E] transition-colors"
                      >
                        <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
                        </svg>
                        Pedir por WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Cafetería Section */}
        <section className="py-16 bg-muted/20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <div className="flex items-center justify-center space-x-3 mb-4">
                <Coffee className="h-8 w-8 text-secondary" />
                <h2 className="text-3xl font-bold text-foreground" style={{ fontFamily: "var(--font-pacifico)" }}>
                  Un Espacio para Disfrutar en el Centro de Loja
                </h2>
              </div>
            </div>

            {/* Internal Navigation - Cafetería */}
            <nav className="flex flex-wrap justify-center gap-4 mb-16">
              {cafeteria.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="flex items-center space-x-2 px-4 py-2 rounded-full bg-white hover:bg-secondary hover:text-white transition-colors"
                >
                  <span>{item.emoji}</span>
                  <span className="font-medium">{item.title}</span>
                </a>
              ))}
            </nav>

            <div className="space-y-20">
              {cafeteria.map((item, index) => (
                <div key={item.id} id={item.id} className="scroll-mt-24">
                  <div
                    className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "lg:grid-flow-col-dense" : ""}`}
                  >
                    <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
                      <ImageSlider images={item.images} alt={`${item.title} en La Viña Dulce Loja`} />
                    </div>
                    <div className={index % 2 === 1 ? "lg:col-start-1" : ""}>
                      <div className="flex items-center space-x-3 mb-4">
                        <span className="text-4xl">{item.emoji}</span>
                        <h3
                          className="text-3xl font-bold text-foreground"
                          style={{ fontFamily: "var(--font-pacifico)" }}
                        >
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-lg text-muted-foreground mb-6 leading-relaxed">{item.description}</p>
                      <div className="bg-white/70 p-4 rounded-lg mb-6">
                        <h4 className="font-semibold text-foreground mb-2 flex items-center">
                          <Star className="h-5 w-5 mr-2 text-accent" />
                          Especificaciones
                        </h4>
                        <p className="text-muted-foreground">{item.specs}</p>
                      </div>
                      <a
                        href={item.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center bg-[#25D366] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#128C7E] transition-colors"
                      >
                        <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
                        </svg>
                        Pedir por WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
