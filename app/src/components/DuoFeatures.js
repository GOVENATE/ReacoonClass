const DuoFeatures = () => {
  const features = [
    {
      icon: '🏆',
      title: 'Sistema de logros',
      description: 'Desbloquea insignias y premios por tu progreso'
    },
    {
      icon: '⏱️',
      title: 'Lecciones rápidas',
      description: 'Solo 3 minutos al día son suficientes'
    },
    {
      icon: '📊',
      title: 'Seguimiento personal',
      description: 'Observa tu progreso día a día'
    }
  ];

  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Por qué cientos de estudiantes eligen RacoonClass
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            La combinación perfecta entre aprendizaje efectivo y diversión
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-gray-50 rounded-xl p-8 hover:shadow-md transition-shadow"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DuoFeatures;