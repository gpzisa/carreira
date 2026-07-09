/**
 * translations.js
 * Dicionário de internacionalização (i18n) para o simulador Rumo ao Estrelato.
 * Mantém exclusivamente o Português do Brasil (PT-BR).
 */

const translations = {
    pt: {
        // Estáticos da interface
        appTitle: "Rumo ao Estrelato",
        sidebarTitle: "Sua Nova Vida",
        tabStats: "📋 Atributos",
        tabTimeline: "📈 Carreira",
        tabReferences: "📊 Tabelas",
        resetJourneyBtn: "Reiniciar Jornada",
        noTablePlaceholder: "Nenhuma tabela ativa no momento. As tabelas de raridades e temporadas aparecerão aqui automaticamente durante os seus respectivos sorteios.",
        rarityTableTitle: "Tabela de Raridades de Atributos",
        seasonsTableTitle: "Jogou Quantas Temporadas",
        seasonsHeader: "Temporadas",
        rarityHeader: "Raridade",
        chanceHeader: "Chance",
        levelHeader: "Nível",
        classificationHeader: "Classificação da Carreira",
        
        // Caixa de resultados e mini-dashboard
        boxContinent: "Continente",
        boxCountry: "País Natal",
        boxHeight: "Altura",
        boxAge: "Estreou Pro",
        boxPosition: "Posição",
        boxSpeed: "Velocidade",
        boxFinishing: "Finalização",
        boxDribbling: "Drible",
        boxPassing: "Passe",
        boxStrength: "Força",
        boxDefending: "Defesa",
        boxSeasons: "Classe Social",
        boxClubs: "Modificador",
        
        boxPlaceholderPending: "Pendente",
        timelinePlaceholder: "Aguardando início da carreira...",
        
        // Modal Final
        modalBadge: "Biografia Declarada",
        modalLead: "Parabéns! Sua carreira lendária foi traçada:",
        sectionTitleSummary: "📋 Atributos & Biografia",
        sectionTitleTrophies: "🏆 Clubes, Seleção & Títulos",
        modalTabBio: "📖 História",
        modalTabTrophies: "🏆 Clubes/Seleção e Títulos",
        viewJourneyBtn: "Ver Trajetória",
        closeModalBtn: "Nova Carreira",
        
        // Rótulos do Modal Summary Grid
        summarySelection: "Seleção",
        summaryWorldCup: "Copa do Mundo",
        summaryContinentalSelection: "Continental (Sel.)",
        summaryStats: "Gols & Assistências",
        summaryBallonDor: "Bolas de Ouro",
        
        // Textos dinâmicos e botões
        btnSpin: "GIRAR",
        btnAdvance: "AVANÇAR",
        btnViewBio: "VER BIOGRAFIA",
        btnRestart: "REINICIAR",
        
        // Indicadores de status padrão
        statusWaitingContinent: "Aguardando giro do continente...",
        statusWaitingCountry: "Aguardando giro do país natal...",
        statusWaitingHeight: "Aguardando giro da altura...",
        statusWaitingAge: "Aguardando giro da idade de estreia...",
        statusWaitingPosition: "Aguardando giro da posição...",
        statusWaitingSpeed: "Aguardando giro do atributo de velocidade...",
        statusWaitingFinishing: "Aguardando giro do atributo de finalização...",
        statusWaitingDribbling: "Aguardando giro do atributo de drible...",
        statusWaitingPassing: "Aguardando giro do atributo de passe...",
        statusWaitingStrength: "Aguardando giro do atributo de força...",
        statusWaitingDefending: "Aguardando giro do atributo de defesa...",
        statusWaitingSeasons: "Aguardando giro da classe social de origem...",
        statusWaitingClubs: "Aguardando giro do modificador de evolução...",
        statusCareerPhase: "Fase de carreira em andamento!",
        statusIntPhase: "Fase internacional em andamento!",
        
        // Notificações e evoluções
        toastUpgradeTitle: "Atributo Melhorou",
        toastAllMax: "Todos os atributos já estão no máximo!",
        toastAttributeMax: "já está no nível máximo! Sorteando outro...",
        
        // FIFA Card Stats (Abreviações)
        futPAC: "RIT",
        futSHO: "FIN",
        futPAS: "PAS",
        futDRI: "DRI",
        futDEF: "DEF",
        futPHY: "FIS",
        
        // Posições no FIFA Card
        posGL: "GL",
        posZAG: "ZAG",
        posLE: "LE",
        posLD: "LD",
        posVOL: "VOL",
        posMC: "MC",
        posMEI: "MEI",
        posPE: "PE",
        posPD: "PD",
        posATA: "ATA",
        dashboardBadge: "Resumo da Carreira",
        lblHeightAge: "Altura & Estreia",
        lblMarketValue: "Valor de Mercado (Auge)",
        lblRetirement: "Aposentadoria",
        hudTeam: "TIME ATUAL",
        hudAge: "IDADE",
        hudPosition: "POSIÇÃO"
    }
};

