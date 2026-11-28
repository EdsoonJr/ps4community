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
        text: "Ative as funções essenciais: marque o 'FTP Server' para conexões via PC/celular, 'BinLoader Server' e 'Klog Server' para injeção de payloads quando necessário."
      },
      {
        step: "Passo 4: Travar Atualizações da Sony (Block Firmware Updates)",
        text: "Na aba 'System Settings', confirme que a opção 'Block Updates' está marcada. Isso impede que a Sony baixe ou instale qualquer firmware novo por engano."
      },
      {
        step: "Passo 5: Ativar o Cheat Menu e Plugins",
        text: "Em 'Cheat Settings', marque 'Enable Cheat Menu'. Durante qualquer jogo, basta segurar o botão SHARE para aplicar códigos, trapaças e patches de 60 FPS."
      }
    ],
    importantTip: "Com o Debug Settings ativado, você encontra a opção 'Package Installer' tanto no menu do GoldHEN quanto lá embaixo nas configurações do próprio PS4."
  }
];

// 2. SEÇÃO: COMO JOGAR ONLINE & CLOUD GAMING NO PS4 DESBLOQUEADO (3 CARDS COMPLETOS)
const ONLINE_GUIDES = [
  // CARD 1: XEMOLINK (GTA 5 ONLINE)
  {
    id: "jogar-online-xemolink-gta5",
    title: "Como Jogar GTA 5 Online pelo Xemolink no PS4 Desbloqueado",
    badge: "GTA 5 Online",
    badgeType: "fire",
    icon: "fa-solid fa-gamepad",
    programName: "XeMoistiesGames (Xemolink)",
    officialUrl: "https://xemoistiesgames.com/",
    shortDesc: "Guia completo ensinando a configurar o Xemolink no computador e no PS4 para entrar no modo multiplayer do GTA 5 com outros jogadores.",
    tiktokVideoUrl: "https://www.tiktok.com/@edson_junior3/video/7712154297588354310", // Vídeo oficial do Edson Junior
    writtenGuide: [
      {
        step: "Passo 1: Acessar o Site Oficial e Baixar o XeMoHost",
        text: "Acesse o site oficial <a href='https://xemoistiesgames.com/' target='_blank' class='inline-host-link'>xemoistiesgames.com</a> e faça o download do cliente para o seu computador."
      },
      {
        step: "Passo 2: Fazer Login com o Discord",
        text: "Abra o aplicativo ou site do Xemolink e conecte-se utilizando a sua conta do Discord para autenticar o acesso."
      },
      {
        step: "Passo 3: Baixar o Xemolink (.pkg) e Instalar no PS4",
        text: "Baixe o arquivo .pkg do Xemolink, passe para o pendrive em exFAT e instale no PS4 pelo Package Installer do GoldHEN."
      },
      {
        step: "Passo 4: Linkar o Código do PS4 no Site do Xemolink",
        text: "Abra o aplicativo Xemolink no seu PS4. Ele exibirá um código na tela. Digite esse código no site do Xemolink para sincronizar. Depois abra o GTA 5 no modo LAN/Online e aproveite!"
      }
    ],
    importantTip: "Jogue sempre conectado via cabo de rede ethernet para manter o menor ping possível e evitar desconexões durante as missões."
  },

  // CARD 2: ELYSIUMNET
  {
    id: "jogar-online-elysiumnet",
    title: "Como Baixar e Configurar o ElysiumNet para Jogar Online",
    badge: "ElysiumNet Hub",
    badgeType: "gold",
    icon: "fa-solid fa-network-wired",
    programName: "ElysiumNet (Oficial)",
    officialUrl: "https://elysiumnet.live/",
    shortDesc: "Aprenda a instalar e utilizar a rede ElysiumNet para conectar seu PS4 desbloqueado a servidores comunitários de vários jogos.",
    tiktokVideoUrl: "https://www.tiktok.com/@edson_junior3/video/7707105076225117448", // Vídeo oficial do Edson Junior
    writtenGuide: [
      {
        step: "Passo 1: Baixar o Cliente Oficial no Site ElysiumNet",
        text: "Acesse o site oficial <a href='https://elysiumnet.live/' target='_blank' class='inline-host-link'>elysiumnet.live</a> e baixe o aplicativo para computador que gerencia as salas e servidores ativos."
      },
      {
        step: "Passo 2: Criar sua Conta ou Fazer Login",
        text: "Abra o ElysiumNet e crie seu perfil de jogador para ter acesso à lista de salas brasileiras e globais."
      },
      {
        step: "Passo 3: Sincronizar o PS4 na Rede Local",
        text: "Conecte o PS4 e o programa na mesma faixa de IP. O ElysiumNet reconhecerá o console com GoldHEN automaticamente."
      },
      {
        step: "Passo 4: Escolher o Jogo e Entrar na Sala",
        text: "Selecione o jogo desejado na lista, clique em 'Conectar' e abra o jogo no PS4 indo na opção de Multiplayer / LAN. Você já estará pronto para jogar com a galera!"
      }
    ],
    importantTip: "O ElysiumNet é totalmente seguro para PS4 desbloqueado porque não passa pelos servidores oficiais da PSN, eliminando qualquer risco de banimento do console."
  },

  // CARD 3: PSBOX (XCLOUD & FORTNITE VIA NUVEM)
  {
    id: "jogar-nuvem-psbox",
    title: "PSBox Cloud Gaming (Jogos do Xbox xCloud & Fortnite no PS4)",
    badge: "xCloud / Nuvem",
    badgeType: "fire",
    icon: "fa-solid fa-cloud",
    programName: "PSBox Cloud Gaming (por RafaelNGP)",
    officialUrl: "https://github.com/RafaelNGP/psbox-cloud-gaming/releases",
    shortDesc: "Jogue jogos do Xbox Cloud Gaming (xCloud) direto no PS4 desbloqueado via streaming na nuvem. É a forma definitiva de jogar Fortnite no PS4 desbloqueado sem risco!",
    tiktokVideoUrl: null, // Sem vídeo conforme solicitado pelo usuário
    writtenGuide: [
      {
        step: "Passo 1: Baixar o PSBox no GitHub Oficial",
        text: "Acesse a página de lançamentos oficiais do <a href='https://github.com/RafaelNGP/psbox-cloud-gaming/releases' target='_blank' class='inline-host-link'>PSBox no GitHub</a> e baixe o arquivo .pkg da versão mais recente."
      },
      {
        step: "Passo 2: Instalar o .PKG no PS4",
        text: "Coloque o arquivo baixado em um pendrive em formato exFAT e instale no console através do Package Installer do GoldHEN."
      },
      {
        step: "Passo 3: Fazer Login com a Conta Microsoft Xbox",
        text: "Abra o aplicativo PSBox no PS4 e faça login com a sua conta da Microsoft (Xbox). Para a maioria dos jogos precisa do Game Pass Ultimate, mas jogos gratuitos como Fortnite funcionam sem precisar de assinatura!"
      },
      {
        step: "Passo 4: Jogar os Jogos do xCloud na Nuvem",
        text: "Escolha qualquer jogo do catálogo (como Fortnite, Forza, etc.) e jogue via streaming diretamente no PS4 sem ocupar espaço no armazenamento interno!"
      }
    ],
    importantTip: "No PS4 desbloqueado, a única forma de jogar Fortnite sem risco de atualização ou ban da PSN é através do PSBox via nuvem do xCloud!"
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
    tiktokVideoUrl: "https://www.tiktok.com/@edson_junior3/video/7704200273719233800",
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
        step: "Passo 3: Tabela de Partição MBR",
        text: "Se for um HD externo de grande capacidade, certifique-se no Windows de que a tabela de partição é MBR (e não GPT)."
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
  }
];
