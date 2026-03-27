import React from 'react';
import { Filter, ChevronDown } from 'lucide-react';

interface PlantFiltersProps {
  activeFilter: string;
  onFilterChange: (filter: string) => void;
  activeBioactivity: string;
  onBioactivityChange: (bioactivity: string) => void;
}

const PlantFilters: React.FC<PlantFiltersProps> = ({
  activeFilter,
  onFilterChange,
  activeBioactivity,
  onBioactivityChange
}) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-8">
      <div className="flex items-center space-x-2 mb-4">
        <Filter className="h-5 w-5 text-gray-600" />
        <h3 className="text-lg font-medium text-gray-900">Filtros</h3>
      </div>
      
      <div className="grid md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Buscar por:
          </label>
          <div className="relative">
            <select
              value={activeFilter}
              onChange={(e) => onFilterChange(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent appearance-none bg-white"
            >
              <option value="all">Todos os campos</option>
              <option value="scientific">Nome científico</option>
              <option value="popular">Nome popular</option>
              <option value="chemical">Grupo químico</option>
              <option value="traditional">Uso tradicional</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Bioatividade:
          </label>
          <div className="relative">
            <select
              value={activeBioactivity}
              onChange={(e) => onBioactivityChange(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent appearance-none bg-white"
            >
              <option value="all">Todas</option>
              <option value="positive">Positiva</option>
              <option value="negative">Negativa</option>
              <option value="mixed">Mista</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Tipo de estudo:
          </label>
          <div className="relative">
            <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent appearance-none bg-white">
              <option value="all">Todos</option>
              <option value="in-vitro">In vitro</option>
              <option value="in-vivo">In vivo</option>
              <option value="pre-clinical">Pré-clínico</option>
              <option value="clinical">Clínico</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlantFilters;