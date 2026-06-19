import { Service, Differential, StructureItem, Review, InstagramPost, FAQItem } from './types';

export const SERVICES: Service[] = [
  {
    id: 'consultas',
    title: 'Consultas Gerais & Especializadas',
    description: 'Atendimento clínico atencioso, detalhado e humanizado para avaliar de perto a saúde geral do seu pet.',
    iconName: 'Stethoscope',
    color: 'blue',
    features: ['Avaliação completa de rotina', 'Pediatria e geriatria veterinária', 'Encaminhamento para especialidades', 'Acompanhamento preventivo']
  },
  {
    id: 'vacinas',
    title: 'Vacinação & Imunização',
    description: 'Protocolo vacinal completo com as melhores vacinas importadas do mercado para manter viroses longe.',
    iconName: 'ShieldPlus',
    color: 'mint',
    features: ['Vacinas v10 / v8 para cães', 'Vacina quádrupla e quíntupla felina', 'Antirrábica de alta qualidade', 'Controle personalizado de datas']
  },
  {
    id: 'cirurgias',
    title: 'Cirurgia Geral & Castração',
    description: 'Centro cirúrgico avançado equipado com anestesia inalatória e monitoramento multiparamétrico contínuo.',
    iconName: 'HeartPulse',
    color: 'orange',
    features: ['Castração preventiva (cães e gatos)', 'Cirurgias de tecidos moles', 'Equipe cirúrgica experiente', 'Recuperação pós-cirúrgica assistida']
  },
  {
    id: 'exames',
    title: 'Exames Laboratoriais & Imagem',
    description: 'Diagnósticos precisos e ágeis obtidos de maneira indolor, garantindo um direcionamento terapêutico correto.',
    iconName: 'Activity',
    color: 'yellow',
    features: ['Exames de sangue completos', 'Ultrassonografia de última geração', 'Raio-X digital especializado', 'Análise rápida de resultados']
  }
];

export const DIFFERENTIALS: Differential[] = [
  {
    id: 'pos-graduados',
    value: '100%',
    label: 'Veterinários Pós-Graduados',
    iconName: 'Award',
    description: 'Nossa equipe é composta por especialistas dedicados em constantes congressos e pós-graduações.'
  },
  {
    id: 'humanizado',
    value: 'Humanizado',
    label: 'Atendimento com Afeto',
    iconName: 'Heart',
    description: 'Protocolos de acolhimento sem pressa, priorizando o menor estresse possível para o cão ou gato.'
  },
  {
    id: 'moderno',
    value: 'Modernidade',
    label: 'Equipamentos de Ponta',
    iconName: 'Sparkles',
    description: 'Garantimos exames mais rápidos e precisos com analisadores de diagnóstico de última linha.'
  },
  {
    id: 'completo',
    value: 'Completo',
    label: 'Centro Cirúrgico Próprio',
    iconName: 'Building',
    description: 'Infraestrutura interna completa para garantir tomadas de decisão rápidas e seguras em urgências.'
  }
];

export const STRUCTURE_ITEMS: StructureItem[] = [
  {
    id: 'consultorio',
    title: 'Consultórios Climatizados e Separados',
    description: 'Para evitar o estresse dos felinos, contamos com salas de atendimento dedicadas exclusivamente para gatos e exclusivamente para cães.',
    imageUrl: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=800&q=80',
    badge: 'Acolhimento'
  },
  {
    id: 'centro-cirurgico',
    title: 'Centro Cirúrgico de Alta Tecnologia',
    description: 'Equipado com anestesia inalatória, oxímetro de pulso, monitores multiparamétricos e foco cirúrgico de LED de nível hospitalar.',
    imageUrl: 'https://images.unsplash.com/photo-1579684389782-64d84b5e901a?auto=format&fit=crop&w=800&q=80',
    badge: 'Segurança'
  },
  {
    id: 'internacao',
    title: 'Ala de Internação Monitorada',
    description: 'Boxes amplos, térmicos e constantemente higienizados, monitorados 24 horas por enfermeiros veterinários apaixonados por bichinhos.',
    imageUrl: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80',
    badge: 'Cuidado Contínuo'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: 'Mariana Silva',
    petName: 'Mel',
    petType: 'dog',
    rating: 5,
    comment: 'Atendimento maravilhoso! A equipe tratou a Mel com tanto carinho que ela nem percebeu que tomou vacina. O espaço é extremamente limpo e acolhedor!',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    date: 'Há 2 semanas'
  },
  {
    id: 'rev-2',
    name: 'Guilherme Santos',
    petName: 'Mingau',
    petType: 'cat',
    rating: 5,
    comment: 'Amei o consultório exclusivo para felinos! O Mingau costuma ficar hiper estressado em veterinário, mas aqui ele ficou super calmo e brincalhão.',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    date: 'Há 1 mês'
  },
  {
    id: 'rev-3',
    name: 'Carolina Pinho',
    petName: 'Pipoca',
    petType: 'dog',
    rating: 5,
    comment: 'Uso sempre o serviço de Táxi Dog para o banho e tosa do Pipoca. O transporte é super seguro e higienizado, o atendimento é excelente e o preço super justo!',
    avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80',
    date: 'Há 3 dias'
  }
];

