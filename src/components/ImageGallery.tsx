import React from 'react';

const ImageGallery: React.FC = () => {
  const healthcareImages = [
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1576091160399-112ba8b25f1f?w=400&h=300&fit=crop",
      alt: "Modern Hospital Building",
      title: "State-of-the-art Facilities"
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&h=300&fit=crop",
      alt: "Medical Consultation",
      title: "Expert Consultations"
    },
    {
      id: 3,
      src: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=300&fit=crop",
      alt: "Healthcare Team",
      title: "Professional Healthcare Team"
    },
    {
      id: 4,
      src: "https://images.unsplash.com/photo-1576091160399-112ba8b25f1f?w=400&h=300&fit=crop",
      alt: "Medical Equipment",
      title: "Advanced Medical Equipment"
    }
  ];

  return (
    <div className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Our Healthcare Facilities
          </h2>
          <p className="text-lg text-gray-600">
            Experience world-class healthcare with modern facilities and expert doctors
          </p>
        </div>
        
        {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {healthcareImages.map((image) => (
            <div key={image.id} className="group relative overflow-hidden rounded-lg shadow-lg">
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = 'https://images.unsplash.com/photo-1576091160399-112ba8b25f1f?w=400&h=300&fit=crop';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-white font-semibold text-sm">
                    {image.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div> */}
      </div>
    </div>
  );
};

export default ImageGallery; 