// Base de dados oficial do Hub de Desbloqueio & GoldHEN PS4 - Edson Junior (@edson_junior3)

const SITE_CONFIG = {
  creatorName: "Edson Junior",
  tiktokHandle: "@edson_junior3",
  tiktokUrl: "https://www.tiktok.com/@edson_junior3",
  subtitle: "Tutoriais explicativos, links diretos de hosts e vídeos passo a passo para tirar todas as suas dúvidas."
};

// 1. TUTORIAIS PRINCIPAIS (DESBLOQUEIO & GOLDHEN)
const MAIN_GUIDES = [
  {
    id: "desbloquear-ps4-navegador",
    category: "desbloqueio",
    title: "Como Desbloquear o PS4 pelo Navegador",
    badge: "Essencial",
    badgeType: "fire",
    icon: "fa-solid fa-globe",
    shortDesc: "Método direto pelo navegador de internet do PS4 através dos hosts online.",
    tiktokVideoUrl: "https://www.tiktok.com/@edson_junior3/video/7704200273719233800",
    writtenGuide: [
      {
        step: "Passo 1: Preparar o Navegador do PS4",
        text: "Abra o Navegador de Internet do PS4. Pressione OPTIONS no controle, vá em 'Configurações' e selecione 'Excluir Cookies' e 'Limpar Dados de Sites' para evitar telas travadas."
      },
      {
        step: "Passo 2: Digitar o Endereço do Host",
        text: "Na barra de URL, digite o link de um dos hosts estáveis. <a href='#hosts' class='inline-host-link'><i class='fa-solid fa-server'></i> Clique aqui para ver a Lista Completa de Hosts Recomendados</a>."
      },
      {
        step: "Passo 3: Salvar em Cache Offline",
        text: "A maioria dos hosts salvará automaticamente os arquivos no cache do console. Quando a mensagem indicar 100% em cache, você nem precisará de internet nas próximas vezes!"
      },
      {
        step: "Passo 4: Carregar o GoldHEN",
        text: "Clique no botão referente ao GoldHEN. Aguarde o exploit rodar até surgir a notificação dourada 'GoldHEN Loaded' no canto da tela."
      }
    ],
    importantTip: "Se o navegador der 'Memória do sistema insuficiente', apenas clique em OK e continue até carregar com sucesso."
  },
  {
    id: "configurar-goldhen-completo",
    category: "goldhen",
    title: "Como Configurar o GoldHEN Corretamente (Passo a Passo)",
    badge: "Configuração Oficial",
    badgeType: "gold",
    icon: "fa-solid fa-sliders",
    shortDesc: "Ajuste os menus vitais: Debug Settings, habilitar todas as opções, FTP, Package Installer e bloqueio de updates.",
    tiktokVideoUrl: "https://www.tiktok.com/@edson_junior3/video/7704492453633608966",
    writtenGuide: [
      {
        step: "Passo 1: Acessar o Menu GoldHEN",
        text: "Após rodar o exploit no navegador, suba até o topo do menu principal de 'Configurações' do PS4 e entre na opção 'GoldHEN'."
      },
      {
        step: "Passo 2: Ativar o Debug Settings (Essencial)",
        text: "Habilite a opção 'Enable Debug Settings'. Isso libera o menu de desenvolvedor no console, permitindo instalar jogos, gerenciar pacotes no Package Installer e acessar ferramentas avançadas."
      },
      {
        step: "Passo 3: Habilitar as Opções do GoldHEN",
        text: "Ative as funções primordiais: marque as duas caixinhas do 'FTP Server' para conexões via PC/celular,para injeção de payloads quando necessário."
      },
      {
        step: "Passo 4: Plugin Settings",
        text: "Da os updates em baixo e ative todas as"
      },
      {
        step: "Passo 5: Ativar o Cheat Menu e Plugins",
        text: "Em 'Cheat Settings', marque 'Enable Cheat Menu'. Durante qualquer jogo, basta segurar o botão SHARE para aplicar códigos, trapaças e patches de 60 FPS."
      }
    ],
    importantTip: "Com o Debug Settings ativado, você encontra a opção 'Package Installer' tanto no menu do GoldHEN quanto lá embaixo nas configurações do próprio PS4."
  }
];

// 2. SEÇÃO: COMO JOGAR ONLINE & CLOUD GAMING NO PS4 DESBLOQUEADO (PADRÃO CARDS COM VÍDEO + SANFONA)
const ONLINE_GUIDES = [
  // CARD 1: XEMOLINK (GTA 5 ONLINE)
  {
    id: "jogar-online-xemolink-gta5",
    title: "Como Jogar GTA 5 Online pelo Xemolink no PS4 Desbloqueado",
    badge: "GTA 5 Online",
    badgeType: "fire",
    icon: "fa-solid fa-gamepad",
    coverClass: "cover-art-xemolink",
    programName: "XeMoistiesGames (Xemolink)",
    tags: ["GTA 5 Online", "Xemolink", "Multiplayer LAN"],
    officialUrl: "https://xemoistiesgames.com/",
    shortDesc: "Configure o Xemolink no PC e PS4 para jogar GTA 5 Multiplayer com a comunidade com segurança e sem risco de ban da PSN.",
    tiktokVideoUrl: "https://www.tiktok.com/@edson_junior3/video/7712154297588354310", // Vídeo oficial do Edson Junior
    writtenGuide: [
      {
        step: "Passo 1: Baixar o XeMoHost no PC",
        text: "Acesse <a href='https://xemoistiesgames.com/' target='_blank' class='inline-host-link'>xemoistiesgames.com</a> e baixe o aplicativo para o seu computador."
      },
      {
        step: "Passo 2: Login com Discord",
        text: "Abra o site do Xemolink e conecte-se com sua conta Discord para autenticação."
      },
      {
        step: "Passo 3: Instalar o .pkg no PS4",
        text: "Baixe o arquivo .pkg do Xemolink, coloque no pendrive (exFAT) ou FTP e instale via Package Installer do GoldHEN."
      },
      {
        step: "Passo 4: Sincronizar Código e Jogar",
        text: "Abra o Xemolink no PS4, digite o código gerado no site e abra o GTA 5 no modo LAN/Online para jogar!"
      }
    ],
    importantTip: "Jogue conectado via cabo de rede ethernet para manter o menor ping possível e evitar desconexões."
  },

  // CARD 2: ELYSIUMNET
  {
    id: "jogar-online-elysiumnet",
    title: "Como Baixar e Configurar o ElysiumNet para Jogar Online",
    badge: "ElysiumNet Hub",
    badgeType: "gold",
    icon: "fa-solid fa-network-wired",
    coverClass: "cover-art-elysium",
    programName: "ElysiumNet (Oficial)",
    tags: ["ElysiumNet", "Multiplayer Geral", "Sem Ban"],
    officialUrl: "https://elysiumnet.live/",
    shortDesc: "Conecte seu PS4 desbloqueado a servidores comunitários de diversos jogos através da rede segura do ElysiumNet.",
    tiktokVideoUrl: "https://www.tiktok.com/@edson_junior3/video/7707105076225117448", // Vídeo oficial do Edson Junior
    writtenGuide: [
      {
        step: "Passo 1: Baixar o Cliente ElysiumNet",
        text: "Acesse o site <a href='https://elysiumnet.live/' target='_blank' class='inline-host-link'>elysiumnet.live</a> e baixe o aplicativo no PC para gerenciar salas."
      },
      {
        step: "Passo 2: Criar Conta de Jogador",
        text: "Abra o programa e crie seu perfil para ter acesso às salas de jogos brasileiras e internacionais."
      },
      {
        step: "Passo 3: Sincronizar na Mesma Rede",
        text: "Mantenha o PC e o PS4 na mesma rede local. O ElysiumNet detectará o console com GoldHEN automaticamente."
      },
      {
        step: "Passo 4: Conectar e Entrar na Partida",
        text: "Escolha o jogo na lista, clique em Conectar e entre no modo Multiplayer/LAN dentro do jogo no PS4!"
      }
    ],
    importantTip: "O ElysiumNet não utiliza servidores da Sony, portanto é 100% livre de banimento da PSN."
  },

  // CARD 3: PSBOX (XCLOUD & FORTNITE VIA NUVEM)
  {
    id: "jogar-nuvem-psbox",
    title: "PSBox Cloud Gaming (Jogos do Xbox xCloud & Fortnite no PS4)",
    badge: "xCloud / Nuvem",
    badgeType: "fire",
    icon: "fa-solid fa-cloud",
    coverClass: "cover-art-psbox",
    programName: "PSBox Cloud Gaming",
    tags: ["xCloud Nuvem", "Fortnite PS4", "Xbox Game Pass"],
    officialUrl: "https://github.com/RafaelNGP/psbox-cloud-gaming/releases",
    shortDesc: "Jogue jogos do Xbox Cloud Gaming e Fortnite direto no PS4 desbloqueado via streaming na nuvem sem ocupar HD.",
    tiktokVideoUrl: null,
    writtenGuide: [
      {
        step: "Passo 1: Baixar o .pkg no GitHub",
        text: "Acesse os lançamentos do <a href='https://github.com/RafaelNGP/psbox-cloud-gaming/releases' target='_blank' class='inline-host-link'>PSBox no GitHub</a> e baixe a versão mais recente."
      },
      {
        step: "Passo 2: Instalar no PS4",
        text: "Passe o arquivo para um pendrive exFAT e faça a instalação pelo Package Installer do GoldHEN."
      },
      {
        step: "Passo 3: Login na Conta Xbox/Microsoft",
        text: "Abra o PSBox e entre com sua conta. Jogos gratuitos como Fortnite não exigem assinatura paga!"
      },
      {
        step: "Passo 4: Jogar via Streaming",
        text: "Selecione o jogo e jogue na nuvem sem precisar baixar arquivos gigantes no armazenamento interno."
      }
    ],
    importantTip: "A melhor e única forma de jogar Fortnite no PS4 desbloqueado com segurança total."
  }
];