export const INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: 'post-1',
    imageUrl: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=600&q=80',
    likes: 184,
    comments: 12,
    caption: 'Dicas de ouro sobre as principais vacinas do seu filhote! Sabia que a V10 protege contra 10 patologias graves? 🌟🐶 #dicaVet #riograndedaserra',
    date: 'Há 1 dia'
  },
  {
    id: 'post-2',
    imageUrl: 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=600&q=80',
    likes: 245,
    comments: 21,
    caption: 'Mingau prontinho após seu banho terapêutico relaxante! Olha essa carinha de quem sabe que é o mais lindo do mundo! 🐱🐾 #tosaCat #gatinhos',
    date: 'Há 3 dias'
  },
  {
    id: 'post-3',
    imageUrl: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=600&q=80',
    likes: 312,
    comments: 18,
    caption: 'Como funciona nosso Táxi Dog de Rio Grande da Serra? Conforto térmico, segurança extrema e acompanhamento por tutores de confiança! 🚕🚐 #taxidog',
    date: 'Há 5 dias'
  },
  {
    id: 'post-4',
    imageUrl: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=600&q=80',
    likes: 423,
    comments: 45,
    caption: 'Mais um dia salvando vidas e trazendo felicidade para famílias! Nossa missão é amar e curar os focinhos de amor. ❤️🐶🐱 #veterinariaHumanizada #amorPet',
    date: 'Há 1 semana'
  },
  {
    id: 'post-5',
    imageUrl: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=600&q=80',
    likes: 198,
    comments: 9,
    caption: 'Check-up felino em dia é sinônimo de vida longa! Gatos costumam disfarçar sintomas, por isso visitas ao vet são ricas em prevenção. 🩺🐈 #cuidadosGatos',
    date: 'Há 1 semana'
  },
  {
    id: 'post-6',
    imageUrl: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=600&q=80',
    likes: 389,
    comments: 32,
    caption: 'Quem mais tem uma dupla dinâmica assim em casa? Compartilhe com a gente a pose mais engraçada dos seus pets nos comentários! 👇🐾 #vetlife',
    date: 'Há 2 semanas'
  }
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'Qual o horário de atendimento da clínica?',
    answer: 'Funcionamos de segunda a sexta-feira das 08:00 às 20:00, e aos sábados das 08:00 às 16:00. Também disponibilizamos canais de plantão telefônico para agendamento de consultas.'
  },
  {
    id: 'faq-2',
    question: 'Como faço para agendar uma consulta?',
    answer: 'O agendamento pode de ser feito de maneira supersimples clicando no nosso botão do WhatsApp ou preenchendo o formulário diretamente nesta página. Retornamos em poucos minutos!'
  },
  {
    id: 'faq-3',
    question: 'Vocês atendem por ordem de chegada ou horário agendado?',
    answer: 'Trabalhamos preferencialmente com horário agendado para minimizar o tempo de espera e o estresse dos pets. Casos de urgência e emergência veterinária óbvia têm prioridade imediata de triagem médica.'
  },
  {
    id: 'faq-4',
    question: 'Como funciona o serviço de Táxi Dog?',
    answer: 'Buscamos o seu pet com segurança no conforto de sua casa em Rio Grande da Serra e regiões próximas, levamos para a consulta ou banho e tosa, e o devolvemos cheiroso e feliz. Nossos veículos contam com caixas de transporte climatizadas e higienizadas após cada viagem.'
  },
  {
    id: 'faq-5',
    question: 'Quais vacinas meu filhote deve tomar?',
    answer: 'Para filhotes de cães, recomendamos o protocolo da vacina múltipla (V8 ou V10 - 3 doses) e a vacina de Raiva. Opcionalmente, vacinas contra a Gripe Canina e Giardíase. Para gatinhos, o esquema principal inclui a Quádrupla ou Quíntupla (V4/V5) e a Antirrábica.'
  },
  {
    id: 'faq-6',
    question: 'Vocês realizam cirurgias e exames na própria clínica?',
    answer: 'Sim! Dispomos de um centro cirúrgico completo interno com anestesia inalatória avançada, salas de recuperação especializadas e aparelhos para exames de imagem e exames laboratoriais rápidos, poupando deslocamentos desnecessários e reduzindo o estresse do pet.'
  }
];
