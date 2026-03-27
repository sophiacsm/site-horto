import React from 'react';
import { ArrowLeft, ExternalLink, Download, Share2, BookOpen, Microscope } from 'lucide-react';

interface PlantDetailProps {
  plant: {
    id: number;
    scientificName: string;
    popularName: string;
    image: string;
    bioactivity: 'positive' | 'negative' | 'mixed';
    synthesis: string;
    references: Array<{
      title: string;
      authors: string;
      journal: string;
      year: number;
      doi?: string;
    }>;
    studies: Array<{
      article: string;
      type: string;
      bioactivity: string;
      inVitro: boolean;
      inVivo: boolean;
      preClinical: boolean;
      clinical: boolean;
      year: number;
      searchPattern: string;
      database: string;
      plantPart: string;
      extractType: string;
      chemicalGroup: string;
      traditionalUse: string;
      observations: string;
    }>;
  };
  onBack: () => void;
}

const PlantDetail: React.FC<PlantDetailProps> = ({ plant, onBack }) => {
  const getBioactivityColor = (bioactivity: string) => {
    switch (bioactivity) {
      case 'positive': return 'bg-green-100 text-green-800';
      case 'negative': return 'bg-red-100 text-red-800';
      case 'mixed': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getBioactivityText = (bioactivity: string) => {
    switch (bioactivity) {
      case 'positive': return 'Positiva';
      case 'negative': return 'Negativa';
      case 'mixed': return 'Mista';
      default: return 'Não definida';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-green-600 hover:text-green-700 transition-colors font-medium"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Voltar para todas as plantas</span>
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden sticky top-8">
            <img 
              src={plant.image} 
              alt={plant.popularName}
              className="w-full h-64 object-cover"
            />
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 mb-2">{plant.popularName}</h1>
                  <p className="text-lg text-gray-600 italic">{plant.scientificName}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getBioactivityColor(plant.bioactivity)}`}>
                  {getBioactivityText(plant.bioactivity)}
                </span>
              </div>
              
              <div className="flex space-x-2">
                <button className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors text-sm">
                  <Download className="h-4 w-4" />
                  <span>Baixar PDF</span>
                </button>
                <button className="flex items-center space-x-2 border border-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-50 transition-colors text-sm">
                  <Share2 className="h-4 w-4" />
                  <span>Compartilhar</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center space-x-2 mb-4">
              <BookOpen className="h-6 w-6 text-green-600" />
              <h2 className="text-xl font-semibold text-gray-900">Síntese da Revisão</h2>
            </div>
            <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
              <p>{plant.synthesis}</p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Microscope className="h-6 w-6 text-green-600" />
              <h2 className="text-xl font-semibold text-gray-900">Estudos Científicos</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left font-medium text-gray-900">Artigo</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-900">Tipo</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-900">Bioatividade</th>
                    <th className="px-4 py-3 text-center font-medium text-gray-900">In Vitro</th>
                    <th className="px-4 py-3 text-center font-medium text-gray-900">In Vivo</th>
                    <th className="px-4 py-3 text-center font-medium text-gray-900">Pré-clínico</th>
                    <th className="px-4 py-3 text-center font-medium text-gray-900">Clínico</th>
                    <th className="px-4 py-3 text-center font-medium text-gray-900">Ano</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-900">Base</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-900">Parte</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-900">Extrato</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-900">Grupo Químico</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {plant.studies.map((study, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-gray-900 max-w-xs truncate">{study.article}</td>
                      <td className="px-4 py-3 text-gray-600">{study.type}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getBioactivityColor(study.bioactivity)}`}>
                          {study.bioactivity}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        {study.inVitro ? <span className="text-green-600">✓</span> : <span className="text-gray-300">-</span>}
                      </td>
                      <td className="px-4 py-3 text-center">
                        {study.inVivo ? <span className="text-green-600">✓</span> : <span className="text-gray-300">-</span>}
                      </td>
                      <td className="px-4 py-3 text-center">
                        {study.preClinical ? <span className="text-green-600">✓</span> : <span className="text-gray-300">-</span>}
                      </td>
                      <td className="px-4 py-3 text-center">
                        {study.clinical ? <span className="text-green-600">✓</span> : <span className="text-gray-300">-</span>}
                      </td>
                      <td className="px-4 py-3 text-center text-gray-600">{study.year}</td>
                      <td className="px-4 py-3 text-gray-600">{study.database}</td>
                      <td className="px-4 py-3 text-gray-600">{study.plantPart}</td>
                      <td className="px-4 py-3 text-gray-600">{study.extractType}</td>
                      <td className="px-4 py-3 text-gray-600">{study.chemicalGroup}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Referências Científicas</h2>
            <div className="space-y-4">
              {plant.references.map((ref, index) => (
                <div key={index} className="border-l-4 border-green-500 pl-4 py-2">
                  <h3 className="font-medium text-gray-900">{ref.title}</h3>
                  <p className="text-sm text-gray-600 mt-1">{ref.authors}</p>
                  <p className="text-sm text-gray-600">
                    {ref.journal}, {ref.year}
                    {ref.doi && (
                      <a 
                        href={`https://doi.org/${ref.doi}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-2 text-green-600 hover:text-green-700 inline-flex items-center space-x-1"
                      >
                        <span>DOI</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlantDetail;