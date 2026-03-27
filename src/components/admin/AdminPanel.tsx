import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, LogOut, Search } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';
import PlantForm from './PlantForm';

const AdminPanel: React.FC = () => {
  const { signOut, user } = useAuth();
  const [plants, setPlants] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingPlant, setEditingPlant] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadPlants();
  }, []);

  const loadPlants = async () => {
    try {
      const { data, error } = await supabase
        .from('plants')
        .select(`
          *,
          plant_references (*),
          plant_studies (*)
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setPlants(data || []);
    } catch (error) {
      console.error('Error loading plants:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (plantId: number) => {
    if (!confirm('Tem certeza que deseja excluir esta planta?')) return;

    try {
      // Delete related data first
      await supabase.from('plant_references').delete().eq('plant_id', plantId);
      await supabase.from('plant_studies').delete().eq('plant_id', plantId);
      
      // Delete the plant
      const { error } = await supabase.from('plants').delete().eq('id', plantId);
      
      if (error) throw error;
      
      await loadPlants();
    } catch (error) {
      console.error('Error deleting plant:', error);
      alert('Erro ao excluir planta');
    }
  };

  const handleEdit = (plant: any) => {
    setEditingPlant(plant);
    setShowForm(true);
  };

  const handleFormSave = async () => {
    setShowForm(false);
    setEditingPlant(null);
    await loadPlants();
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingPlant(null);
  };

  const filteredPlants = plants.filter(plant =>
    plant.scientific_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    plant.popular_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (showForm) {
    return (
      <PlantForm
        plant={editingPlant}
        onSave={handleFormSave}
        onCancel={handleFormCancel}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <h1 className="text-xl font-semibold text-gray-900">
              Painel Administrativo - Horto Medicinal
            </h1>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">
                Logado como: {user?.email}
              </span>
              <a
                href="/"
                className="text-gray-600 hover:text-gray-900 text-sm flex items-center space-x-1"
              >
                <span>← Voltar ao site</span>
              </a>
              <button
                onClick={signOut}
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
              >
                <LogOut className="h-4 w-4" />
                <span>Sair</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar plantas..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent w-64"
              />
            </div>
            <span className="text-sm text-gray-600">
              {filteredPlants.length} plantas encontradas
            </span>
          </div>
          
          <button
            onClick={() => setShowForm(true)}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center space-x-2"
          >
            <Plus className="h-4 w-4" />
            <span>Nova Planta</span>
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Planta
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Bioatividade
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Estudos
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Última Atualização
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Ações
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredPlants.map((plant) => (
                  <tr key={plant.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <img
                          className="h-10 w-10 rounded-full object-cover"
                          src={plant.image}
                          alt={plant.popular_name}
                        />
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">
                            {plant.popular_name}
                          </div>
                          <div className="text-sm text-gray-500 italic">
                            {plant.scientific_name}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        plant.bioactivity === 'positive' ? 'bg-green-100 text-green-800' :
                        plant.bioactivity === 'negative' ? 'bg-red-100 text-red-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {plant.bioactivity === 'positive' ? 'Positiva' :
                         plant.bioactivity === 'negative' ? 'Negativa' : 'Mista'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {plant.study_count}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {plant.last_updated}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex items-center justify-end space-x-2">
                        <button
                          onClick={() => handleEdit(plant)}
                          className="text-green-600 hover:text-green-900"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(plant.id)}
                          className="text-red-600 hover:text-red-900"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredPlants.length === 0 && !loading && (
              <div className="text-center py-12">
                <p className="text-gray-500">Nenhuma planta encontrada.</p>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminPanel;