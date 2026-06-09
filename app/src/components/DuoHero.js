const DuoHero = () => {
  return (
    <section className="bg-gradient-to-b from-green-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* Texto principal */}
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Aprender es más divertido con <span className="text-violet-500">RacoonClass</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              La forma más efectiva de aprender matemáticas, ciencias y más. ¡Gana puntos, desbloquea premios y alcanza nuevos niveles!
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => window.location.href = "https://app.govenate.com"} 
                className="bg-violet-500 hover:bg-violet-600 text-white font-bold py-3 px-6 rounded-full shadow-lg transition-all transform hover:scale-105"
              >
                Comenzar ahora
              </button>

              <button 
                onClick={() => window.location.href = "https://www.youtube.com/watch?v=AZDRe0QuG9g"}
                className="border-2 border-purple-500 text-purple-500 hover:bg-green-50 font-bold py-3 px-6 rounded-full transition-colors"
              >
                Ver cómo funciona
              </button>
            </div>
          </div>

          {/* Imagen de bienvenida */}
          <div className="relative flex justify-center">
            <div className="bg-white p-4 rounded-3xl shadow-2xl w-full max-w-md">
              <img 
                src="https://storage.googleapis.com/mis-imagenes-web/martin/mapache%20app.png" 
                alt="Mapache RacoonClass dando la bienvenida" 
                className="rounded-xl w-full object-contain"
              />
            </div>
            <div className="absolute -bottom-5 -right-5 bg-yellow-400 rounded-full h-14 w-14 flex items-center justify-center shadow-md">
              <span className="text-xl font-bold">🔥</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default DuoHero;