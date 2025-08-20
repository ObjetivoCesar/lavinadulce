import type { Metadata } from "next"
import { ChevronRight, Star } from "lucide-react"
import ImageSlider from "@/components/image-slider"
import Header from "@/components/header"
import Footer from "@/components/footer"
import WhatsAppButton from "@/components/whatsapp-button"
import TortaCard from "@/components/torta-card"

export const metadata: Metadata = {
  title: "Tortas del Diario en Loja - Recién Hechas | La Viña Dulce",
  description:
    "Tortas frescas del día en Loja. Chocolate, tres leches, vainilla y más. Disponibles diariamente en nuestro local de la 18 de Noviembre.",
  keywords: "tortas del día Loja, tortas frescas, chocolate, tres leches, cheesecake, red velvet, La Viña Dulce",
}

export default function TortasDelDiario() {
  const categories = [
    {
      id: "chocolate",
      emoji: "🍫",
      title: "Torta de Chocolate Clásica",
      description: "Chocolate intenso y textura húmeda. Ideal para antojos y celebraciones pequeñas en Loja.",
      specs: "Porciones: 8, 12, 16 | Rellenos: Ganache, trufa, avellana | Disponibilidad: Diaria (consultar stock)",
      whatsapp: "https://wa.me/593995639050?text=Hola%2C%20quiero%20ordenar%20torta%20de%20chocolate%20clásica",
      images: [
        { src: "/portada_torta3.webp", alt: "Torta de Chocolate Clásica" },
        { src: "/pedazo_pastel.webp", alt: "Porción de Torta de Chocolate" },
        { src: "/Torta_frutilla.webp", alt: "Torta con decoración de frutillas" },
      ],
    },
    {
      id: "tres-leches",
      emoji: "🥛",
      title: "Torta de Tres Leches",
      description: "Suave, cremosa y con el toque perfecto de dulce de leche. Un clásico que nunca falla.",
      specs: "Porciones: 8, 12, 16 | Topping: Merengue, canela, frutas | Disponibilidad: Diaria",
      whatsapp: "https://wa.me/593995639050?text=Hola%2C%20quiero%20ordenar%20torta%20de%20tres%20leches",
      images: [
        { src: "/portada_tortas-personalizadas.webp", alt: "Torta de Tres Leches" },
        { src: "/pastel_bodas2.webp", alt: "Torta decorada para ocasiones especiales" },
        { src: "/pedazo_pastel.webp", alt: "Porción de Torta de Tres Leches" },
      ],
    },
    {
      id: "vainilla",
      emoji: "🌼",
      title: "Torta de Vainilla Casera",
      description: "Sabor tradicional y esponjosa textura. Perfecta para acompañar con café o té.",
      specs: "Porciones: 8, 12, 16 | Rellenos: Crema, frutas, dulce de leche | Disponibilidad: Diaria",
      whatsapp: "https://wa.me/593995639050?text=Hola%2C%20quiero%20ordenar%20torta%20de%20vainilla%20casera",
      images: [
        { src: "/portada_torta3.webp", alt: "Torta de Vainilla Casera" },
        { src: "/cupcake2.webp", alt: "Cupcakes de Vainilla" },
        { src: "/pedazo_pastel.webp", alt: "Porción de Torta de Vainilla" },
      ],
    },
    {
      id: "cheesecake",
      emoji: "🍓",
      title: "Cheesecake de Frutas",
      description: "Cremoso cheesecake con frutas frescas de temporada. Ligero y refrescante.",
      specs: "Porciones: 8, 12 | Frutas: Fresa, mora, maracuyá | Disponibilidad: Consultar",
      whatsapp: "https://wa.me/593995639050?text=Hola%2C%20quiero%20ordenar%20cheesecake%20de%20frutas",
      images: [
        { src: "/Torta_frutilla.webp", alt: "Cheesecake de Frutas" },
        { src: "/cupcake.webp", alt: "Postres con frutas" },
        { src: "/frapuchino.webp", alt: "Postres variados" },
      ],
    },
    {
      id: "red-velvet",
      emoji: "❤️",
      title: "Red Velvet",
      description: "Suave textura aterciopelada con su característico color rojo y cream cheese frosting.",
      specs: "Porciones: 8, 12, 16 | Frosting: Cream cheese | Disponibilidad: Fines de semana",
      whatsapp: "https://wa.me/593995639050?text=Hola%2C%20quiero%20ordenar%20red%20velvet",
      images: [
        { src: "/portada_tortas-personalizadas.webp", alt: "Torta Red Velvet" },
        { src: "/corazones.webp", alt: "Decoración de pasteles" },
        { src: "/cupcake3.webp", alt: "Cupcakes decorados" },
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
              <span className="text-foreground font-medium">Tortas del Diario</span>
            </nav>
          </div>
        </div>

        {/* Hero Section */}
        <section className="relative min-h-[calc(100vh-4rem)] flex items-center">
          <div className="absolute inset-0">
            <img 
              src="/portada_tortas-del-diario.webp" 
              alt="" 
              className="h-full w-full object-cover" 
            />
            <div className="absolute inset-0 bg-[#820064]/50"></div>
          </div>
          <div className="relative z-10 container mx-auto px-4 text-center text-white drop-shadow-lg">
            <h1
              className="text-4xl md:text-5xl font-bold mb-6"
              style={{ fontFamily: "var(--font-pacifico)" }}
            >
              Tortas Frescas del Día
            </h1>
            <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
              Disfruta de nuestras deliciosas tortas recién hechas cada día. 
              Pasa por nuestro local en la 18 de Noviembre o pide por WhatsApp para reservar la tuya.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="#categorias" 
                className="bg-white/20 text-white px-8 py-3 rounded-full font-semibold hover:bg-white/30 transition-colors"
              >
                Ver Nuestras Tortas
              </a>
              <a 
                href="https://wa.me/593995639050?text=Hola%2C%20quisiera%20consultar%20disponibilidad%20de%20tortas%20del%20día" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white px-8 py-3 rounded-full font-semibold transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                </svg>
                Pedir por WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* Categorías de Tortas */}
        <section id="categorias" className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-pacifico text-primary mb-4">
                Nuestras Tortas del Día
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Descubre nuestra selección de tortas frescas hechas diariamente con los mejores ingredientes.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
              {categories.map((category) => (
                <TortaCard key={category.id} category={category} />
              ))}
            </div>
          </div>
        </section>

        {/* Detalles de Categorías */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="space-y-24">
              {categories.map((category, index) => (
                <div key={category.id} id={category.id} className="scroll-mt-24">
                  <div className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                    <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                      <div className="relative h-96 rounded-xl overflow-hidden shadow-lg">
                        <ImageSlider images={category.images} />
                      </div>
                    </div>
                    <div className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                      <div className="flex items-center space-x-4 mb-6">
                        <span className="text-5xl">{category.emoji}</span>
                        <h2 className="text-3xl md:text-4xl font-pacifico text-primary">
                          {category.title}
                        </h2>
                      </div>
                      
                      <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                        {category.description}
                      </p>
                      
                      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
                        <h3 className="font-semibold text-lg text-gray-800 mb-4 flex items-center">
                          <Star className="h-5 w-5 mr-2 text-yellow-400" />
                          Especificaciones
                        </h3>
                        <ul className="space-y-2 text-gray-600">
                          {category.specs.split('|').map((spec, i) => (
                            <li key={i} className="flex items-start">
                              <span className="text-primary mr-2">•</span>
                              <span>{spec.trim()}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div className="flex flex-col sm:flex-row gap-4">
                        <a
                          href={category.whatsapp}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white px-6 py-3 rounded-lg font-medium transition-colors"
                        >
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
                          </svg>
                          Pedir por WhatsApp
                        </a>
                        <a 
                          href="#categorias" 
                          className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                        >
                          Ver Otras Tortas
                        </a>
                      </div>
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