// Objeto de termos estáticos traduzidos para runtime (simplificado para PT-BR, retorna o próprio termo)
const translatedTerms = {
    continents: {},
    countries: {},
    positions: {},
    rarities: {},
    attributes: {},
    retirementReasons: {}
};

// Templates da Biografia Geral por idioma
const bioTemplates = {
    pt: {
        clubStoryStart: "Sua lendária jornada começou na deslumbrante <strong class=\"hl-purple\">{continent}</strong>, nascendo na nação de <strong class=\"hl-purple\">{country}</strong>, {countryDesc}. Conforme você crescia nas categorias de base locais, seu físico desenvolveu-se de forma ideal, atingindo <strong class=\"hl-cyan\">{height}</strong> de estatura ({heightDesc}). Assinou seu primeiro contrato profissional extremamente jovem, com apenas <strong class=\"hl-cyan\">{age}</strong> ({ageDesc}).<br><br>Em campo, consagrou-se na posição de <strong class=\"hl-purple\">{position}</strong> ({positionDesc}). Ao longo de <strong class=\"hl-cyan\">{seasons}</strong> de atividade profissional activa, você construiu uma história grandiosa defendendo as cores de <strong class=\"hl-purple\">{clubs}</strong>:",
        clubJourneyItem: "<br>• No seu <strong class=\"hl-cyan\">{clubNum}º clube</strong>, o tradicional <strong class=\"hl-purple\">{teamName}</strong> ({leagueName}), você permaneceu por <strong class=\"hl-cyan\">{years} {yearsText}</strong>, {trophyStr}. Durante esta passagem, você {evolutionStr}.",
        yearsSingular: "ano",
        yearsPlural: "anos",
        trophyWonList: "conquistando {list}",
        noTrophiesText: "não conquistando títulos coletivos, mas demonstrando garra",
        evolvedText: "evoluiu fisicamente em <strong class=\"hl-cyan\">{num} {attrText}</strong>",
        noEvolutionText: "manteve sua constância técnica",
        attrSingular: "atributo",
        attrPlural: "atributos",
        
        intCallUp: "Seu talento excepcional não passou despercebido pela comissão técnica da seleção nacional de <strong class=\"hl-purple\">{country}</strong>, culminando em uma convocação histórica para representar o seu país. ",
        intNoCallUp: "Infelizmente, devido à enorme concorrência ou decisões táticas dos comandantes, você não chegou a estrear pela seleção principal de <strong class=\"hl-purple\">{country}</strong>, focando toda a sua energia e dedicação tática nas ligas de clubes. ",
        wcPlayed: "Você teve a honra máxima de defender as cores da sua pátria na prestigiada Copa do Mundo em <strong class=\"hl-cyan\">{wcEditions} {editionText}</strong>",
        wcNotPlayed: "Apesar de suas excelentes atuações individuais, a sua seleção não conseguiu a classificação para disputar a Copa do Mundo durante o período em que você esteve ativo. ",
        wcWon: "Escreveu seu nome para sempre na eternidade do esporte ao consagrar-se <strong class=\"hl-gold\">Campeão do Mundo por {wcCount} {timesText}</strong>, um feito lendário que parou o seu país em comemoração",
        wcNotWon: "Apesar de batalhar intensamente e liderar o elenco nos gramados mundiais, o cobiçado troféu da Copa do Mundo acabou escapando por detalhes. ",
        contWon: "No cenário continental de seleções, você alcançou o topo ao sagrar-se campeão da <strong class=\"hl-gold\">{contName} por {contCount} {timesText}</strong>. ",
        contNotWon: "Nos torneios continentais, você disputou a tradicional <strong class=\"hl-purple\">{contName}</strong> com extrema garra, embora não tenha conseguido erguer esta taça. ",
        
        editionSingular: "edição",
        editionPlural: "edições",
        timesSingular: "vez",
        timesPlural: "vezes",
        
        statsGoleiro: "Ao longo de toda a sua trajetória profissional de elite, operando sob as traves, você acumulou estatísticas defensivas monumentais. Além de marcar <strong class=\"hl-rose\">{goals} gols</strong> (surpreendendo em cobranças de falta, pênaltis ou subidas dramáticas na área adversária no último minuto) e distribuir <strong class=\"hl-rose\">{assists} assistências</strong>, você alcançou a marca incrível de <strong class=\"hl-rose\">{cleanSheets} jogos sem sofrer gols (Clean Sheets)</strong>, tornando-se uma verdadeira muralha intransponível.<br><br>",
        statsLinePlayer: "Ao longo de toda a sua trajetória profissional de elite, você acumulou estatísticas marcantes nos gramados. Com extrema presença de jogo e inteligência tática, você encerrou sua carreira oficial com a marca incrível de <strong class=\"hl-rose\">{goals} gols marcados</strong> e <strong class=\"hl-rose\">{assists} assistências distribuídas</strong> em partidas oficiais de clubes e seleção.<br><br>",
        
        ballonDorWon: "Como consagração individual máxima de seu gênio inquestionável com a bola nos pés, você foi eleito o melhor jogador do planeta, conquistando a cobiçada <strong class=\"hl-gold\">Bola de Ouro por {bCount} {timesText}</strong>! ",
        ballonDorNotWon: "Apesar de seu futebol primoroso e de sua enorme regularidade competitiva, a cobiçada premiação da Bola de Ouro não veio nesta vida, mas você se aposentou consagrado como um dos atletas de equipe mais respeitados e queridos de sua geração. ",
        
        retirementText: "<br><br>Sua despedida oficial dos gramados ocorreu devido a <strong>{reasonName}</strong> ({reasonDesc}). ",
        epilogueText: "<br>Você encerrou a sua gloriosa carreira no imponente <strong>{finalTeam}</strong>. Nos livros de história do futebol mundial, você ficará eternizado como uma verdadeira lenda viva, acumulando um recorde incrível de <strong class=\"hl-gold\">{leagues} Ligas Nacionais</strong>, <strong class=\"hl-gold\">{cups} Copas Nacionais</strong>, <strong class=\"hl-gold\">{continentals} Torneios Continentais</strong>, <strong class=\"hl-gold\">{intercontinentals} Copas Intercontinentais</strong> e <strong class=\"hl-gold\">{worldClubCups} Mundiais de Clubes da FIFA</strong>. Seus atributos finais refletem o auge de sua evolução técnica: {speedName} {speedVal}, {finishingName} {finishingVal}, {dribblingName} {dribblingVal}, Passe {passingVal}, Força Física {strengthVal} e Defesa {defendingVal}. Um verdadeiro imortal do esporte!"
    }
};
