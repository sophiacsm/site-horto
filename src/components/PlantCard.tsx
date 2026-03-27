import React from 'react';
import { ExternalLink, BookOpen, Beaker, Clock } from 'lucide-react';

interface PlantCardProps {
  plant: {
    id: number;
    scientificName: string;
    popularName: string;
    image: string;
    bioactivity: 'positive' | 'negative' | 'mixed';
    studyCount: number;
    chemicalGroup: string;
    traditionalUse: string;
    lastUpdated: string;
  };
  onPlantClick: (id: number) => void;
}

const PlantCard: React.FC<PlantCardProps> = ({ plant, onPlantClick }) => {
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
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200 cursor-pointer"
         onClick={() => onPlantClick(plant.id)}>
      <div className="aspect-w-16 aspect-h-9 bg-gray-100 rounded-t-lg overflow-hidden">
        <img 
          src={plant.image} 
          alt={plant.popularName}
          className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>
      
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-1">{plant.popularName}</h3>
            <p className="text-sm text-gray-600 italic">{plant.scientificName}</p>
          </div>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getBioactivityColor(plant.bioactivity)}`}>
            {getBioactivityText(plant.bioactivity)}
          </span>
        </div>
        
        <div className="space-y-2 mb-4">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Beaker className="h-4 w-4" />
            <span>{plant.chemicalGroup}</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <BookOpen className="h-4 w-4" />
            <span>{plant.traditionalUse}</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Clock className="h-4 w-4" />
            <span>Atualizado em {plant.lastUpdated}</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">
            {plant.studyCount} estudos analisados
          </span>
          <div className="flex items-center space-x-1 text-green-600 hover:text-green-700">
            <span className="text-sm font-medium">Ver detalhes</span>
            <ExternalLink className="h-4 w-4" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlantCard;