const DuoSubjects = () => {
  const subjects = [
    { name: 'Matemáticas', color: 'bg-blue-500', icon: '🧮' },
    { name: 'Ciencias', color: 'bg-green-500', icon: '🔬' },
    { name: 'Historia', color: 'bg-yellow-500', icon: '🏛️' },
    { name: 'Español', color: 'bg-red-500', icon: '📚' }
  ];

  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Elige tu aventura de aprendizaje
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Contenido alineado al plan de estudios oficial
          </p>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {subjects.map((subject, index) => (
            <div 
              key={index}
              className={`${subject.color} rounded-xl p-6 text-white hover:shadow-lg transition-all transform hover:-translate-y-1`}
            >
              <div className="text-4xl mb-4">{subject.icon}</div>
              <h3 className="text-xl font-bold mb-2">{subject.name}</h3>
              <p className="opacity-90">Comienza ahora</p>
              <div className="mt-4 h-1 bg-white bg-opacity-30 rounded-full">
                <div className="h-full bg-white rounded-full" style={{width: '30%'}}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DuoSubjects;