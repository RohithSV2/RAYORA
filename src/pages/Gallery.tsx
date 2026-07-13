import { useState } from 'react';
import { Images, X } from 'lucide-react';

const galleryImages = [
  { url: 'https://images.pexels.com/photos/32096882/pexels-photo-32096882.jpeg?auto=compress&cs=tinysrgb&w=1200', title: 'Royal Bridal Set', category: 'Bridal' },
  { url: 'https://images.pexels.com/photos/19869441/pexels-photo-19869441.jpeg?auto=compress&cs=tinysrgb&w=1200', title: 'Antique Necklace', category: 'Necklaces' },
  { url: 'https://images.pexels.com/photos/29415954/pexels-photo-29415954.jpeg?auto=compress&cs=tinysrgb&w=1200', title: 'Ruby Jhumkas', category: 'Earrings' },
  { url: 'https://images.pexels.com/photos/998521/pexels-photo-998521.jpeg?auto=compress&cs=tinysrgb&w=1200', title: 'Diamond Ring', category: 'Rings' },
  { url: 'https://images.pexels.com/photos/12194309/pexels-photo-12194309.jpeg?auto=compress&cs=tinysrgb&w=1200', title: 'Diamond Bracelet', category: 'Bangles' },
  { url: 'https://images.pexels.com/photos/34022894/pexels-photo-34022894.jpeg?auto=compress&cs=tinysrgb&w=1200', title: 'Gemstone Earrings', category: 'Earrings' },
  { url: 'https://images.pexels.com/photos/12217206/pexels-photo-12217206.jpeg?auto=compress&cs=tinysrgb&w=1200', title: 'Pendant Necklace', category: 'Necklaces' },
  { url: 'https://images.pexels.com/photos/32077584/pexels-photo-32077584.jpeg?auto=compress&cs=tinysrgb&w=1200', title: 'Heritage Bridal', category: 'Bridal' },
  { url: 'https://images.pexels.com/photos/13595793/pexels-photo-13595793.jpeg?auto=compress&cs=tinysrgb&w=1200', title: 'Emerald Earrings', category: 'Earrings' },
  { url: 'https://images.pexels.com/photos/12194323/pexels-photo-12194323.jpeg?auto=compress&cs=tinysrgb&w=1200', title: 'Gold Bangle', category: 'Bangles' },
  { url: 'https://images.pexels.com/photos/29193424/pexels-photo-29193424.jpeg?auto=compress&cs=tinysrgb&w=1200', title: 'Royal Diamond Ring', category: 'Rings' },
  { url: 'https://images.pexels.com/photos/13595453/pexels-photo-13595453.jpeg?auto=compress&cs=tinysrgb&w=1200', title: 'Pearl Drops', category: 'Earrings' },
];

export default function Gallery() {
  const [lightbox, setLightbox] = useState<string | null>(null);

  return (
    <div className="pt-24 pb-20 bg-[#0E0C09] min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12 mt-8">
          <Images className="w-10 h-10 text-gold mx-auto mb-4" />
          <p className="text-gold tracking-[0.3em] text-sm mb-3">OUR CRAFT</p>
          <h1 className="font-serif text-4xl md:text-5xl text-[#F5E6C8] font-light">Gallery</h1>
          <div className="w-16 h-px bg-gold mx-auto mt-6" />
          <p className="text-[#D4C9A8]/60 mt-6 max-w-2xl mx-auto">
            A glimpse into our world of handcrafted jewellery. Each piece is a testament to
            the skill and dedication of our master artisans.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {galleryImages.map((img, i) => (
            <div key={i} className="group cursor-pointer relative overflow-hidden aspect-square" onClick={() => setLightbox(img.url)}>
              <img src={img.url} alt={img.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center">
                <p className="text-gold text-xs tracking-widest uppercase">{img.category}</p>
                <p className="text-[#F5E6C8] text-sm mt-1">{img.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {lightbox && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={() => setLightbox(null)}>
          <button className="absolute top-6 right-6 text-[#D4C9A8]/60 hover:text-[#F5E6C8]">
            <X className="w-8 h-8" />
          </button>
          <img src={lightbox} alt="Gallery" className="max-w-full max-h-full object-contain" />
        </div>
      )}
    </div>
  );
}
