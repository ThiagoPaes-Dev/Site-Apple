export function Highlights() {
    
    const specs = [
        {value: "48MP", label:"Principal", label2:"Sensor quand-pixel com foco automático", color: "text-blue-600"},
        {value: "12MP", label:"Ultra Wide", label2:"Campo de visão de 120° com modo noturno", color: "text-orange-500"},
        {value: "12MP", label:"Telefone 5x", label2:"Zoom óptico de 5x com estabilização", color: "text-blue-600"},
    ];    

  return (
    <section className="bg-black py-20 px-6" id="design">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4">Design revolucionário</h2>
          <p className="text-xl text-gray-400">
            Cada detalhe foi pensado para criar a melhor experiência
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 mb-16">
          <div className="bg-gray-900 rounded-3xl p-8">
            <img
              className="w-full rounded-2xl mb-4"
              src="../../public/img/titanium-design.jpg"
              alt="iphone-titanium"
            />
            <h3 className="font-bold mb-2 text-3xl">Titânio Premium</h3>
            <p className="text-gray-300">
              Estrutura em titânio de grau aeroespacial. O smartphone mais forte
              e leve
            </p>
          </div>

          <div className="bg-gray-900 rounded-3xl p-8">
            <img
              className="w-full rounded-2xl mb-4"
              src="../../public/img/ios-features.jpg"
              alt="iphone-iOS19"
            />
            <h3 className="font-bold mb-2 text-3xl">iOS 19</h3>
            <p className="text-gray-300">
              O sistema operacional mais avançado do mundo com IA integrada
            </p>
          </div>
        </div>
        <div className="bg-gray-900 rounded-3xl p-12 mb-16" id="performace">
          <h3 className="text-4xl font-bold mb-4 text-gradient">A18 Pro</h3>
          <p className="text-gray-300 mb-6">O chip mais poderoso em um smartphone</p>
          <img className="w-full rounded-2xl mb-4"
            src="../../public/img/chip-a18-pro.jpg"
            alt="iphone18"
          />
          <ul className="space-y-3 text-gray-300">
            <li>GPU 20% mais rápido</li>
            <li>GPU 25% mais eficiente</li>
            <li>Neural Engine com 16 núcleos</li>
            <li>Ray tracing acelerado por hardware</li>
          </ul>
        </div>

        <h2 className="text-center text-4xl font-bold mb-8">Sistema de câmera Pro Avançado</h2>
        <div className="text-center grid grid-cols-3 md:grid-cols-3 justify gap-15 mx-auto max-w-9xl">
                {specs.map((itens, index) => (
                    <div key={index} className="cursor-pointer bg-gray-900 rounded-2xl p-6 hover:bg-gray-800 transition-all duration-300 hover:scale-105">
                        <p className={`text-3xl font-bold ${itens.color}`}>{itens.value}</p>
                        <p className="font-bold mb-2 text-xl text-gray-300 mt-2">{itens.label}</p>
                        <p className="">{itens.label2}</p>
                    </div>  
                ))}
        </div>
        
      </div>
    </section>
  );
}
