import React from 'react';
import { ArrowRight, BookOpen, Microscope, Leaf } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="bg-gradient-to-br from-green-50 to-green-100 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Horto Medicinal Francisco de Assis
            <span className="block text-green-600">Universidade Federal de Juiz de Fora</span>
          </h1>
          <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed">
            Explore uma revisão sistemática da literatura científica sobre as plantas medicinais 
            presentes no nosso horto, baseada em pesquisas nos bancos de dados PubMed e Scopus.
          </p>
          <div className="flex justify-center space-x-4 mb-12">
            <button 
              onClick={() => {
                const plantsSection = document.getElementById('plantas');
                if (plantsSection) {
                  plantsSection.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
            >
              <span>Explorar Plantas</span>
              <ArrowRight className="h-5 w-5" />
            </button>
            <button className="border border-green-600 text-green-600 px-8 py-3 rounded-lg hover:bg-green-50 transition-colors flex items-center space-x-2">
              <BookOpen className="h-5 w-5" />
              <span>Metodologia</span>
            </button>
          </div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-green-100">
            <div className="flex items-center space-x-3 mb-4">
              <Leaf className="h-8 w-8 text-green-600" />
              <h3 className="text-lg font-semibold text-gray-900">60+ Plantas</h3>
            </div>
            <p className="text-gray-600">
              Cada planta com revisão sistemática completa da literatura científica disponível.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm border border-green-100">
            <div className="flex items-center space-x-3 mb-4">
              <Microscope className="h-8 w-8 text-green-600" />
              <h3 className="text-lg font-semibold text-gray-900">Evidências Científicas</h3>
            </div>
            <p className="text-gray-600">
              Análise detalhada de estudos in vitro, in vivo, pré-clínicos e clínicos.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm border border-green-100">
            <div className="flex items-center space-x-3 mb-4">
              <BookOpen className="h-8 w-8 text-green-600" />
              <h3 className="text-lg font-semibold text-gray-900">Bases Científicas</h3>
            </div>
            <p className="text-gray-600">
              Pesquisas realizadas nos bancos PubMed e Scopus do Portal CAPES.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;