// 3. CENTRAL DE RESOLUÇÃO DE PROBLEMAS (ORDENADA EXATAMENTE COMO VOCÊ PEDIU)
const PROBLEM_SOLUTIONS = [
  // CARD 1: ERRO DE X (DOWNLOAD TRAVADO COM X)
  {
    id: "problema-erro-de-x",
    title: "Erro de 'X' Durante o Download de Jogos ou Lojas (Solução Definitiva)",
    tags: ["Erro de X", "NP Environment", "Debug Settings", "sp-int", "GoldHEN"],
    badge: "Card 1 - Principal",
    badgeType: "fire",
    icon: "fa-solid fa-circle-xmark",
    problemSummary: "O erro de 'X' ocorre durante o download do jogo ou aplicativo (o download para e fica com um X vermelho). A solução é configurar o GoldHEN por completo e alterar o NP Environment.",
    tiktokVideoUrl: "https://www.tiktok.com/@edson_junior3/video/7704492453633608966", // Vídeo de configuração do GoldHEN
    solutionSteps: [
      {
        step: "Passo 1: Habilitar o Debug Settings no GoldHEN",
        text: "Vá em Configurações > GoldHEN no PS4 e ative a opção 'Enable Debug Settings' com as opções principais habilitadas."
      },
      {
        step: "Passo 2: Entrar no caminho de configuração",
        text: "Siga o caminho: <strong>Configurações » ★Debug Settings » PlayStation Network » NP Environment</strong>."
      },
      {
        step: "Passo 3: Mudar o valor de 'np'",
        text: "Aqui provavelmente estará escrito <code>np</code>. Apague e mude para <code>sp-int</code> ou <code>COCA-COLA</code> ou qualquer outra coisa que você queira escrever! Confirme no controle."
      },
      {
        step: "Passo 4: Retomar o Download",
        text: "Vá em Notificações > Downloads e retome o download, ou inicie novamente pela loja. O erro de X não acontecerá mais e o download concluirá normalmente!"
      }
    ],
    extraInfo: "Veja no vídeo do TikTok anexado como configurar o GoldHEN e navegar nos menus de Debug com facilidade."
  },

  // CARD 2: CONSOLE TRAVA, CONGELA OU DESLIGA AO DESBLOQUEAR
  {
    id: "problema-travamento-desbloqueio",
    title: "Console Trava, Congela ou Desliga ao Tentar Desbloquear",
    tags: ["Travamento", "Console Desliga", "Limpar Cookies", "Trocar Host", "Memória RAM"],
    badge: "Card 2 - Muito Comum",
    badgeType: "alert",
    icon: "fa-solid fa-power-off",
    problemSummary: "Ao abrir o host para desbloquear, o console desliga sozinho (Kernel Panic) ou congela a tela. Isso acontece por excesso de dados no navegador ou por tentar desbloquear logo após ligar o console sem dar tempo de carregar a memória RAM.",
    tiktokVideoUrl: "https://www.tiktok.com/@edson_junior3/video/7705627990461304084", // Vídeo oficial do Edson Junior sobre apagar cookies e travamento
    solutionSteps: [
      {
        step: "Dica de Ouro: Espere de 30s a 1 Minuto ao Ligar o PS4",
        text: "NÃO ligue o PS4 e vá correndo direto abrir o navegador! Quando o console liga, ele ainda está carregando processos em segundo plano. Aguarde de 30 segundos a 1 minuto na tela inicial para a memória RAM e o sistema estabilizarem antes de abrir o navegador."
      },
      {
        step: "Passo 1: Fechar Todas as Abas do Navegador",
        text: "Abra o Navegador de Internet, pressione OPTIONS no controle, vá em 'Janelas' e feche todas as abas abertas."
      },
      {
        step: "Passo 2: Excluir Cookies e Limpar Dados de Sites",
        text: "Pressione OPTIONS > Configurações > selecione 'Excluir Cookies' e depois 'Limpar Dados de Sites'. Isso zera caches antigos que causam conflito."
      },
      {
        step: "Passo 3: Trocar o Host se Persistir",
        text: "Se um host específico continuar travando seu console, troque de host! Temos várias opções recomendadas testadas (como o hub PS4 JB, GamerHack, Afterglow). <a href='#hosts' class='inline-host-link'>Clique aqui para escolher outro host</a>."
      }
    ],
    extraInfo: "Assista ao vídeo no TikTok onde mostro na prática como fazer a limpeza completa do navegador para nunca mais travar."
  },

  // CARD 3: JOGO COM CADEADO
  {
    id: "problema-cadeado-jogos",
    title: "Jogo com Símbolo de Cadeado ou Pedindo Licença ao Ligar",
    tags: ["Cadeado", "Licença", "Modo Repouso", "GoldHEN"],
    badge: "Card 3",
    badgeType: "gold",
    icon: "fa-solid fa-lock",
    problemSummary: "Ao ligar o console, os jogos aparecem com um cadeado e não abrem. Isso acontece simplesmente porque o console foi desligado por completo e o GoldHEN ainda não foi carregado nessa sessão.",
    tiktokVideoUrl: "",
    solutionSteps: [
      {
        step: "Passo 1: Reativar o GoldHEN",
        text: "Basta abrir o navegador do PS4 e carregar o exploit. Assim que a mensagem dourada do GoldHEN surgir, todos os cadeados somem imediatamente."
      },
      {
        step: "Passo 2: Usar o Modo de Repouso",
        text: "Dica prática: sempre coloque o PS4 em Modo de Repouso ao invés de desligar totalmente da tomada. Assim o GoldHEN nunca é desativado!"
      }
    ],
    extraInfo: "Confira o vídeo de desbloqueio pelo navegador caso precise de um lembrete do processo."
  },

  // CARD 4: ARQUIVOS PKG NO HD EXTERNO
  {
    id: "problema-pkg-nao-aparece-hd",
    title: "Arquivos .PKG não Aparecem no Package Installer (Pendrive / HD Externo)",
    tags: ["Pendrive", "exFAT", "MBR", "Package Installer"],
    badge: "Card 4",
    badgeType: "info",
    icon: "fa-solid fa-hard-drive",
    problemSummary: "Você copiou os jogos para o dispositivo USB, mas o Package Installer informa que não encontrou nenhum arquivo.",
    tiktokVideoUrl: "https://www.tiktok.com/@edson_junior3",
    solutionSteps: [
      {
        step: "Passo 1: Formatação Obrigatória em exFAT",
        text: "O PS4 não reconhece partição NTFS. Formate seu pendrive ou HD externo no PC como exFAT."
      },
      {
        step: "Passo 2: Arquivos Soltos na Raiz",
        text: "Não coloque os arquivos .pkg dentro de pastas. Eles devem ficar diretamente na raiz (ex: E:\\jogo.pkg)."
      },
      {
        step: "Passo 3: Configurar Debug Settings",
        text: "Ative todas as caixinhas no Debug Settings"
      }
    ],
    extraInfo: "Dúvidas sobre formatação você encontra nos vídeos rápidos do meu perfil."
  }
];

// 4. HOSTS DE DESBLOQUEIO TESTADOS E RECOMENDADOS
const HOSTS_LIST = [
  {
    name: "PS4 JB (Todos os Hosts em 1)",
    url: "https://ps4.dpdns.org/",
    status: "⭐ Multi-Host Completo",
    desc: "O hub definitivo: reúne praticamente todos os hosts e menus de exploit em uma única página.",
    recommendation: "Mais recomendado (Tudo em um só lugar)"
  },
  {
    name: "PS4 Exploit Host (por GamerHack)",
    url: "https://ps4.dpdns.org/gh/index.html",
    status: "GamerHack Oficial",
    desc: "Versão clássica e estável do GamerHack com suporte a GoldHEN, payloads e cache offline veloz.",
    recommendation: "Muito estável e rápido"
  },
  {
    name: "Afterglow Web",
    url: "https://well0nez.github.io/afterglow-web",
    status: "Interface Moderna",
    desc: "Host moderno mantido no GitHub Pages por well0nez, com visual limpo e alta taxa de sucesso.",
    recommendation: "Excelente para cache offline"
  },
  {
    name: "WebKitty Exploit",
    url: "http://webkitty.arabpixel.net",
    status: "Rápido & Leve",
    desc: "Host WebKitty focado em carregamento imediato e injeção rápida de payloads e GoldHEN.",
    recommendation: "Ótima velocidade de injeção"
  },
  {
    name: "PSX8 Exploit Host",
    url: "https://psx8.github.io",
    status: "GitHub Pages",
    desc: "Host super confiável hospedado diretamente no GitHub, ideal para salvar em favoritos no PS4.",
    recommendation: "Sem anúncios ou redirecionamentos"
  },
  {
    name: "Karo Host (Clássico)",
    url: "https://karo218.ir",
    status: "Popular Mundial",
    desc: "Um dos hosts mais conhecidos da cena de PS4, com dezenas de ferramentas e payloads integrados.",
    recommendation: "Alternativa global consagrada"
  }
];

