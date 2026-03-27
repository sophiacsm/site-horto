import React, { useState, useEffect } from 'react';
import { Save, X, Plus, Trash2, Upload, FileSpreadsheet, ChevronLeft, ChevronRight } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import * as XLSX from 'xlsx';

interface PlantFormProps {
  plant?: any;
  onSave: () => void;
  onCancel: () => void;
}

const PlantForm: React.FC<PlantFormProps> = ({ plant, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    scientific_name: '',
    popular_name: '',
    image: '',
    bioactivity: 'positive' as 'positive' | 'negative' | 'mixed',
    study_count: 0,
    chemical_group: '',
    traditional_use: '',
    synthesis: '',
  });

  const [references, setReferences] = useState([
    { title: '', authors: '', journal: '', year: new Date().getFullYear(), doi: '' }
  ]);

  const [studies, setStudies] = useState([
    {
      article: '',
      type: '',
      bioactivity: '',
      in_vitro: false,
      in_vivo: false,
      pre_clinical: false,
      clinical: false,
      year: new Date().getFullYear(),
      search_pattern: '',
      database: '',
      plant_part: '',
      extract_type: '',
      chemical_group: '',
      traditional_use: '',
      observations: '',
    }
  ]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [importLoading, setImportLoading] = useState(false);
  const [currentStudyPage, setCurrentStudyPage] = useState(1);
  const studiesPerPage = 5;

  useEffect(() => {
    if (plant) {
      setFormData({
        scientific_name: plant.scientific_name || '',
        popular_name: plant.popular_name || '',
        image: plant.image || '',
        bioactivity: plant.bioactivity || 'positive',
        study_count: plant.study_count || 0,
        chemical_group: plant.chemical_group || '',
        traditional_use: plant.traditional_use || '',
        synthesis: plant.synthesis || '',
      });

      if (plant.references && plant.references.length > 0) {
        setReferences(plant.references);
      }

      if (plant.studies && plant.studies.length > 0) {
        setStudies(plant.studies);
      }
    }
  }, [plant]);

  const handleExcelImport = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setImportLoading(true);
    setError('');

    try {
      const data = await file.arrayBuffer();
      const workbook = XLSX.read(data);
      
      // Extract scientific name from sheet name
      const sheetName = workbook.SheetNames[0];
      const scientificNameFromSheet = sheetName.replace(/[^a-zA-Z\s]/g, '').trim();
      
      const worksheet = workbook.Sheets[sheetName];
      const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

      // Remove header row
      const rows = jsonData.slice(1) as any[][];

      if (rows.length === 0) {
        throw new Error('Arquivo Excel vazio ou sem dados');
      }

      const importedStudies = rows
        .filter(row => row[0] && row[0].toString().trim()) // Filter rows with article title
        .map((row, index) => {
          const article = row[0]?.toString() || '';
          const type = row[1]?.toString() || '';
          const positivo = row[2]?.toString().toLowerCase() || '';
          const negativo = row[3]?.toString().toLowerCase() || '';
          const inVitro = row[4]?.toString().toLowerCase() === 'x';
          const inVivo = row[5]?.toString().toLowerCase() === 'x';
          const preClinical = row[6]?.toString().toLowerCase() === 'x';
          const clinical = row[7]?.toString().toLowerCase() === 'x';
          const year = parseInt(row[8]?.toString()) || new Date().getFullYear();
          const medicinal = row[9]?.toString().toLowerCase() === 'x';
          const pharmacology = row[10]?.toString().toLowerCase() === 'x';
          const pubmed = row[11]?.toString().toLowerCase() === 'x';
          const scopus = row[12]?.toString().toLowerCase() === 'x';
          const plantPart = row[13]?.toString() || '';
          const extractType = row[14]?.toString() || '';
          const chemicalGroup = row[15]?.toString() || '';
          const observations = row[16]?.toString() || '';

          // Determine bioactivity
          let bioactivity = '';
          if (negativo === 'x') {
            bioactivity = 'Negativa';
          } else if (positivo.trim() !== '' || positivo === 'x') {
            bioactivity = 'Positiva';
          } else {
            bioactivity = 'Positiva'; // Default
          }

          // Determine search pattern
          let searchPattern = '';
          if (medicinal) searchPattern = 'Medicinal';
          if (pharmacology) searchPattern = 'Pharmacology';

          // Determine database
          let database = '';
          if (pubmed) database = 'PubMed';
          if (scopus) database = 'Scopus';

          return {
            article,
            type: type === 'específico' ? 'Estudo Específico' : 'Revisão',
            bioactivity,
            in_vitro: inVitro,
            in_vivo: inVivo,
            pre_clinical: preClinical,
            clinical: clinical,
            year,
            search_pattern: searchPattern,
            database,
            plant_part: plantPart,
            extract_type: extractType,
            chemical_group: chemicalGroup,
            traditional_use: plantPart, // Use plant part as traditional use
            observations,
          };
        });

      if (importedStudies.length === 0) {
        throw new Error('Nenhum estudo válido encontrado no arquivo');
      }

      // Update studies
      setStudies(importedStudies);

      // Update form data based on imported studies (remove duplicates)
      const uniqueChemicalGroups = [...new Set(importedStudies
        .map(s => s.chemical_group)
        .filter(cg => cg.trim() !== ''))].join(', ');

      const uniquePlantParts = [...new Set(importedStudies
        .map(s => s.plant_part)
        .filter(pp => pp.trim() !== ''))].join(', ');

      // Determine overall bioactivity
      const hasPositive = importedStudies.some(s => s.bioactivity === 'Positiva');
      const hasNegative = importedStudies.some(s => s.bioactivity === 'Negativa');
      let overallBioactivity: 'positive' | 'negative' | 'mixed' = 'positive';
      
      if (hasPositive && hasNegative) {
        overallBioactivity = 'mixed';
      } else if (hasNegative) {
        overallBioactivity = 'negative';
      }

      setFormData(prev => ({
        ...prev,
        scientific_name: scientificNameFromSheet || prev.scientific_name,
        study_count: importedStudies.length,
        chemical_group: uniqueChemicalGroups || prev.chemical_group,
        traditional_use: uniquePlantParts || prev.traditional_use,
        bioactivity: overallBioactivity,
      }));

      // Reset file input
      event.target.value = '';
      
    } catch (err: any) {
      setError(`Erro ao importar arquivo: ${err.message}`);
    } finally {
      setImportLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      let plantData;

      if (plant) {
        // Update existing plant
        const { data, error } = await supabase
          .from('plants')
          .update({
            ...formData,
            updated_at: new Date().toISOString(),
          })
          .eq('id', plant.id)
          .select()
          .single();

        if (error) throw error;
        plantData = data;
      } else {
        // Create new plant
        const { data, error } = await supabase
          .from('plants')
          .insert({
            ...formData,
            last_updated: new Date().toLocaleDateString('pt-BR'),
          })
          .select()
          .single();

        if (error) throw error;
        plantData = data;
      }

      // Handle references
      if (plant) {
        await supabase.from('plant_references').delete().eq('plant_id', plant.id);
      }

      const validReferences = references.filter(ref => ref.title.trim() !== '');
      if (validReferences.length > 0) {
        const { error: refError } = await supabase
          .from('plant_references')
          .insert(
            validReferences.map(ref => ({
              plant_id: plantData.id,
              ...ref,
              doi: ref.doi || null,
            }))
          );

        if (refError) throw refError;
      }

      // Handle studies
      if (plant) {
        await supabase.from('plant_studies').delete().eq('plant_id', plant.id);
      }

      const validStudies = studies.filter(study => study.article.trim() !== '');
      if (validStudies.length > 0) {
        const { error: studyError } = await supabase
          .from('plant_studies')
          .insert(
            validStudies.map(study => ({
              plant_id: plantData.id,
              ...study,
            }))
          );

        if (studyError) throw studyError;
      }

      onSave();
    } catch (err: any) {
      setError(err.message || 'Erro ao salvar planta');
    } finally {
      setLoading(false);
    }
  };

  const addReference = () => {
    setReferences([...references, { title: '', authors: '', journal: '', year: new Date().getFullYear(), doi: '' }]);
  };

  const removeReference = (index: number) => {
    setReferences(references.filter((_, i) => i !== index));
  };

  const updateReference = (index: number, field: string, value: any) => {
    const updated = [...references];
    updated[index] = { ...updated[index], [field]: value };
    setReferences(updated);
  };

  const addStudy = () => {
    setStudies([...studies, {
      article: '',
      type: '',
      bioactivity: '',
      in_vitro: false,
      in_vivo: false,
      pre_clinical: false,
      clinical: false,
      year: new Date().getFullYear(),
      search_pattern: '',
      database: '',
      plant_part: '',
      extract_type: '',
      chemical_group: '',
      traditional_use: '',
      observations: '',
    }]);
  };

  const removeStudy = (index: number) => {
    setStudies(studies.filter((_, i) => i !== index));
  };

  const updateStudy = (index: number, field: string, value: any) => {
    const updated = [...studies];
    updated[index] = { ...updated[index], [field]: value };
    setStudies(updated);
  };

  // Pagination logic for studies
  const totalStudyPages = Math.ceil(studies.length / studiesPerPage);
  const startIndex = (currentStudyPage - 1) * studiesPerPage;
  const endIndex = startIndex + studiesPerPage;
  const currentStudies = studies.slice(startIndex, endIndex);

  const goToStudyPage = (page: number) => {
    setCurrentStudyPage(Math.max(1, Math.min(page, totalStudyPages)));
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-lg">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={onCancel}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-700 mb-2"
            >
              <span>← Voltar para lista de plantas</span>
            </button>
          </div>
          <h2 className="text-xl font-semibold text-gray-900">
            {plant ? 'Editar Planta' : 'Nova Planta'}
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          {/* Basic Information */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nome Científico *
              </label>
              <input
                type="text"
                value={formData.scientific_name}
                onChange={(e) => setFormData({ ...formData, scientific_name: e.target.value })}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nome Popular *
              </label>
              <input
                type="text"
                value={formData.popular_name}
                onChange={(e) => setFormData({ ...formData, popular_name: e.target.value })}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                URL da Imagem *
              </label>
              <input
                type="url"
                value={formData.image}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Bioatividade *
              </label>
              <select
                value={formData.bioactivity}
                onChange={(e) => setFormData({ ...formData, bioactivity: e.target.value as any })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="positive">Positiva</option>
                <option value="negative">Negativa</option>
                <option value="mixed">Mista</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Número de Estudos
              </label>
              <input
                type="number"
                value={formData.study_count}
                onChange={(e) => setFormData({ ...formData, study_count: parseInt(e.target.value) || 0 })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Grupo Químico
              </label>
              <input
                type="text"
                value={formData.chemical_group}
                onChange={(e) => setFormData({ ...formData, chemical_group: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Uso Tradicional
            </label>
            <input
              type="text"
              value={formData.traditional_use}
              onChange={(e) => setFormData({ ...formData, traditional_use: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Síntese da Revisão *
            </label>
            <textarea
              value={formData.synthesis}
              onChange={(e) => setFormData({ ...formData, synthesis: e.target.value })}
              required
              rows={6}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>

          {/* References Section */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-gray-900">Referências</h3>
              <button
                type="button"
                onClick={addReference}
                className="flex items-center space-x-2 text-green-600 hover:text-green-700"
              >
                <Plus className="h-4 w-4" />
                <span>Adicionar Referência</span>
              </button>
            </div>

            {references.map((ref, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4 mb-4">
                <div className="flex justify-between items-center mb-3">
                  <h4 className="font-medium text-gray-900">Referência {index + 1}</h4>
                  {references.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeReference(index)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Título
                    </label>
                    <input
                      type="text"
                      value={ref.title}
                      onChange={(e) => updateReference(index, 'title', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Autores
                    </label>
                    <input
                      type="text"
                      value={ref.authors}
                      onChange={(e) => updateReference(index, 'authors', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Revista
                    </label>
                    <input
                      type="text"
                      value={ref.journal}
                      onChange={(e) => updateReference(index, 'journal', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Ano
                    </label>
                    <input
                      type="number"
                      value={ref.year}
                      onChange={(e) => updateReference(index, 'year', parseInt(e.target.value) || new Date().getFullYear())}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      DOI (opcional)
                    </label>
                    <input
                      type="text"
                      value={ref.doi}
                      onChange={(e) => updateReference(index, 'doi', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Studies Section */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-gray-900">Estudos</h3>
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <input
                    type="file"
                    accept=".xlsx,.xls"
                    onChange={handleExcelImport}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    disabled={importLoading}
                  />
                  <button
                    type="button"
                    disabled={importLoading}
                    className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
                  >
                    {importLoading ? (
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    ) : (
                      <FileSpreadsheet className="h-4 w-4" />
                    )}
                    <span>{importLoading ? 'Importando...' : 'Importar Excel'}</span>
                  </button>
                </div>
                <button
                  type="button"
                  onClick={addStudy}
                  className="flex items-center space-x-2 text-green-600 hover:text-green-700"
                >
                  <Plus className="h-4 w-4" />
                  <span>Adicionar Estudo</span>
                </button>
              </div>
            </div>

            {/* Excel Import Instructions */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
              <div className="flex items-start space-x-2">
                <FileSpreadsheet className="h-5 w-5 text-blue-600 mt-0.5" />
                <div>
                  <h4 className="text-sm font-medium text-blue-900 mb-2">Formato do arquivo Excel:</h4>
                  <p className="text-xs text-blue-800 mb-2">
                    O arquivo deve conter as seguintes colunas na ordem exata. O nome científico será extraído do nome da aba:
                  </p>
                  <div className="text-xs text-blue-700 grid grid-cols-2 gap-1">
                    <span>1. Artigo</span>
                    <span>10. Medicinal</span>
                    <span>2. Revisão ou específico</span>
                    <span>11. Pharmacology</span>
                    <span>3. Positivo</span>
                    <span>12. Pubmed</span>
                    <span>4. Negativo</span>
                    <span>13. Scopus</span>
                    <span>5. Estudos in vitro</span>
                    <span>14. Parte da planta</span>
                    <span>6. Estudos in vivo</span>
                    <span>15. Tipo de extrato</span>
                    <span>7. Estudos pré-clínicos</span>
                    <span>16. Grupo químico</span>
                    <span>8. Estudos clínicos</span>
                    <span>17. Observações</span>
                    <span>9. Ano</span>
                  </div>
                  <p className="text-xs text-blue-800 mt-2">
                    Use "x" para marcar as opções aplicáveis nas colunas de checkbox.
                  </p>
                </div>
              </div>
            </div>

            {/* Studies Pagination Controls */}
            {studies.length > studiesPerPage && (
              <div className="flex items-center justify-between mb-4 p-4 bg-gray-50 rounded-lg">
                <div className="text-sm text-gray-600">
                  Mostrando {startIndex + 1}-{Math.min(endIndex, studies.length)} de {studies.length} estudos
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    onClick={() => goToStudyPage(currentStudyPage - 1)}
                    disabled={currentStudyPage === 1}
                    className="p-2 rounded-md border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  
                  <div className="flex items-center space-x-1">
                    {Array.from({ length: totalStudyPages }, (_, i) => i + 1).map((page) => (
                      <button
                        key={page}
                        type="button"
                        onClick={() => goToStudyPage(page)}
                        className={`px-3 py-1 rounded-md text-sm ${
                          page === currentStudyPage
                            ? 'bg-green-600 text-white'
                            : 'border border-gray-300 hover:bg-gray-100'
                        }`}
                      >
                        {page}
                      </button>
                    ))}
                  </div>
                  
                  <button
                    type="button"
                    onClick={() => goToStudyPage(currentStudyPage + 1)}
                    disabled={currentStudyPage === totalStudyPages}
                    className="p-2 rounded-md border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {currentStudies.map((study, index) => {
              const actualIndex = startIndex + index;
              return (
              <div key={index} className="border border-gray-200 rounded-lg p-4 mb-4">
                <div className="flex justify-between items-center mb-3">
                  <h4 className="font-medium text-gray-900">Estudo {actualIndex + 1}</h4>
                  {studies.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeStudy(actualIndex)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Artigo
                    </label>
                    <input
                      type="text"
                      value={study.article}
                      onChange={(e) => updateStudy(actualIndex, 'article', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Tipo
                    </label>
                    <select
                      value={study.type}
                      onChange={(e) => updateStudy(actualIndex, 'type', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    >
                      <option value="">Selecione</option>
                      <option value="Revisão">Revisão</option>
                      <option value="Estudo Específico">Estudo Específico</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Bioatividade
                    </label>
                    <select
                      value={study.bioactivity}
                      onChange={(e) => updateStudy(actualIndex, 'bioactivity', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    >
                      <option value="">Selecione</option>
                      <option value="Positiva">Positiva</option>
                      <option value="Negativa">Negativa</option>
                      <option value="Mista">Mista</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Ano
                    </label>
                    <input
                      type="number"
                      value={study.year}
                      onChange={(e) => updateStudy(actualIndex, 'year', parseInt(e.target.value) || new Date().getFullYear())}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Base de Dados
                    </label>
                    <select
                      value={study.database}
                      onChange={(e) => updateStudy(actualIndex, 'database', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    >
                      <option value="">Selecione</option>
                      <option value="PubMed">PubMed</option>
                      <option value="Scopus">Scopus</option>
                    </select>
                  </div>
                </div>

                <div className="grid md:grid-cols-4 gap-4 mt-4">
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id={`in_vitro_${actualIndex}`}
                      checked={study.in_vitro}
                      onChange={(e) => updateStudy(actualIndex, 'in_vitro', e.target.checked)}
                      className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                    />
                    <label htmlFor={`in_vitro_${actualIndex}`} className="ml-2 text-sm text-gray-700">
                      In Vitro
                    </label>
                  </div>

                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id={`in_vivo_${actualIndex}`}
                      checked={study.in_vivo}
                      onChange={(e) => updateStudy(actualIndex, 'in_vivo', e.target.checked)}
                      className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                    />
                    <label htmlFor={`in_vivo_${actualIndex}`} className="ml-2 text-sm text-gray-700">
                      In Vivo
                    </label>
                  </div>

                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id={`pre_clinical_${actualIndex}`}
                      checked={study.pre_clinical}
                      onChange={(e) => updateStudy(actualIndex, 'pre_clinical', e.target.checked)}
                      className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                    />
                    <label htmlFor={`pre_clinical_${actualIndex}`} className="ml-2 text-sm text-gray-700">
                      Pré-clínico
                    </label>
                  </div>

                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id={`clinical_${actualIndex}`}
                      checked={study.clinical}
                      onChange={(e) => updateStudy(actualIndex, 'clinical', e.target.checked)}
                      className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                    />
                    <label htmlFor={`clinical_${actualIndex}`} className="ml-2 text-sm text-gray-700">
                      Clínico
                    </label>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4 mt-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Parte da Planta
                    </label>
                    <input
                      type="text"
                      value={study.plant_part}
                      onChange={(e) => updateStudy(actualIndex, 'plant_part', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Tipo de Extrato
                    </label>
                    <input
                      type="text"
                      value={study.extract_type}
                      onChange={(e) => updateStudy(actualIndex, 'extract_type', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Observações
                  </label>
                  <textarea
                    value={study.observations}
                    onChange={(e) => updateStudy(actualIndex, 'observations', e.target.value)}
                    rows={2}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
              </div>
            );
            })}
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={onCancel}
              className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 flex items-center space-x-2"
            >
              <X className="h-4 w-4" />
              <span>Cancelar</span>
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 flex items-center space-x-2"
            >
              {loading ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
              ) : (
                <Save className="h-4 w-4" />
              )}
              <span>{loading ? 'Salvando...' : 'Salvar'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PlantForm;