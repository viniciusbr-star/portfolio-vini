// ─────────────────────────────────────────────────────────────
// Todas as informações do site ficam neste arquivo.
// Para trocar um texto, uma foto ou um link, edite aqui.
// Itens com "pendente: true" são espaços para você preencher:
// eles aparecem em itálico no site. Depois de preencher, apague
// o "pendente: true".
// ─────────────────────────────────────────────────────────────
import foto from '../assets/vinicius.jpg'
import gamejam1 from '../assets/projetos/gamejam-1.jpg'
import gamejam2 from '../assets/projetos/gamejam-2.jpg'
import gamejam3 from '../assets/projetos/gamejam-3.jpg'
import gamejamMobile from '../assets/projetos/gamejam-mobile.jpg'
import sped1 from '../assets/projetos/sped-1.jpg'
import sped2 from '../assets/projetos/sped-2.jpg'
import sped3 from '../assets/projetos/sped-3.jpg'
import spedMobile from '../assets/projetos/sped-mobile.jpg'
import ongCapa from '../assets/projetos/ong-capa.jpg'
import ongLogin from '../assets/projetos/ong-login.jpg'
import ongPainel from '../assets/projetos/ong-painel.jpg'
import reciclaCapa from '../assets/projetos/recicla-capa.jpg'
import reciclaInicio from '../assets/projetos/recicla-inicio.jpg'
import reciclaMapa from '../assets/projetos/recicla-mapa.jpg'

export const perfil = {
  nome: 'Vinicius de Oliveira Silva',
  nomeCurto: 'Vinicius Silva',
  cidade: 'Osvaldo Cruz · SP',
  foto,
  fotoAlt:
    'Vinicius de camiseta azul e óculos espelhados, com a mão no rosto, em frente a uma tela de proteção',
  apresentacao:
    'Resido em Osvaldo Cruz, no interior do estado de São Paulo, e busco resolver problemas por meio do ambiente digital.',
  destaques: [
    { rotulo: 'Base', valor: 'Osvaldo Cruz · SP' },
    { rotulo: 'Atuação', valor: 'TI em escritório de contabilidade' },
    { rotulo: 'Foco', valor: 'Web e automação' },
  ],
}

export const menu = [
  { rotulo: 'Projetos', href: '#projetos' },
  { rotulo: 'Sobre mim', href: '#sobre' },
  { rotulo: 'Competências', href: '#competencias' },
  { rotulo: 'Contato', href: '#contato' },
]

export const projetos = [
  {
    id: 'gamejam',
    titulo: 'Landing Page para Evento',
    tipo: 'Evento de jogos',
    descricao:
      'Página dedicada a um evento de jogos, estruturado como uma imersão de 48 horas dividida em diversas etapas.',
    atuacao:
      'Desenvolvimento da landing page, com o objetivo de proporcionar aos interessados um processo de inscrição simples e prático.',
    tecnologias: ['React', 'Vite', 'Tailwind', 'ESLint', 'Canvas', 'WebGL'],
    imagem: gamejam1,
    imagemAlt: 'Tela inicial do site GameJam OC 48h, com fundo escuro e botão de inscrição',
    site: 'https://lp-gamejam-vini.vercel.app/',
    codigo: 'https://github.com/viniciusbr-star/lp_gamejam_vini',
  },
  {
    id: 'sped',
    titulo: 'Site para Escritório de Contabilidade',
    tipo: 'Site institucional',
    descricao:
      'Site com diversas funcionalidades, estruturado para o escritório de contabilidade no qual atuo como integrante da área de TI.',
    atuacao:
      'Identificação de um problema e desenvolvimento de uma solução para atendê-lo.',
    tecnologias: ['HTML', 'CSS', 'JavaScript'],
    imagem: sped1,
    imagemAlt: 'Tela inicial do site da SPED Escritório de Contabilidade',
    site: 'https://sped-contabilidade.netlify.app/',
    codigo: 'https://github.com/viniciusbr-star/sped-contabilidade',
  },
  {
    id: 'ongconnect',
    titulo: 'OngConnect',
    tipo: 'Aplicativo mobile',
    descricao:
      'Aplicativo voltado à busca de ONGs, que aproxima voluntários de causas disponíveis.',
    atuacao: 'Desenvolvimento completo do aplicativo.',
    tecnologias: ['React Native', 'Expo', 'TypeScript', 'Expo Router', 'React Navigation'],
    imagem: ongCapa,
    imagemAlt: 'Telas de login e painel do voluntário do aplicativo OngConnect',
    site: 'https://ongconnect.netlify.app/',
    codigo: 'https://github.com/viniciusbr-star/ong-connect',
  },
  {
    id: 'reciclaspot',
    titulo: 'ReciclaSpot',
    tipo: 'Aplicativo mobile',
    descricao:
      'Aplicativo voltado à localização de pontos de coleta, que facilita o descarte correto de resíduos.',
    atuacao: 'Desenvolvimento completo do aplicativo.',
    tecnologias: ['React Native', 'Expo', 'TypeScript', 'React Navigation', 'React Native Maps', 'Leaflet'],
    imagem: reciclaCapa,
    imagemAlt: 'Telas inicial, de busca e de mapa do aplicativo ReciclaSpot',
    site: 'https://reciclaspot.netlify.app/',
    codigo: 'https://github.com/viniciusbr-star/reciclaspot',
  },
  // ── NOVO PROJETO: copie o bloco abaixo, tire as "//" e preencha ──
  // A grade e o contador de projetos se ajustam sozinhos.
  // {
  //   id: 'meu-projeto', // único, sem espaços nem acentos
  //   titulo: 'Nome do projeto',
  //   tipo: 'Categoria',
  //   descricao: 'O que é o projeto.',
  //   atuacao: 'O que você fez.',
  //   tecnologias: ['React'], // deixe [] se não quiser mostrar
  //   imagem: meuProjeto, // importe a imagem no topo do arquivo
  //   imagemAlt: 'Descrição da imagem',
  //   site: 'https://...', // deixe '' para esconder o botão
  //   codigo: 'https://github.com/...',
  // },
]

