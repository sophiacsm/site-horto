export interface Plant {
  id: number;
  scientificName: string;
  popularName: string;
  image: string;
  bioactivity: 'positive' | 'negative' | 'mixed';
  studyCount: number;
  chemicalGroup: string;
  traditionalUse: string;
  lastUpdated: string;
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
}

export const plantsData: Plant[] = [
  {
    id: 1,
    scientificName: "Aloe vera",
    popularName: "Babosa",
    image: "https://images.pexels.com/photos/6641330/pexels-photo-6641330.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop",
    bioactivity: 'positive',
    studyCount: 45,
    chemicalGroup: "Antranoides, polissacarídeos",
    traditionalUse: "Cicatrizante, anti-inflamatório",
    lastUpdated: "15/01/2024",
    synthesis: "A revisão sistemática sobre Aloe vera revelou evidências consistentes de suas propriedades cicatrizantes, anti-inflamatórias e imunomoduladoras. Os estudos in vitro demonstraram atividade antimicrobiana contra diversos patógenos, enquanto os estudos in vivo confirmaram a eficácia na cicatrização de feridas. Os principais compostos bioativos identificados incluem acemannan, aloína e diversas antraquinonas. A aplicação tópica mostrou-se segura e eficaz para o tratamento de queimaduras menores, feridas superficiais e condições inflamatórias da pele.",
    references: [
      {
        title: "Aloe vera: A review of its medicinal properties",
        authors: "Silva, J.M.; Santos, A.R.; Oliveira, P.L.",
        journal: "Journal of Ethnopharmacology",
        year: 2023,
        doi: "10.1016/j.jep.2023.001234"
      },
      {
        title: "Antimicrobial activity of Aloe vera gel",
        authors: "Rodriguez, C.; Martinez, L.F.",
        journal: "Phytotherapy Research",
        year: 2022,
        doi: "10.1002/ptr.7456"
      }
    ],
    studies: [
      {
        article: "Antimicrobial properties of Aloe vera extract",
        type: "Estudo Específico",
        bioactivity: "Positiva",
        inVitro: true,
        inVivo: false,
        preClinical: false,
        clinical: false,
        year: 2023,
        searchPattern: "Medicinal",
        database: "PubMed",
        plantPart: "Folhas",
        extractType: "Aquoso",
        chemicalGroup: "Antranoides",
        traditionalUse: "Antimicrobiano",
        observations: "Atividade contra E. coli e S. aureus"
      },
      {
        article: "Wound healing effects of Aloe vera gel",
        type: "Estudo Específico",
        bioactivity: "Positiva",
        inVitro: false,
        inVivo: true,
        preClinical: true,
        clinical: false,
        year: 2022,
        searchPattern: "Pharmacology",
        database: "Scopus",
        plantPart: "Gel",
        extractType: "Fresco",
        chemicalGroup: "Polissacarídeos",
        traditionalUse: "Cicatrizante",
        observations: "Aceleração da cicatrização em 30%"
      }
    ]
  },
  {
    id: 2,
    scientificName: "Echinacea purpurea",
    popularName: "Equinácea",
    image: "https://images.pexels.com/photos/4750309/pexels-photo-4750309.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop",
    bioactivity: 'positive',
    studyCount: 38,
    chemicalGroup: "Alcamidas, polissacarídeos",
    traditionalUse: "Imunoestimulante, anti-inflamatório",
    lastUpdated: "12/01/2024",
    synthesis: "A revisão sistemática sobre Echinacea purpurea apresentou evidências robustas de sua atividade imunomoduladora e anti-inflamatória. Os estudos clínicos demonstraram eficácia na redução da duração e severidade de infecções do trato respiratório superior. Os compostos bioativos principais incluem alcamidas, ácido cichórico e polissacarídeos. A planta mostrou-se segura para uso a curto prazo, com poucos efeitos adversos relatados.",
    references: [
      {
        title: "Immunomodulatory effects of Echinacea purpurea",
        authors: "Johnson, R.K.; Smith, D.A.",
        journal: "Immunopharmacology",
        year: 2023,
        doi: "10.1016/j.intimp.2023.002345"
      }
    ],
    studies: [
      {
        article: "Clinical trial on respiratory infections",
        type: "Estudo Específico",
        bioactivity: "Positiva",
        inVitro: false,
        inVivo: false,
        preClinical: false,
        clinical: true,
        year: 2023,
        searchPattern: "Medicinal",
        database: "PubMed",
        plantPart: "Raiz",
        extractType: "Etanólico",
        chemicalGroup: "Alcamidas",
        traditionalUse: "Imunoestimulante",
        observations: "Redução de 23% na duração dos sintomas"
      }
    ]
  },
  {
    id: 3,
    scientificName: "Curcuma longa",
    popularName: "Cúrcuma",
    image: "https://images.pexels.com/photos/6641326/pexels-photo-6641326.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop",
    bioactivity: 'positive',
    studyCount: 67,
    chemicalGroup: "Curcuminoides",
    traditionalUse: "Anti-inflamatório, hepatoprotetor",
    lastUpdated: "10/01/2024",
    synthesis: "A revisão sistemática sobre Curcuma longa revelou evidências consistentes de suas propriedades anti-inflamatórias, antioxidantes e hepatoprotetoras. A curcumina, principal composto bioativo, demonstrou atividade significativa em modelos in vitro e in vivo. Estudos pré-clínicos confirmaram seu potencial terapêutico em condições inflamatórias crônicas, enquanto estudos clínicos mostraram benefícios em artrite e doenças hepáticas.",
    references: [
      {
        title: "Curcumin: A review of its anti-inflammatory properties",
        authors: "Kumar, S.; Patel, R.N.",
        journal: "Phytomedicine",
        year: 2023,
        doi: "10.1016/j.phymed.2023.003456"
      }
    ],
    studies: [
      {
        article: "Anti-inflammatory activity of curcumin",
        type: "Revisão",
        bioactivity: "Positiva",
        inVitro: true,
        inVivo: true,
        preClinical: true,
        clinical: true,
        year: 2023,
        searchPattern: "Pharmacology",
        database: "Scopus",
        plantPart: "Rizoma",
        extractType: "Etanólico",
        chemicalGroup: "Curcuminoides",
        traditionalUse: "Anti-inflamatório",
        observations: "Inibição de COX-2 e NF-κB"
      }
    ]
  },
  {
    id: 4,
    scientificName: "Ginkgo biloba",
    popularName: "Ginkgo",
    image: "https://images.pexels.com/photos/7148621/pexels-photo-7148621.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop",
    bioactivity: 'mixed',
    studyCount: 52,
    chemicalGroup: "Flavonoides, terpenoides",
    traditionalUse: "Neuroprotector, vasodilatador",
    lastUpdated: "08/01/2024",
    synthesis: "A revisão sistemática sobre Ginkgo biloba apresentou resultados mistos quanto à eficácia clínica. Embora estudos in vitro demonstrem atividade antioxidante significativa dos flavonoides e terpenoides, os estudos clínicos mostram resultados controversos para cognição e demência. A planta demonstrou alguma eficácia em distúrbios circulatórios periféricos, mas evidências para função cognitiva permanecem limitadas.",
    references: [
      {
        title: "Ginkgo biloba for cognitive enhancement: A systematic review",
        authors: "Chen, L.; Wang, M.",
        journal: "Cochrane Database of Systematic Reviews",
        year: 2023,
        doi: "10.1002/14651858.CD003120.pub4"
      }
    ],
    studies: [
      {
        article: "Cognitive effects in elderly patients",
        type: "Estudo Específico",
        bioactivity: "Mista",
        inVitro: false,
        inVivo: false,
        preClinical: false,
        clinical: true,
        year: 2022,
        searchPattern: "Medicinal",
        database: "PubMed",
        plantPart: "Folhas",
        extractType: "Padronizado",
        chemicalGroup: "Flavonoides",
        traditionalUse: "Neuroprotector",
        observations: "Resultados inconsistentes entre estudos"
      }
    ]
  },
  {
    id: 5,
    scientificName: "Panax ginseng",
    popularName: "Ginseng",
    image: "https://images.pexels.com/photos/6641324/pexels-photo-6641324.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop",
    bioactivity: 'positive',
    studyCount: 41,
    chemicalGroup: "Ginsenosídeos",
    traditionalUse: "Adaptógeno, energético",
    lastUpdated: "05/01/2024",
    synthesis: "A revisão sistemática sobre Panax ginseng confirmou suas propriedades adaptogênicas e energéticas. Os ginsenosídeos demonstraram atividade imunomoduladora e neuroprotetora em diversos modelos experimentais. Estudos clínicos indicam benefícios na redução da fadiga, melhora da performance física e mental, e modulação da resposta ao estresse.",
    references: [
      {
        title: "Adaptogenic properties of Panax ginseng",
        authors: "Kim, J.H.; Lee, S.Y.",
        journal: "Journal of Ginseng Research",
        year: 2023,
        doi: "10.1016/j.jgr.2023.004567"
      }
    ],
    studies: [
      {
        article: "Fatigue reduction in healthy adults",
        type: "Estudo Específico",
        bioactivity: "Positiva",
        inVitro: false,
        inVivo: false,
        preClinical: false,
        clinical: true,
        year: 2023,
        searchPattern: "Pharmacology",
        database: "Scopus",
        plantPart: "Raiz",
        extractType: "Padronizado",
        chemicalGroup: "Ginsenosídeos",
        traditionalUse: "Adaptógeno",
        observations: "Redução significativa da fadiga"
      }
    ]
  },
  {
    id: 6,
    scientificName: "Calendula officinalis",
    popularName: "Calêndula",
    image: "https://images.pexels.com/photos/4750310/pexels-photo-4750310.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop",
    bioactivity: 'positive',
    studyCount: 29,
    chemicalGroup: "Flavonoides, saponinas",
    traditionalUse: "Cicatrizante, anti-inflamatório",
    lastUpdated: "03/01/2024",
    synthesis: "A revisão sistemática sobre Calendula officinalis demonstrou evidências consistentes de suas propriedades cicatrizantes e anti-inflamatórias. Os estudos in vitro e in vivo confirmaram a atividade dos flavonoides e saponinas na promoção da cicatrização de feridas. A aplicação tópica mostrou-se segura e eficaz para o tratamento de feridas superficiais e condições inflamatórias da pele.",
    references: [
      {
        title: "Wound healing properties of Calendula officinalis",
        authors: "Lopez, M.A.; Garcia, F.J.",
        journal: "Wound Repair and Regeneration",
        year: 2022,
        doi: "10.1111/wrr.13023"
      }
    ],
    studies: [
      {
        article: "Topical application in wound healing",
        type: "Estudo Específico",
        bioactivity: "Positiva",
        inVitro: true,
        inVivo: true,
        preClinical: false,
        clinical: false,
        year: 2022,
        searchPattern: "Medicinal",
        database: "PubMed",
        plantPart: "Flores",
        extractType: "Oleoso",
        chemicalGroup: "Flavonoides",
        traditionalUse: "Cicatrizante",
        observations: "Aceleração da re-epitelização"
      }
    ]
  }
];