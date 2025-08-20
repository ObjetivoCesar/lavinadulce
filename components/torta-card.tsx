'use client';

import Link from 'next/link';
import Image from 'next/image';

export default function TortaCard({ category }: { category: {
  id: string;
  emoji: string;
  title: string;
  description: string;
  specs: string;
  whatsapp: string;
  images: Array<{ src: string; alt: string }>;
} }) {
  // Mapear cada categoría a una imagen específica
  const imageMap: {[key: string]: string} = {
    'chocolate': '/Torta_frutilla.webp',
    'tres-leches': '/cupcake2.webp',
    'vainilla': '/cupcake.webp',
    'cheesecake': '/donas.webp',
    'red-velvet': '/enrollado.webp'
  };
  
  // Usar imagen específica o una por defecto
  const imageSrc = imageMap[category.id] || '/portada_tortas-del-diario.webp';

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const target = e.target as HTMLImageElement;
    target.src = '/torta_generica.webp';
    target.alt = 'Imagen no disponible';
  };

  return (
    <div className="group relative overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1 h-full flex flex-col">
      <div className="relative h-48 overflow-hidden">
        <Image
          src={imageSrc}
          alt={category.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          onError={handleImageError}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
          <div className="flex items-center space-x-2">
            <span className="text-2xl text-white">{category.emoji}</span>
            <h3 className="font-semibold text-lg text-white drop-shadow-md">{category.title}</h3>
          </div>
        </div>
      </div>
      <div className="p-5 flex flex-col flex-grow">
        <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-grow">{category.description}</p>
        <div className="space-y-3">
          <a
            href={`#${category.id}`}
            className="block w-full text-center px-4 py-2 border border-primary text-primary text-sm font-medium rounded-lg hover:bg-primary/5 transition-colors"
          >
            Ver detalles
          </a>
          <a
            href={category.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary/90 transition-colors"
          >
            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
            </svg>
            Pedir por WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
