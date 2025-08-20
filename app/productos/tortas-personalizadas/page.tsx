import type { Metadata } from "next"
import Link from "next/link"
import { ChevronRight, Heart, Sparkles, Gift, Building2, Cake } from "lucide-react"
import ImageSlider from "@/components/image-slider"
import CustomCakeForm from "@/components/custom-cake-form"
import Header from "@/components/header"
import Footer from "@/components/footer"
import WhatsAppButton from "@/components/whatsapp-button"

export const metadata: Metadata = {
  title: "Tortas Personalizadas en Loja | La Viña Dulce",
  description:
    "Crea la torta de tus sueños para bodas, cumpleaños y eventos en Loja. Sube tu diseño, elige el sabor y nosotros lo hacemos realidad. ¡Cotiza por WhatsApp!",
  keywords: "tortas personalizadas Loja, tortas matrimonio, tortas 15 años, tortas infantiles, tortas corporativas",
  openGraph: {
    title: "Tortas Personalizadas en Loja | La Viña Dulce",
    description: "Crea la torta de tus sueños para bodas, cumpleaños y eventos en Loja.",
    type: "website",
  },
}

const cakeCategories = [
  {
    id: "tortas-matrimonios",
    icon: Heart,
    title: "🥂 TORTAS PARA MATRIMONIOS",
    images: [
      {
        src: "/pastel_bodas2.webp",
        alt: "Torta de matrimonio elegante con flores - La Viña Dulce Loja",
      },
      {
        src: "/portada_torta3.webp",
        alt: "Torta de matrimonio de varios pisos con flores - La Viña Dulce Loja",
      },
      { 
        src: "/portada_inicio.webp", 
        alt: "Torta de matrimonio minimalista - La Viña Dulce Loja" 
      },
    ],
    description:
      "Celebra tu boda en Loja con una torta a tu estilo. Combinamos diseño y sabor para que tu mesa luzca perfecta. Estamos en la 18 de Noviembre, a 2 cuadras de San Sebastián, fácil de ubicar para retiro o coordinación de entrega.",
    specs: {
      sizes: "30-120 porciones (1-4 pisos)",
      flavors: "Vainilla, frutos rojos, red velvet, chocolate intenso",
      time: "7-10 días",
      delivery: "Retiro en local o envío en Loja (coordinar tarifa)",
    },
    whatsappUrl: "https://wa.me/593995639050?text=Hola%2C%20quiero%20cotizar%20una%20torta%20para%20matrimonio",
  },
  {
    id: "tortas-quince-anos",
    icon: Sparkles,
    title: "💖 TORTAS PARA 15 AÑOS",
    images: [
      { 
        src: "/portada12.webp", 
        alt: "Torta de 15 años con perlas y degradados en Loja" 
      },
      { 
        src: "/corazones.webp", 
        alt: "Torta de 15 años colorida con brillos en Loja" 
      },
      { 
        src: "/Torta_frutilla.webp", 
        alt: "Torta de 15 años con decoración elegante en Loja" 
      },
    ],
    description:
      "Diseños finos y modernos para 15 años. Realzamos tu temática (colores, brillo, iniciales) con terminados profesionales e ingredientes premium.",
    specs: {
      sizes: "20-80 porciones",
      flavors: "Red velvet, frutos del bosque, maracuyá",
      time: "4-6 días",
      delivery: "Retiro o envío en Loja",
    },
    whatsappUrl: "https://wa.me/593995639050?text=Hola%2C%20quiero%20cotizar%20una%20torta%20para%2015%20años",
  },
  {
    id: "tortas-infantiles",
    icon: Gift,
    title: "🎈 TORTAS INFANTILES",
    images: [
      { 
        src: "/cupcake2.webp", 
        alt: "Cupcakes decorados para fiestas infantiles en Loja" 
      },
      { 
        src: "/donas.webp", 
        alt: "Donas decoradas para fiestas infantiles en Loja" 
      },
      { 
        src: "/rollito.webp", 
        alt: "Rollitos de canela decorados para niños en Loja" 
      },
    ],
    description:
      "La torta favorita de los peques: personajes, colores y foto comestible. Hacemos realidad su idea con decoraciones seguras y comestibles.",
    specs: {
      sizes: "12-60 porciones",
      flavors: "Vainilla, chocolate, oreo",
      time: "3-5 días",
      delivery: "Retiro o envío en Loja",
    },
    whatsappUrl: "https://wa.me/593995639050?text=Hola%2C%20quiero%20cotizar%20una%20torta%20infantil",
  },
  {
    id: "tortas-corporativas",
    icon: Building2,
    title: "🏢 TORTAS CORPORATIVAS",
    images: [
      { 
        src: "/panaderia.webp", 
        alt: "Selección de panes para eventos corporativos en Loja" 
      },
      { 
        src: "/pan1.webp", 
        alt: "Pan artesanal para eventos corporativos en Loja" 
      },
      {
        src: "/pan_artesanal.webp",
        alt: "Variedad de panes para celebraciones empresariales en Loja",
      },
    ],
    description:
      "Tortas para aniversarios, lanzamientos y agradecimientos. Integramos tu logo con impresión comestible y paleta corporativa.",
    specs: {
      sizes: "15-120 porciones",
      flavors: "Vainilla-frutos rojos, chocolate 70%",
      time: "4-7 días",
      delivery: "Retiro o envío (centro de Loja y zonas aledañas)",
    },
    whatsappUrl: "https://wa.me/593995639050?text=Hola%2C%20necesito%20cotización%20para%20torta%20corporativa",
  },
  {
    id: "tortas-clasicas",
    icon: Cake,
    title: "🎂 TORTAS CLÁSICAS PERSONALIZADAS",
    images: [
      { 
        src: "/oreo.webp", 
        alt: "Torta clásica de oreo personalizada en Loja" 
      },
      { 
        src: "/cupcake.webp", 
        alt: "Cupcakes clásicos con decoración personalizada en Loja" 
      },
      { 
        src: "/frapuchino.webp", 
        alt: "Torta clásica de frapuchino personalizada en Loja" 
      },
    ],
    description: "Tu torta clásica con un toque personal: mensaje, colores y acabados que combinan con tu celebración.",
    specs: {
      sizes: "10-60 porciones",
      flavors: "Tres leches, vainilla, chocolate",
      time: "2-4 días",
      delivery: "Retiro o envío en Loja",
    },
    whatsappUrl: "https://wa.me/593995639050?text=Hola%2C%20quiero%20una%20torta%20clásica%20personalizada",
  },
]

