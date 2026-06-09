const DuoCTA = () => {
  return (
    <section className="bg-violet-500 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
          ¿Listo para comenzar tu aventura?
        </h2>
        <p className="text-xl text-violet-100 mb-8 max-w-3xl mx-auto">
          Únete a Cientos de estudiantes que ya están aprendiendo mientras se divierten
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button onClick={() => window.location.href = "https://app.govenate.com"} 
            className="bg-white text-purple-500 hover:bg-gray-100 font-bold py-3 px-8 rounded-full text-lg shadow-lg transition-all transform hover:scale-105">
            Registrarse gratis
          </button>
          <button
            onClick={() => window.location.href = "https://www.youtube.com/watch?v=AZDRe0QuG9g"}
            className="border-2 border-white text-white hover:bg-violet-600 font-bold py-3 px-8 rounded-full text-lg transition-colors"
          >
            Ver video demo
          </button>
        </div>
      </div>
    </section>
  );
};

export default DuoCTA;