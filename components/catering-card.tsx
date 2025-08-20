'use client';

import Link from 'next/link';
import Image from 'next/image';

export default function CateringCard({ category }: { category: {
  id: string;
  emoji: string;
  title: string;
  description: string;
  specs: string;
  whatsapp: string;
  images: Array<{ src: string; alt: string }>;
} }) {
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const target = e.target as HTMLImageElement;
    target.src = '/catering_generico.webp';
    target.alt = 'Imagen no disponible';
  };

  return (
    <Link
      href={`#${category.id}`}
      className="group relative overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1 block"
    >
      <div className="aspect-square overflow-hidden">
        <Image
          src={category.images[0]?.src || '/catering_generico.webp'}
          alt={category.images[0]?.alt || category.title}
          width={400}
          height={400}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={handleImageError}
        />
      </div>
      <div className="p-4">
        <div className="flex items-center space-x-2 mb-2">
          <span className="text-2xl">{category.emoji}</span>
          <h3 className="text-lg font-semibold text-gray-900">{category.title}</h3>
        </div>
        <div className="flex flex-wrap gap-1">
          {category.specs.split('|').map((tag, i) => (
            <span key={i} className="inline-flex items-center rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-800">
              {tag.trim()}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
