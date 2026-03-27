import React from 'react';
import { Leaf, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <Leaf className="h-8 w-8 text-green-400" />
              <div>
                <h3 className="text-lg font-semibold">Horto Medicinal</h3>
                <p className="text-gray-400 text-sm">Jardim Botânico de Juiz de Fora</p>
              </div>
            </div>
            <p className="text-gray-300 mb-4 leading-relaxed">
              Este projeto apresenta uma revisão sistemática da literatura científica sobre plantas medicinais 
              presentes no horto, visando contribuir para a educação, pesquisa e extensão na área de plantas medicinais.
            </p>
            <p className="text-gray-400 text-sm">
              Desenvolvido com base em pesquisas realizadas no Portal de Periódicos da CAPES, 
              utilizando as bases de dados PubMed e Scopus.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Navegação</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#inicio" className="hover:text-green-400 transition-colors">Início</a></li>
              <li><a href="#plantas" className="hover:text-green-400 transition-colors">Plantas</a></li>
              <li><a href="#sobre" className="hover:text-green-400 transition-colors">Sobre</a></li>
              <li><a href="#metodologia" className="hover:text-green-400 transition-colors">Metodologia</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Contato</h4>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-green-400" />
                <span className="text-sm">Jardim Botânico de Juiz de Fora</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-green-400" />
                <span className="text-sm">contato@jb.ufjf.br</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-green-400" />
                <span className="text-sm">(32) 3229-3200</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Jardim Botânico de Juiz de Fora. Todos os direitos reservados.</p>
          <p className="mt-2 text-sm">
            Projeto de revisão sistemática desenvolvido para fins educacionais e científicos.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;