// 5. PERGUNTAS FREQUENTES (FAQ)
const FREQUENT_FAQS = [
  {
    question: "O desbloqueio via navegador serve para o meu PS4?",
    answer: "Os hosts via navegador web atendem os modelos Fat, Slim e Pro que estejam em firmwares compatíveis com o WebKit (como 9.00 e firmwares clássicos). O processo é executado abrindo a página do host no próprio navegador do console e selecionando o GoldHEN."
  },
  {
    question: "Se eu reiniciar ou desligar o PS4, perco o desbloqueio?",
    answer: "O desbloqueio é 'semi-permanente'. Ao desligar totalmente, os arquivos continuam instalados, mas você precisa apenas reabrir o navegador e carregar o GoldHEN (que carrega em poucos segundos, já que fica no cache offline). Se usar o **Modo de Repouso**, você nunca precisa reativar!"
  },
  {
    question: "Posso jogar online com outros jogadores usando Xemolink e ElysiumNet?",
    answer: "SIM! Com o Xemolink e o ElysiumNet você joga online jogos como GTA 5, Call of Duty, Borderlands e outros através de túneis LAN comunitários. Não precisa de assinatura da PSN e não há risco de banimento da conta da Sony."
  },
  {
    question: "É possível jogar Fortnite no PS4 Desbloqueado?",
    answer: "SIM! Através do aplicativo **PSBox Cloud Gaming**, você roda o Fortnite via streaming na nuvem do Xbox Cloud Gaming (xCloud) sem precisar se conectar à PSN oficial da Sony e sem risco de banimento."
  },
  {
    question: "O que é o GoldHEN e para que ele serve exatamente?",
    answer: "O GoldHEN é o 'Homebrew Enabler' definitivo do PS4. É ele que habilita o Package Installer para instalar jogos, libera o servidor FTP, desbloqueia o menu de cheats em tempo real, permite instalar temas personalizados e trava atualizações automáticas indesejadas da Sony."
  },
  {
    question: "Como baixar e instalar jogos da maneira certa no PS4 desbloqueado?",
    answer: "A ordem obrigatória é sempre instalar: <strong>1º o Jogo Base (.pkg)</strong> » <strong>2º o Update / Atualização (.pkg)</strong> » <strong>3º as DLCs (.pkg)</strong>. Lembrando que <strong>as DLCs são sempre opcionais</strong>! Nunca instale o update antes do jogo base para não dar erro de versão ou corromper o arquivo."
  }
];

