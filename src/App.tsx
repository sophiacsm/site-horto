import React, { useState, useMemo } from 'react';
import { Routes, Route, useParams, useNavigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import AuthPage from './components/auth/AuthPage';
import AdminPanel from './components/admin/AdminPanel';
import Header from './components/Header';
import Hero from './components/Hero';
import PlantFilters from './components/PlantFilters';
import PlantCard from './components/PlantCard';
import PlantDetail from './components/PlantDetail';
import Footer from './components/Footer';
import { usePlants } from './hooks/usePlants';
import { plantsData as staticPlantsData } from './data/plantsData'; // Fallback data

const PlantDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { plants: supabasePlants } = usePlants();
  
  // Use Supabase data if available, otherwise fallback to static data
  const finalPlantsData = supabasePlants.length > 0 ? supabasePlants.map(plant => ({
    id: plant.id,
    scientificName: plant.scientific_name,
    popularName: plant.popular_name,
    image: plant.image,
    bioactivity: plant.bioactivity,
    studyCount: plant.study_count,
    chemicalGroup: plant.chemical_group,
    traditionalUse: plant.traditional_use,
    lastUpdated: plant.last_updated,
    synthesis: plant.synthesis,
    references: plant.plant_references?.map(ref => ({
      title: ref.title,
      authors: ref.authors,
      journal: ref.journal,
      year: ref.year,
      doi: ref.doi,
    })) || [],
    studies: plant.plant_studies?.map(study => ({
      article: study.article,
      type: study.type,
      bioactivity: study.bioactivity,
      inVitro: study.in_vitro,
      inVivo: study.in_vivo,
      preClinical: study.pre_clinical,
      clinical: study.clinical,
      year: study.year,
      searchPattern: study.search_pattern,
      database: study.database,
      plantPart: study.plant_part,
      extractType: study.extract_type,
      chemicalGroup: study.chemical_group,
      traditionalUse: study.traditional_use,
      observations: study.observations,
    })) || [],
  })) : staticPlantsData;

  const plant = finalPlantsData.find(p => p.id === parseInt(id || '0'));

  if (!plant) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Planta não encontrada</h1>
          <button
            onClick={() => navigate('/')}
            className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700"
          >
            Voltar ao início
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        onSearchChange={() => {}}
        searchTerm=""
        onMenuToggle={() => {}}
        isMenuOpen={false}
        onAdminClick={() => navigate('/admin')}
        showAdminButton={true}
      />
      <PlantDetail plant={plant} onBack={() => navigate('/')} />
      <Footer />
    </div>
  );
};

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { plants: supabasePlants } = usePlants();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeBioactivity, setActiveBioactivity] = useState('all');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Use Supabase data if available, otherwise fallback to static data
  const finalPlantsData = supabasePlants.length > 0 ? supabasePlants.map(plant => ({
    id: plant.id,
    scientificName: plant.scientific_name,
    popularName: plant.popular_name,
    image: plant.image,
    bioactivity: plant.bioactivity,
    studyCount: plant.study_count,
    chemicalGroup: plant.chemical_group,
    traditionalUse: plant.traditional_use,
    lastUpdated: plant.last_updated,
    synthesis: plant.synthesis,
    references: plant.plant_references?.map(ref => ({
      title: ref.title,
      authors: ref.authors,
      journal: ref.journal,
      year: ref.year,
      doi: ref.doi,
    })) || [],
    studies: plant.plant_studies?.map(study => ({
      article: study.article,
      type: study.type,
      bioactivity: study.bioactivity,
      inVitro: study.in_vitro,
      inVivo: study.in_vivo,
      preClinical: study.pre_clinical,
      clinical: study.clinical,
      year: study.year,
      searchPattern: study.search_pattern,
      database: study.database,
      plantPart: study.plant_part,
      extractType: study.extract_type,
      chemicalGroup: study.chemical_group,
      traditionalUse: study.traditional_use,
      observations: study.observations,
    })) || [],
  })) : staticPlantsData;

  const filteredPlants = useMemo(() => {
    return finalPlantsData.filter(plant => {
      const matchesSearch = searchTerm === '' || 
        plant.scientificName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        plant.popularName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        plant.chemicalGroup.toLowerCase().includes(searchTerm.toLowerCase()) ||
        plant.traditionalUse.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesFilter = activeFilter === 'all' || 
        (activeFilter === 'scientific' && plant.scientificName.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (activeFilter === 'popular' && plant.popularName.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (activeFilter === 'chemical' && plant.chemicalGroup.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (activeFilter === 'traditional' && plant.traditionalUse.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchesBioactivity = activeBioactivity === 'all' || plant.bioactivity === activeBioactivity;

      return matchesSearch && matchesFilter && matchesBioactivity;
    });
  }, [finalPlantsData, searchTerm, activeFilter, activeBioactivity]);

  const handlePlantClick = (plantId: number) => {
    navigate(`/planta/${plantId}`);
  };

  const handleAdminClick = () => {
    navigate('/admin');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        onSearchChange={setSearchTerm}
        searchTerm={searchTerm}
        onMenuToggle={() => setIsMenuOpen(!isMenuOpen)}
        isMenuOpen={isMenuOpen}
        onAdminClick={handleAdminClick}
        showAdminButton={true}
      />
      
      <Hero />
      
      <section id="plantas" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Plantas Medicinais</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore nossa coleção de plantas medicinais com revisões sistemáticas da literatura científica.
            </p>
          </div>
          
          <PlantFilters
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
            activeBioactivity={activeBioactivity}
            onBioactivityChange={setActiveBioactivity}
          />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPlants.map((plant) => (
              <PlantCard
                key={plant.id}
                plant={plant}
                onPlantClick={handlePlantClick}
              />
            ))}
          </div>
          
          {filteredPlants.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">
                Nenhuma planta encontrada com os filtros aplicados.
              </p>
            </div>
          )}
        </div>
      </section>
      
      <section id="sobre" className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Sobre o Projeto</h2>
          <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
            <p className="mb-6">
O projeto de extensão do Horto do Jardim Botânico da UFJF promove o uso sustentável da sociobiodiversidade por meio do cultivo e estudo de plantas medicinais, com foco na valorização dos saberes populares e na integração com a comunidade dos bairros do entorno. A iniciativa fortalece a educação ambiental, incentiva práticas de autocuidado em saúde e estimula o diálogo entre conhecimento científico e tradicional. O Horto se consolida como um espaço de preservação, formação e participação comunitária.
            </p>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

const AppContent: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [showAdmin, setShowAdmin] = useState(false);
  const [showAuth, setShowAuth] = useState(false);

  // Show auth page only when explicitly requested for admin access
  if (showAuth && !user) {
    return <AuthPage onBack={() => setShowAuth(false)} />;
  }

  // Show admin panel only for authenticated users
  if (showAdmin && user) {
    return <AdminPanel />;
  }

  const handleAuthAdminClick = () => {
    if (user) {
      setShowAdmin(true);
    } else {
      setShowAuth(true);
    }
  };

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/planta/:id" element={<PlantDetailPage />} />
      <Route path="/admin" element={
        user ? <AdminPanel /> : <AuthPage onBack={() => navigate('/')} />
      } />
    </Routes>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;