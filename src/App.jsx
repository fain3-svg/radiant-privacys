import React, { useState } from 'react';

const products = [
  {
    id: 1,
    name: "Radiant Pro",
    price: "20 €",
    description: "Le pack premium avec toutes les fonctionnalités avancées.",
  },
  {
    id: 2,
    name: "Radiant Privacy",
    price: "20 €",
    description: "Protection renforcée et anonymat garanti.",
  },
  {
    id: 3,
    name: "Permanent Woof",
    price: "20 €",
    description: "Spoof permanent fiable et sûr (non illégal).",
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState(products[0].id);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white font-sans p-6 flex flex-col items-center">
      <header className="mb-10 text-center">
        <h1 className="text-5xl font-extrabold mb-2 tracking-wide">Radiant Privacy</h1>
        <p className="text-gray-400 max-w-xl mx-auto">
          Votre solution fiable et élégante pour protéger votre confidentialité.
        </p>
      </header>

      {/* Onglets */}
      <nav className="flex space-x-6 border-b border-gray-700 mb-8">
        {products.map((product) => (
          <button
            key={product.id}
            className={`pb-3 px-4 text-lg font-medium transition-all duration-300
              ${activeTab === product.id ? "border-b-4 border-indigo-500 text-indigo-400" : "text-gray-400 hover:text-indigo-300"}`}
            onClick={() => setActiveTab(product.id)}
          >
            {product.name}
          </button>
        ))}
      </nav>

      {/* Contenu du produit actif */}
      <section
        key={activeTab}
        className="bg-gray-800 rounded-lg p-8 max-w-3xl w-full shadow-lg transform transition-transform duration-500 ease-in-out"
        style={{ animation: "fadeIn 0.5s" }}
      >
        {products.map((product) =>
          product.id === activeTab ? (
            <div key={product.id} className="space-y-6">
              <h2 className="text-3xl font-bold">{product.name}</h2>
              <p className="text-indigo-400 text-xl font-semibold">{product.price}</p>
              <p className="text-gray-300">{product.description}</p>

              <button
                className="mt-6 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-md transition-colors duration-300"
                onClick={() => alert(`Commande pour ${product.name} à ${product.price} !`)}
              >
                Commander
              </button>
            </div>
          ) : null
        )}
      </section>

      <style>{`
        @keyframes fadeIn {
          from {opacity: 0; transform: translateY(15px);}
          to {opacity: 1; transform: translateY(0);}
        }
      `}</style>
    </div>
  );
}