// 6. LINKS ÚTEIS & DOWNLOADS ESSENCIAIS (.PKG)
const DOWNLOADS_LIST = [
  {
    id: "ps4-download-manager",
    name: "PS4 Download Manager",
    category: "Utilitários",
    icon: "fa-solid fa-cloud-arrow-down",
    badge: "Gerenciador PKG",
    desc: "Gerenciador de downloads para baixar arquivos e pacotes diretamente no PlayStation 4.",
    filename: "PS4DM.pkg",
    url: "https://www.mediafire.com/file/ix3qt6iavqilapa/PS4DM.pkg/file",
    glowColor: "#0070d1"
  },
  {
    id: "orbisweb",
    name: "OrbisWeb",
    category: "Utilitários",
    icon: "fa-solid fa-globe",
    badge: "Navegador PS4",
    desc: "Navegador de internet completo e atualizado para usar diretamente no seu PlayStation 4.",
    filename: "OrbisWeb-v01.10.pkg",
    url: "https://www.mediafire.com/file/e97bztysmbvowy2/OrbisWeb-v01.10.pkg/file",
    glowColor: "#00d2ff"
  },
  {
    id: "ps5-launcher",
    name: "PS5 Launcher",
    category: "Utilitários",
    icon: "fa-brands fa-playstation",
    badge: "Tema & Interface PS5",
    desc: "Tema e launcher estilo PlayStation 5 para deixar o visual do seu PS4 parecido com o PS5.",
    filename: "PS5Launcher.pkg",
    url: "https://www.mediafire.com/file/pn34b8k1lhjn2qt/PS5Launcher.pkg/file",
    glowColor: "#3b82f6"
  },
  {
    id: "infinitykkj-store",
    name: "InfinityKKJ Store",
    category: "Lojas",
    icon: "fa-solid fa-store",
    badge: "Loja PKG",
    desc: "Loja completa de jogos e homebrews diretamente na tela do seu console.",
    filename: "Infinitykkj-STORE-0.0.13-PS4-Beta-PKG.pkg",
    url: "https://www.mediafire.com/file/s43bzl7h0ael6z0/Infinitykkj-STORE-0.0.13-PS4-Beta-PKG.pkg/file",
    glowColor: "#38bdf8"
  },
  {
    id: "nullstore",
    name: "NullStore",
    category: "Lojas",
    icon: "fa-solid fa-basket-shopping",
    badge: "Loja Alternativa",
    desc: "Loja prática e leve para baixar jogos e aplicativos homebrew.",
    filename: "NL_store-PS4-1.0.pkg",
    url: "https://www.mediafire.com/file/ny2kar5jj03s3mn/NL_store-PS4-1.0.pkg/file",
    glowColor: "#a855f7"
  },
  {
    id: "xemolink",
    name: "XeMoLink (GTA 5 Online)",
    category: "Multiplayer",
    icon: "fa-solid fa-gamepad",
    badge: "Multiplayer LAN",
    desc: "Aplicativo oficial do Xemolink para jogar GTA 5 online com a galera.",
    filename: "XeMoLink_.pkg",
    url: "https://www.mediafire.com/file/c7jk2czjn9oykgs/XeMoLink_.pkg/file",
    glowColor: "#10b981"
  },
  {
    id: "elysiumnet",
    name: "ElysiumNet Installer",
    category: "Multiplayer",
    icon: "fa-solid fa-network-wired",
    badge: "Multiplayer Comunitário",
    desc: "Instalador do ElysiumNet para conectar seu PS4 a redes LAN online.",
    filename: "ElysiumInstaller_(1).pkg",
    url: "https://www.mediafire.com/file/ny2jdxd0128dlj0/ElysiumInstaller_%25281%2529.pkg/file",
    glowColor: "#06b6d4"
  },
  {
    id: "jobeeslair",
    name: "JobeesLair",
    category: "Lojas",
    icon: "fa-solid fa-cubes",
    badge: "Central Homebrew",
    desc: "Catálogo completo com diversos utilitários e aplicativos da comunidade.",
    filename: "JobeesLair-PS4-0.1.6-Beta-6.pkg",
    url: "https://www.mediafire.com/file/m1vbqwr8s9mr5au/JobeesLair-PS4-0.1.6-Beta-6.pkg/file",
    glowColor: "#f59e0b"
  },
  {
    id: "gnmscale",
    name: "GNMSCALE",
    category: "Utilitários",
    icon: "fa-solid fa-display",
    badge: "Gráficos & Escala",
    desc: "Ajuste de escala de tela, resoluções e modos gráficos avançados.",
    filename: "GNMSCALE00000000-nofg.pkg",
    url: "https://www.mediafire.com/file/c17zd4dzvy69rnd/IV0000-GNMS00001_00-GNMSCALE00000000-nofg.pkg/file",
    glowColor: "#6366f1"
  },
  {
    id: "eafc27-bundle",
    name: "EA SPORTS FC 27 (Completo)",
    category: "Patches",
    icon: "fa-solid fa-futbol",
    badge: "Jogo + Updates",
    desc: "Pacote com links e instruções do Jogo Base, Updates v1.07/v1.10 e Unlock.",
    filename: "EA_SPORTS_FC_27_PACOTE_COMPLETO",
    url: "https://docs.google.com/document/d/1qdpe5qi8GnX4SVE6GTaLxDKGZ-AlCzKqFAXn47Tm0S4/edit?usp=sharing",
    glowColor: "#22c55e"
  },
  {
    id: "tube-2022",
    name: "tube.2022 (YouTube sem Anúncio)",
    category: "Mídia & Streaming",
    icon: "fa-brands fa-youtube",
    badge: "YouTube No-Ads",
    desc: "Assista a vídeos no YouTube sem comerciais e com alta velocidade.",
    filename: "tube.2022.pkg",
    url: "https://www.mediafire.com/file/q9361lngx59ggrf/tube.2022.pkg/file",
    glowColor: "#ef4444"
  },
  {
    id: "avatar-changer",
    name: "PS4 Avatar Changer (Lapy)",
    category: "Utilitários",
    icon: "fa-solid fa-user-gear",
    badge: "Personalização",
    desc: "Troque seus avatares e imagens de perfil offline com facilidade.",
    filename: "PS4_AVATAR_CHANGER_LAPY20015_v1.02.pkg",
    url: "https://www.mediafire.com/file/b0u6ltmms95v52z/PS4_AVATAR_CHANGER_LAPY20015_v1.02.pkg/file",
    glowColor: "#ec4899"
  },
  {
    id: "kick-iptv",
    name: "Kick-IPTV",
    category: "Mídia & Streaming",
    icon: "fa-solid fa-tv",
    badge: "Canais & IPTV",
    desc: "Player de listas IPTV para assistir canais e streams no PlayStation 4.",
    filename: "Kick-IPTV.pkg",
    url: "https://www.mediafire.com/file/romisb46p46qu1i/Kick-IPTV.pkg/file",
    glowColor: "#14b8a6"
  }
];
