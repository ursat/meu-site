// Dados centrais da empresa. Edite aqui — todas as páginas, o SEO e o schema
// (JSON-LD) leem deste arquivo. Itens marcados com TODO são provisórios.

export const site = {
  name: 'Ursat Telecom',
  legalName: 'Ursat Telecom', // TODO: razão social
  tagline: 'Automação, controle de acesso e segurança eletrônica',
  description:
    'A Ursat Telecom projeta, instala e mantém sistemas de automação, controle de acesso, CFTV, alarmes e redes para residências, condomínios e empresas.',
  url: 'https://www.ursat.com.br',
  locale: 'pt_BR',
  foundingYear: '2010', // TODO: ano de fundação
  cnpj: '00.000.000/0000-00', // TODO

  contact: {
    phone: '+55 00 0000-0000', // TODO
    phoneHref: '+550000000000', // TODO: só dígitos, com +55
    whatsapp: '5500000000000', // TODO: só dígitos, com 55
    email: 'contato@ursat.com.br', // TODO: confirmar
  },

  address: {
    street: 'Rua Exemplo, 123', // TODO
    district: 'Centro', // TODO
    city: 'Sua Cidade', // TODO
    state: 'UF', // TODO
    postalCode: '00000-000', // TODO
    country: 'BR',
    geo: { lat: -23.55052, lng: -46.633308 }, // TODO
  },

  areaServed: ['Sua Cidade', 'Região Metropolitana'], // TODO

  hours: [
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '18:00', label: 'Segunda a sexta, 8h às 18h' },
    { days: ['Saturday'], opens: '08:00', closes: '12:00', label: 'Sábado, 8h às 12h' },
  ],

  social: {
    instagram: '', // TODO: URL completa
    facebook: '',
    linkedin: '',
  },
} as const;

export const nav = [
  { href: '/', label: 'Início' },
  { href: '/sobre', label: 'Sobre' },
  { href: '/servicos', label: 'Serviços' },
  { href: '/contato', label: 'Contato' },
] as const;

export type Service = {
  id: string;
  icon: 'home' | 'key' | 'camera' | 'shield' | 'network' | 'wrench';
  title: string;
  short: string;
  description: string;
  items: string[];
};

export const services: Service[] = [
  {
    id: 'automacao',
    icon: 'home',
    title: 'Automação',
    short: 'Portões, iluminação, climatização e cenas inteligentes controladas pelo celular.',
    description:
      'Integramos portões, iluminação, cortinas, climatização e áudio em um único sistema, com controle por aplicativo, voz e agendamentos. Projetos residenciais, prediais e comerciais.',
    items: [
      'Automação de portões basculantes, deslizantes e pivotantes',
      'Iluminação e cenas inteligentes',
      'Integração com Alexa e Google Assistente',
      'Automação predial e de áreas comuns',
    ],
  },
  {
    id: 'controle-de-acesso',
    icon: 'key',
    title: 'Controle de Acesso',
    short: 'Biometria, reconhecimento facial, tags e catracas com registro de cada entrada.',
    description:
      'Soluções para controlar quem entra, quando e por onde: leitores biométricos, reconhecimento facial, cartões e tags de proximidade, catracas e fechaduras eletroímã, com software de gestão e relatórios.',
    items: [
      'Reconhecimento facial e biometria',
      'Tags, cartões RFID e QR Code para visitantes',
      'Catracas, cancelas e fechaduras eletromagnéticas',
      'Interfonia e videoporteiro IP',
    ],
  },
  {
    id: 'cftv',
    icon: 'camera',
    title: 'CFTV e Monitoramento',
    short: 'Câmeras IP em alta resolução com acesso remoto e gravação inteligente.',
    description:
      'Projetamos sistemas de videomonitoramento com câmeras IP e analógicas HD, gravadores NVR/DVR, visão noturna e análise de vídeo, com acesso pelo celular de qualquer lugar.',
    items: [
      'Câmeras IP, Full HD e 4K',
      'Gravação em NVR/DVR e nuvem',
      'Análise de vídeo: detecção de intrusão e leitura de placas',
      'Acesso remoto por aplicativo',
    ],
  },
  {
    id: 'alarmes',
    icon: 'shield',
    title: 'Alarmes e Cerca Elétrica',
    short: 'Proteção perimetral e alarmes monitorados com resposta rápida.',
    description:
      'Sistemas de alarme com sensores com e sem fio, cercas elétricas, concertinas e sensores perimetrais, com notificações em tempo real e integração ao CFTV.',
    items: [
      'Centrais de alarme monitoradas',
      'Sensores de presença, abertura e barreira infravermelha',
      'Cerca elétrica e concertina',
      'Notificações no celular em tempo real',
    ],
  },
  {
    id: 'redes',
    icon: 'network',
    title: 'Redes e Telecom',
    short: 'Cabeamento estruturado, fibra óptica e Wi‑Fi corporativo estável.',
    description:
      'A base de qualquer sistema de segurança é uma boa rede. Executamos cabeamento estruturado, fibra óptica, racks e Wi‑Fi de alta performance para residências, condomínios e empresas.',
    items: [
      'Cabeamento estruturado e certificação',
      'Fibra óptica e enlaces de rádio',
      'Wi‑Fi corporativo e mesh',
      'Organização de racks e infraestrutura',
    ],
  },
  {
    id: 'manutencao',
    icon: 'wrench',
    title: 'Manutenção e Suporte',
    short: 'Contratos de manutenção preventiva e corretiva com atendimento ágil.',
    description:
      'Mantemos seus sistemas funcionando com contratos de manutenção preventiva e corretiva, suporte técnico e atualização de equipamentos — inclusive de instalações feitas por terceiros.',
    items: [
      'Manutenção preventiva programada',
      'Atendimento corretivo emergencial',
      'Contratos para condomínios e empresas',
      'Modernização de sistemas existentes',
    ],
  },
];

export const faqs = [
  {
    q: 'A Ursat Telecom atende residências ou só empresas?',
    a: 'Atendemos residências, condomínios, comércios e indústrias. Cada projeto é dimensionado conforme o local e a necessidade do cliente.',
  },
  {
    q: 'Vocês fazem visita técnica para orçamento?',
    a: 'Sim. Fazemos uma visita técnica para avaliar o local e entregar um orçamento detalhado, sem compromisso.',
  },
  {
    q: 'Consigo acessar as câmeras e o controle de acesso pelo celular?',
    a: 'Sim. Os sistemas que instalamos permitem visualização das câmeras, abertura de portões e consulta de registros de acesso por aplicativo.',
  },
  {
    q: 'Vocês fazem manutenção em sistemas instalados por outra empresa?',
    a: 'Sim. Avaliamos o sistema existente e oferecemos manutenção, correções e modernização dos equipamentos.',
  },
];

// TODO: substituir pelos números reais da empresa.
export const stats = [
  { value: '+500', label: 'projetos entregues' },
  { value: '+15', label: 'anos de experiência' },
  { value: '+80', label: 'condomínios atendidos' },
  { value: '24h', label: 'para retorno de chamados' },
];