// Cartões da roda 3D, na ordem em que aparecem.
// "projeto" indica para qual projeto o cartão leva (é o "id" dele).
// Para um projeto novo aparecer na roda, adicione uma linha como:
// { projeto: 'meu-projeto', imagem: meuProjeto },
export const roda = [
  { projeto: 'gamejam', imagem: gamejam1 },
  { projeto: 'sped', imagem: spedMobile, formato: 'retrato' },
  { projeto: 'sped', imagem: sped1 },
  { projeto: 'ongconnect', imagem: ongPainel, formato: 'retrato' },
  { projeto: 'gamejam', imagem: gamejam2 },
  { texto: 'React', cor: 'menta', formato: 'quadrado' },
  { projeto: 'sped', imagem: sped3 },
  { projeto: 'gamejam', imagem: gamejamMobile, formato: 'retrato' },
  { projeto: 'sped', imagem: sped2 },
  { desenho: true, cor: 'preto', formato: 'quadrado' },
  { projeto: 'gamejam', imagem: gamejam3 },
  { projeto: 'reciclaspot', imagem: reciclaMapa, formato: 'retrato' },
  { projeto: 'ongconnect', imagem: ongLogin, formato: 'retrato' },
  { texto: 'C++', cor: 'azul', formato: 'quadrado' },
  { projeto: 'reciclaspot', imagem: reciclaInicio, formato: 'retrato' },
]

export const sobre = {
  paragrafos: [
    'Tenho interesse na resolução de problemas por meio do ambiente digital, buscando propor soluções tecnológicas e automatizadas.',
    'Desenvolvi diversos projetos, entre eles um aplicativo de tarefas para o SESI, com possibilidade de instalação em dispositivos móveis.',
  ],
  // Campos do crachá
  cracha: [
    { rotulo: 'Base', valor: 'Osvaldo Cruz · SP' },
    { rotulo: 'Área', valor: 'TI e desenvolvimento web' },
    { rotulo: 'Stack', valor: 'React Native · Tailwind · C++' },
    { rotulo: 'Idade', valor: '17 anos' },
    { rotulo: 'Hobby', valor: 'Praticar esportes' },
  ],
  trajetoria: [
    {
      grupo: 'Carreira',
      itens: [
        {
          periodo: 'Ago 2026',
          titulo: 'Escritório de Contabilidade',
          detalhe: 'Integrante da área de TI',
        },
      ],
    },
    {
      grupo: 'Formação',
      itens: [
        {
          periodo: '2025–2026',
          titulo: 'SENAI',
          detalhe: 'Desenvolvimento de Sistemas',
        },
      ],
    },
    {
      grupo: 'Marcos',
      itens: [
        {
          periodo: 'Ago 2025',
          titulo: 'Hackathon',
          detalhe: '2º lugar',
        },
      ],
    },
  ],
}

export const competencias = [
  { area: 'Fundamentos web', itens: ['HTML', 'CSS', 'JavaScript'] },
  { area: 'Bibliotecas e estilização', itens: ['React Native', 'Tailwind'] },
  { area: 'Ferramentas e gráficos', itens: ['Vite', 'Canvas 2D'] },
  { area: 'Linguagens', itens: ['C++'] },
]

export const contato = {
  email: 'vinicius.o.silva15@aluno.senai.br',
  github: { usuario: 'viniciusbr-star', url: 'https://github.com/viniciusbr-star' },
  linkedin: { usuario: 'Vinicius de Oliveira Silva', url: 'https://www.linkedin.com/in/vin%C3%ADcius-de-oliveira-silva-33586235b/' },
}
