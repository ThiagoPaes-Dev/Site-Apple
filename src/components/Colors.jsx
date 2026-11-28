import { useState } from "react";

export function Colors(){
    
    const colors = [
        { id:"blue", name: "Titânico Azul", image: "../../public/img/iphone-blue.jpg", colorClass:"bg-blue-500"},
        { id:"silver", name:"Titânico Natural", image:"../../public/img/iphone-silver.jpg", colorClass:"bg-gray-300"},
        { id:"orange", name:"Titânico Laranja", image:"../../public/img/iphone-orange.jpg", colorClass:"bg-orange-500"}
    ];
    
    const models = [
        { name:"Pro Max", screen:"6.9 polegadas", storage:"256GB, 512GB ou 1TB", battery:"33h de vídeo", weight:"221g"},
        { name:"Pro", screen:"6.3 polegadas", storage:"128GB, 256GB ou 512GB", battery:"29h de vídeo", weight:"199g"}
    ];

    const [selectedColor, setSelectedColor] = useState("blue");

    return(
        <section id="cores" className="bg-black py-20 px-8">
            <div className="max-w-7xl mx-auto relative bottom-20">
                <div className="text-center mb-16">
                    <h2 className="text-5xl mb:text-6xl font-bold mb-4">Escolha sua cor</h2>
                    <p className="text-xl text-gray-400">Quatro acabamentos em titânio lindos</p>
                </div>

                <div className="relative bottom-20 flex justify-center mb-5">
                    <div className="relative w-full max-w-3xl">
                        <div className="relative flex items-center justify-center min-h-125">
                            <img src={colors.find(colors => colors.id === selectedColor).image} 
                            alt="iPhone 17" 
                            className="max-w-full max-h-150 mx-auto"
                            />
                        </div>

                        <div className="relative bottom-22 left-0 right-0 text-center">
                            <div className="px-8 py-4 rounded-full backdrop-blur-md bg-black/40 inline-block">
                                <h3 className="text-2xl font-semibold">{colors.find(colors => colors.id === selectedColor).name}</h3>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex justify-center ">
                    {colors.map(colors => (
                        <button className={`relative transition-all duration-300 bottom-40 cursor-pointer`} 
                        key={colors.id} 
                        onClick={() => setSelectedColor(colors.id)}>    
                            <div className={`w-16 h-16 rounded-full m-4 border-4 ${colors.colorClass} ${selectedColor === colors.id ? "border-white" : "border-gray-600"}`}></div>
                        </button>
                    ))}
                </div>

                <div className="relative bottom-50 grid grid-cols-2 gap-8 mt-20">
                    {models.map((model, index) => (
                        <div kay={index} className="bg-linear-to-br from-gray-900 to-transparent rounded-3xl p-8 border border-gray-800">
                            <h3 className="text-2xl font-bold mb-3">{model.name}</h3>
                            <p className="text-gray-400 text-xl mb-4">{model.screen}</p>
                            <ul className="space-y-2 text-gray-300">
                                <li>{model.storage}</li>
                                <li>{model.battery}</li>
                                <li>{model.weight}</li>
                            </ul>
                        </div>
                    ))}
                </div>
                
                <div className="relative bottom-50 text-center mt-16">
                    <button className="relative bottom-5 bg-blue-700 hover:bg-blue-800 text-white px-12 py-4 rounded-full text-lg font-medium transition-all duration-300 mb-2 hover:scale-105 shadow-md shadow-blue-500/50 cursor-pointer">
                        Compre agora á partir de R$ 5.550,00
                    </button>
                    <p className="">Ou em 12x de R$ 462,50 sem juros</p>
                </div>

            </div>
        </section>
    )
}