export default function TortasPersonalizadasPage() {
  return (
    <>
      <Header />
      <main className="pt-16">
        <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
          {/* Breadcrumbs */}
          <div className="container mx-auto px-4 py-4">
            <nav className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Link href="/" className="hover:text-primary transition-colors">
                Inicio
              </Link>
              <ChevronRight className="h-4 w-4" />
              <Link href="/productos" className="hover:text-primary transition-colors">
                Productos
              </Link>
              <ChevronRight className="h-4 w-4" />
              <span className="text-foreground font-medium">Tortas Personalizadas</span>
            </nav>
          </div>

          {/* Hero Section */}
          <section className="relative min-h-[calc(100vh-4rem)] flex items-center">
            <div className="absolute inset-0">
              <img src="/portada_tortas-personalizadas.webp" alt="" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-[#820064]/50"></div>
            </div>
            <div className="relative z-10 w-full">
              <div className="container mx-auto px-4 py-12 text-center text-white drop-shadow-lg">
                <div className="max-w-4xl mx-auto">
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-pacifico mb-6 leading-tight">
                    Tortas Personalizadas en Loja: Tu Idea, Hecha Sabor
                  </h1>
                  <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
                    Diseñamos la torta que imaginas con ingredientes de calidad y entrega puntual. 8 años de confianza en Loja: cero sorpresas, solo recuerdos dulces.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a href="#categorias" className="bg-white/20 text-white px-8 py-3 rounded-full font-semibold hover:bg-white/30 transition-colors">
                      Ver Categorías
                    </a>
                    <a href="https://wa.me/593995639050?text=Hola%2C%20quiero%20cotizar%20una%20torta%20personalizada%20para%20mi%20evento" className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white px-8 py-3 rounded-full font-semibold transition-colors">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/></svg>
                      Pedir mi Torta por WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Internal Navigation */}
          <section className="container mx-auto px-4 py-12 bg-gradient-to-b from-white to-gray-50">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-pacifico text-primary mb-6">Explora Nuestras Categorías de Tortas</h2>
              <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                Descubre nuestra amplia variedad de tortas personalizadas para cada ocasión especial. Haz clic en cualquier categoría para ver más detalles.
              </p>
              <a 
                href="#categorias" 
                className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full shadow-sm text-white bg-primary hover:bg-primary/90 transition-colors"
              >
                Ver Todas las Categorías
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </a>
            </div>
          </section>

          {/* Cake Categories Grid - Compact */}
          <section id="categorias" className="py-12 bg-white">
            <div className="container mx-auto px-4">
              <h2 className="text-3xl font-pacifico text-center text-primary mb-8">
                Nuestras Categorías de Tortas
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-12">
                {cakeCategories.map((category) => (
                  <a
                    key={category.id}
                    href={`#${category.id}`}
                    className="group block bg-card rounded-lg overflow-hidden border border-border hover:border-primary/50 transition-colors duration-200"
                  >
                    <div className="relative h-40 overflow-hidden">
                      <img
                        src={category.images[0].src}
                        alt={category.images[0].alt}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                        <h3 className="text-white font-semibold text-lg">
                          {category.title.replace(/[^\w\s]/g, '')}
                        </h3>
                      </div>
                    </div>
                    <div className="p-4">
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-2 h-10">
                        {category.description}
                      </p>
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-foreground font-medium">Ver detalles →</span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </section>
          {cakeCategories.map((category, index) => (
            <section key={category.id} id={category.id} className="container mx-auto px-4 py-16 scroll-mt-20">
              <div className="max-w-6xl mx-auto">
                <div className="text-center mb-12">
                  <a 
                    href="#categorias" 
                    className="inline-flex items-center text-sm text-gray-600 hover:text-primary mb-4 transition-colors"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Volver a categorías
                  </a>
                  <h2 className="text-3xl md:text-4xl font-pacifico text-primary mb-4">{category.title}</h2>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  {/* Image Slider */}
                  <div className={index % 2 === 0 ? "order-1" : "order-2"}>
                    <ImageSlider images={category.images} />
                  </div>

                  {/* Content */}
                  <div className={index % 2 === 0 ? "order-2" : "order-1"}>
                    <p className="text-lg text-muted-foreground mb-6 leading-relaxed">{category.description}</p>

                    <div className="bg-card p-6 rounded-lg border border-border mb-6">
                      <h3 className="font-semibold text-lg mb-4 text-primary">Especificaciones:</h3>
                      <ul className="space-y-2 text-muted-foreground">
                        <li>
                          <strong>Tamaños:</strong> {category.specs.sizes}
                        </li>
                        <li>
                          <strong>Sabores recomendados:</strong> {category.specs.flavors}
                        </li>
                        <li>
                          <strong>Tiempo mínimo:</strong> {category.specs.time}
                        </li>
                        <li>
                          <strong>Entrega:</strong> {category.specs.delivery}
                        </li>
                      </ul>
                    </div>

                    <a
                      href={category.whatsappUrl}
                      className="inline-block bg-primary text-primary-foreground px-8 py-4 rounded-full font-semibold hover:bg-primary/90 transition-all duration-300 transform hover:scale-105 shadow-lg"
                    >
                      Pedir por WhatsApp
                    </a>
                  </div>
                </div>
              </div>
              <div className="mt-12 text-center">
                <a 
                  href="#categorias" 
                  className="inline-flex items-center justify-center px-6 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-primary hover:bg-primary/90 transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                  </svg>
                  Volver a categorías
                </a>
              </div>
            </section>
          ))}

          {/* Custom Cake Form */}
          <section className="container mx-auto px-4 py-16 bg-accent/10">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-pacifico text-primary mb-4">
                  ¿Tienes un Diseño en Mente? Lo Hacemos Realidad
                </h2>
                <p className="text-lg text-muted-foreground">
                  Completa los datos y adjunta tu imagen (logo, foto del homenajeado o referencia). Imprimimos en papel
                  comestible y adaptamos la decoración.
                </p>
              </div>

              <CustomCakeForm />
            </div>
          </section>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
