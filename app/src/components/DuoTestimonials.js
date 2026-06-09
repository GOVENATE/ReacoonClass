const DuoTestimonials = () => {
  const testimonials = [
    {
      quote: "¡Nunca pensé que aprender matemáticas podría ser tan divertido!",
      author: "Ana, 12 años"
    },
    {
      quote: "Mis hijos compiten por quién gana más puntos. ¡Gracias RacoonClass!",
      author: "Carlos, padre"
    },
    {
      quote: "Perfecto para repasar antes de los exámenes. Lo recomiendo 100%",
      author: "Prof. Martínez"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Lo que opinan nuestros aventureros
          </h2>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start mb-4">
                <div className="bg-purple-100 text-purple-800 rounded-full h-10 w-10 flex items-center justify-center mr-4 text-xl">
                  💬
                </div>
                <div>
                  <p className="text-gray-600 italic">"{testimonial.quote}"</p>
                  <p className="font-bold text-gray-900 mt-2">— {testimonial.author}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DuoTestimonials;