// ==========================================
// TIMEOUT MANAGEMENT FOR SAFE RESETS
// ==========================================
let activeTimeouts = [];
const originalSetTimeout = window.setTimeout;
const originalClearTimeout = window.clearTimeout;

window.setTimeout = function(callback, delay, ...args) {
    const id = originalSetTimeout(() => {
        activeTimeouts = activeTimeouts.filter(t => t !== id);
        callback(...args);
    }, delay);
    activeTimeouts.push(id);
    return id;
};

window.clearTimeout = function(id) {
    activeTimeouts = activeTimeouts.filter(t => t !== id);
    originalClearTimeout(id);
};

function clearAllTimeouts() {
    activeTimeouts.forEach(id => originalClearTimeout(id));
    activeTimeouts = [];
}

// ==========================================
// TRANSLATIONS & LANGUAGE
// ==========================================


// Função de tradução para termos gerais
function translate(key, defaultVal = "") {
    if (typeof translations !== 'undefined' && translations[currentLang] && translations[currentLang][key] !== undefined) {
        return translations[currentLang][key];
    }
    if (typeof translations !== 'undefined' && translations["pt"] && translations["pt"][key] !== undefined) {
        return translations["pt"][key];
    }
    return defaultVal || key;
}

function translateTerm(category, term) {
    if (typeof translatedTerms !== 'undefined' && translatedTerms[category] && translatedTerms[category][term]) {
        const mapping = translatedTerms[category][term];
        return mapping[currentLang] || mapping["pt"] || term;
    }
    return term;
}

function getTranslatedRetirementReasonName(reasonName) {
    const names = {
        "Idade Avançada": {
            en: "Advanced Age",
            es: "Edad Avanzada",
            ja: "高齢",
            zh: "高龄"
        },
        "Lesão Crônica": {
            en: "Chronic Injury",
            es: "Lesión Crónica",
            ja: "慢性的な怪我",
            zh: "慢性伤病"
        },
        "Falta de Motivação": {
            en: "Lack of Motivation",
            es: "Falta de Motivación",
            ja: "モチベーションの欠如",
            zh: "缺乏动力"
        },
        "Dores Crônicas 🤕": {
            pt: "Dores Crônicas 🤕",
            en: "Chronic Pain 🤕",
            es: "Dolores Crónicos 🤕",
            ja: "慢性的な痛み 🤕",
            zh: "慢性伤病 🤕"
        },
        "Lesão Grave 🏥": {
            pt: "Lesão Grave 🏥",
            en: "Severe Injury 🏥",
            es: "Lesión Grave 🏥",
            ja: "深刻な怪我 🏥",
            zh: "严重伤病 🏥"
        },
        "Escolha Própria 🚶‍♂️": {
            pt: "Escolha Própria 🚶‍♂️",
            en: "Personal Choice 🚶‍♂️",
            es: "Elección Propia 🚶‍♂️",
            ja: "自発的引退 🚶‍♂️",
            zh: "个人选择 🚶‍♂️"
        },
        "Idade Avançada 👴": {
            pt: "Idade Avançada 👴",
            en: "Advanced Age 👴",
            es: "Edad Avanzada 👴",
            ja: "高齢 👴",
            zh: "高龄 👴"
        },
        "Desejo de ser Treinador 📋": {
            pt: "Desejo de ser Treinador 📋",
            en: "Desire to Coach 📋",
            es: "Deseo de ser Entrenador 📋",
            ja: "指導者の志 📋",
            zh: "转型教练的志向 📋"
        },
        "Desgaste Mental 🧠": {
            pt: "Desgaste Mental 🧠",
            en: "Mental Exhaustion 🧠",
            es: "Desgaste Mental 🧠",
            ja: "精神的疲労 🧠",
            zh: "精神疲惫 🧠"
        }
    };
    if (names[reasonName]) {
        return names[reasonName][currentLang] || names[reasonName]["pt"] || reasonName;
    }
    return reasonName;
}

const continents = [
    {
        name: "América do Sul",
        gradient: ["#022c22", "#020617"],
        description: "O berço do futebol arte, repleto de paixão fervorosa, clássicos intensos e drible refinado.",
        color: "#10b981"
    },
    {
        name: "Europa",
        gradient: ["#1e1b4b", "#020617"],
        description: "O centro financeiro e tático do esporte, com arenas espetaculares e marcação extremamente pressionada.",
        color: "#8b5cf6"
    },
    {
        name: "América do Norte",
        gradient: ["#172554", "#020617"],
        description: "Um mercado em expansão espetacular, com estruturas modernas, ligas equilibradas e muito entretenimento.",
        color: "#3b82f6"
    },
    {
        name: "África",
        gradient: ["#422006", "#020617"],
        description: "A força física e explosão do esporte, com torcidas incrivelmente festivas e talentos de superação nata.",
        color: "#f97316"
    },
    {
        name: "Ásia",
        gradient: ["#4d0727", "#020617"],
        description: "O maior e mais populoso continente do planeta. Um encontro espetacular de filosofias milenares, megacidades futuristas e paisagens sagradas.",
        color: "#f472b6"
    },
    {
        name: "Oceania",
        gradient: ["#083344", "#020617"],
        description: "Um paraíso insular composto por milhares de ilhas tropicais, praias de areia branca e belezas fascinantes.",
        color: "#06b6d4"
    }
];

const countryData = {
    "América do Sul": [
        { name: "Brasil", weight: 45, desc: "o país do futebol pentacampeão mundial, reconhecido internacionalmente pela magia do futebol-arte, praias deslumbrantes e a grandiosidade da floresta Amazônica." },
        { name: "Argentina", weight: 30, desc: "a terra de craques imortais e paixão fervorosa pelas cores nacionais, famosa pelos rituais de churrasco, a dança sensual do tango e as cordilheiras dos Andes." },
        { name: "Uruguai", weight: 12, desc: "uma nação pequena em território mas gigante em glórias futebolísticas, pioneira em Copas do Mundo, repleta de praias calmas e rica cultura de mate." },
        { name: "Colômbia", weight: 8, desc: "um país vibrante de belezas tropicais extraordinárias, ritmo contagiante da cumbia, plantações de café premiadas e vales andinos majestosos." },
        { name: "Chile", weight: 3, desc: "um território estreito e fascinante que se estende entre desertos áridos e geleiras polares, com rica cultura vinícola e grandes montanhas." },
        { name: "Venezuela", weight: 2, desc: "um paraíso tropical com as maiores reservas de petróleo do mundo, belas praias caribenhas e as imponentes quedas d'água do Salto Ángel." }
    ],
    "Europa": [
        { name: "França", weight: 20, desc: "a terra do futebol técnico moderno de transição veloz, famosa pela alta gastronomia, vinhedos históricos, arte refinada e monumentos de Paris." },
        { name: "Reino Unido", weight: 20, desc: "o berço oficial das regras do futebol moderno e das torcidas apaixonadas, rico em castelos medievais, névoa histórica e tradição monárquica." },
        { name: "Alemanha", weight: 15, desc: "uma potência do futebol de organização tática e mentalidade vencedora inabalável, conhecida pela eficiência industrial, florestas densas e festivais típicos." },
        { name: "Espanha", weight: 15, desc: "o país do futebol de posse de bola refinada e alta precisão técnica, famoso pela energia das festas, arquitetura única e as praias do Mediterrâneo." },
        { name: "Itália", weight: 15, desc: "a pátria da solidez tática defensiva lendária e amor visceral pelas táticas de jogo, rica em ruínas do Império Romano, alta moda e culinária clássica." },
        { name: "Holanda", weight: 6, desc: "a pioneira do futebol total revolucionário e da criatividade tática sem limites, caracterizada pelos campos de tulipa, moinhos de vento e canais urbanos." },
        { name: "Portugal", weight: 5, desc: "terra de navegadores audazes e formadora de grandes talentos do futebol mundial, com praias douradas, rica culinária costeira e fado melancólico." },
        { name: "Rússia", weight: 2, desc: "uma vasta nação de dimensões continentais com invernos rigorosos lendários, praças imperiais imponentes, balé clássico e rica literatura russa." },
        { name: "Bélgica", weight: 1, desc: "um país charmoso conhecido por abrigar a capital da União Europeia, produção artesanal de chocolates finos, cervejas famosas e arquitetura gótica." },
        { name: "Croácia", weight: 0.5, desc: "uma pérola do mar Adriático com belas muralhas medievais de pedra, águas cristalinas, praias paradisíacas e forte espírito de luta esportiva." },
        { name: "Ucrânia", weight: 0.5, desc: "uma terra de vastas planícies agrícolas douradas, rica cultura eslava, catedrais antigas de cúpulas douradas e forte resiliência histórica." }
    ],
    "América do Norte": [
        { name: "Estados Unidos", weight: 65, desc: "a superpotência mundial onde o esporte é um grande show de entretenimento, rica em cidades de arranha-céus, parques nacionais gigantes e cultura pop." },
        { name: "México", weight: 25, desc: "uma terra de torcida apaixonada e estádios históricos monumentais, rica em civilizações antigas astecas e maias, comida temperada e música mariachi." },
        { name: "Canadá", weight: 10, desc: "um país de dimensões continentais famoso pelas florestas boreais infinitas, lagos azuis cristalinos, montanhas rochosas e inverno com neve intensa." }
    ],
    "África": [
        { name: "Nigéria", weight: 35, desc: "o gigante africano conhecido por sua energia vibrante, produção cinematográfica de Nollywood e rica cultura de mais de 250 grupos étnicos." },
        { name: "Senegal", weight: 20, desc: "um país de hospitalidade calorosa conhecido como Teranga, praias atlânticas exuberantes, música vibrante e rica tradição cultural." },
        { name: "Marrocos", weight: 15, desc: "um reino de paisagens desérticas deslumbrantes, mercados exóticos repletos de aromas e especiarias, antigas medinas imperiais e cordilheiras do Atlas." },
        { name: "Argélia", weight: 10, desc: "a maior nação da África, unindo o deserto do Saara à costa do Mediterrâneo, com arquitetura colonial francesa e ruínas romanas históricas." },
        { name: "Camarões", weight: 10, desc: "um país apelidado de 'África em miniatura' por sua incrível diversidade de climas, florestas tropicais, praias de areia vulcânica e vida selvagem." },
        { name: "Egito", weight: 5, desc: "a terra dos faraós e berço de uma das civilizações mais antigas do mundo, famosa por suas pirâmides monumentais e o histórico rio Nilo." },
        { name: "Etiópia", weight: 3, desc: "uma das nações mais antigas do planeta e berço histórico do café, com montanhas elevadas e rica tradição espiritual ortodoxa." },
        { name: "Quênia", weight: 1, desc: "o coração dos safáris africanos, repleto de savanas com vida selvagem abundante, corredores de elite mundiais e praias tropicais calmas." },
        { name: "R.D. Congo", weight: 1, desc: "uma vasta nação coberta por densas florestas tropicais misteriosas, bacia do rio Congo rica em minerais e cultura musical muito influente." }
    ],
    "Ásia": [
        { name: "China", weight: 35, desc: "uma potência asiática de história milenar monumental, lar da Grande Muralha, culinária rica de sabores complexos e rápida inovação." },
        { name: "Índia", weight: 35, desc: "uma península gigante repleta de cores vibrantes, temperos exóticos, templos de arquiteturas complexas como o Taj Mahal e cinema de Bollywood." },
        { name: "Indonésia", weight: 10, desc: "um vasto arquipélago tropical de milhares de ilhas vulcânicas, florestas exóticas, templos budistas antigos e belas praias de surfe." },
        { name: "Paquistão", weight: 7, desc: "uma nação de montanhas colossais da cordilheira do Himalaia, vales verdes profundos e rica herança histórica de rotas comerciais antigas." },
        { name: "Bangladesh", weight: 6, desc: "uma terra de rios majestosos que cortam campos verdes infinitos, manguezais habitados pelo tigre-de-bengala e densidade demográfica elevada." },
        { name: "Japão", weight: 4, desc: "o país da fusão perfeita entre templos antigos sagrados e megacidades futuristas ultratecnológicas, famoso pela culinária de sushi e animes." },
        { name: "Filipinas", weight: 3, desc: "um paraíso tropical composto por mais de 7 mil ilhas paradisíacas com praias de areia branca, recifes de corais coloridos e povo alegre." }
    ],
    "Oceania": [
        { name: "Austrália", weight: 70, desc: "uma ilha-continente com vida selvagem exótica e única no mundo, praias de surfe perfeitas, o vasto deserto vermelho e recifes de coral." },
        { name: "Nova Zelândia", weight: 20, desc: "famosa por suas paisagens vulcânicas deslumbrantes, fiordes glaciares majestosos, cultura tradicional Maori e esportes de aventura." },
        { name: "Papua Nova Guiné", weight: 8, desc: "uma das nações de maior diversidade linguística do planeta, contendo tribos isoladas e cadeias montanhosas cobertas de florestas densas." },
        { name: "Fiji", weight: 2, desc: "um arquipélago idílico cercado de recifes de corais exuberantes e águas azul-turquesa mornas, famoso pelo acolhimento caloroso do seu povo." }
    ]
};

const leagues = [
    { name: "🇧🇷 Brasileirão (BRA)", color: "#143d25" },
    { name: "🏴󠁧󠁢󠁥󠁮󠁧󠁿 Premier League (ING)", color: "#142d4c" },
    { name: "🇪🇸 La Liga (ESP)", color: "#4c141d" },
    { name: "🇮🇹 Serie A (ITA)", color: "#2d144c" },
    { name: "🇩🇪 Bundesliga (ALE)", color: "#4c2d14" },
    { name: "🇫🇷 Ligue 1 (FRA)", color: "#14404c" },
    { name: "🇺🇸 MLS (EUA)", color: "#144c3d" },
    { name: "🇯🇵 J1 League (JPN)", color: "#3a0c23" },
    { name: "🇦🇷 Liga Profesional (ARG)", color: "#0c303a" },
    { name: "🇲🇽 Liga MX (MEX)", color: "#132d1f" },
    { name: "🇷🇺 Premier League (RUS)", color: "#212121" }
];

// League Team Database
const teamDatabase = {
    "🇧🇷 Brasileirão (BRA)": [
        { name: "Flamengo", desc: "o clube de maior torcida do país, jogando no icônico Maracanã sob uma atmosfera de pressão e paixão absurdas" },
        { name: "Palmeiras", desc: "um dos times mais vencedores da era moderna, caracterizado por sua disciplina tática de ferro e consistência competitiva" },
        { name: "São Paulo", desc: "soberano com três títulos mundiais, conhecido por sua rica história internacional e base reveladora de craques" },
        { name: "Corinthians", desc: "dono de uma torcida de fiéis apaixonados de massa, caracterizado pela garra histórica e superação dentro de campo" },
        { name: "Grêmio", desc: "o imortal tricolor do sul do país, conhecido pela raça copera tradicional e por conquistas marcantes na Copa Libertadores" },
        { name: "Atlético Mineiro", desc: "o galo forte e vingador, empurrado por uma torcida incrivelmente fanática em sua moderna e barulhenta arena" },
        { name: "Fluminense", desc: "o tricolor das laranjeiras, famoso por seu futebol de toque refinado, história grandiosa e por revelar talentos de classe mundial" },
        { name: "Botafogo", desc: "a estrela solitária tradicionalíssima do Rio, marcada por lendas históricas e por ressurgir com enorme força no cenário nacional" },
        { name: "Vasco da Gama", desc: "o gigante da colina com uma bela história de luta social pioneira, empurrado por uma torcida incrivelmente leal em São Januário" },
        { name: "Cruzeiro", desc: "a prestigiada raposa de Minas Gerais, dona de uma das histórias mais copeiras e vencedoras do futebol nacional e continental" },
        { name: "Internacional", desc: "o colorado gaúcho campeão do mundo, que manda seus jogos no belíssimo Beira-Rio com enorme vibração e raça histórica" },
        { name: "Santos", desc: "o lendário peixe da Vila Belmiro, santuário do Rei Pelé e berço inesgotável de 'Meninos da Vila' que encantam o planeta" },
        { name: "Athletico Paranaense", desc: "o furacão do Paraná, amplamente conhecido por sua gestão moderna, caldeirão acústico e força extrema em copas" },
        { name: "Bahia", desc: "o esquadrão de aço, primeiro campeão nacional, empurrado por uma das torcidas mais calorosas e festivas do nordeste" },
        { name: "Fortaleza", desc: "o leão do pici, caracterizado por uma ascensão meteórica espetacular, festas de mosaicos gigantes e organização exemplar" },
        { name: "Red Bull Bragantino", desc: "o dinâmico projeto do interior paulista, focado na captação de jovens promessas e em um futebol moderno de alta intensidade" },
        { name: "Cuiabá", desc: "o dourado do Centro-Oeste, representando com muito orgulho o Pantanal na elite nacional em uma moderna arena de Copa do Mundo" },
        { name: "Vitória", desc: "o tradicional leão da barra de Salvador, famoso por sua base reveladora e pela atmosfera de caldeirão do Barradão" },
        { name: "Criciúma", desc: "o tigre de Santa Catarina, dono de uma torcida apaixonada e de uma história de títulos expressivos no sul do país" },
        { name: "Juventude", desc: "o tradicional papo da serra gaúcha, conhecido por jogos históricos sob neblina no Alfredo Jaconi e enorme espírito competitivo" }
    ],
    "🏴󠁧󠁢󠁥󠁮󠁧󠁿 Premier League (ING)": [
        { name: "Manchester City", desc: "a máquina de futebol ultra-tático dominante da Inglaterra, famosa pelo controle de jogo espetacular e inovação coletiva" },
        { name: "Arsenal", desc: "os Gunners de Londres, conhecidos por sua rica tradição de futebol ofensivo vistoso, jovens talentos e história emblemática" },
        { name: "Liverpool", desc: "gigante de Anfield, famoso pela atmosfera mística da torcida cantando 'You'll Never Walk Alone' e pressão defensiva sufocante" },
        { name: "Manchester United", desc: "os Diabos Vermelhos de Old Trafford, um dos clubes mais tradicionais do mundo com um legado gigantesco de craques lendários" },
        { name: "Chelsea", desc: "potência de Londres multicampeã europeia, famosa por campanhas épicas de superação e elencos altamente competitivos" },
        { name: "Tottenham", desc: "os Spurs de Londres, donos de uma arena futurista espetacular e adeptos de um futebol de alta intensidade e transição rápida" },
        { name: "Aston Villa", desc: "clube histórico de Birmingham com título europeu no currículo, empurrado pelo barulhento Villa Park em noites de gala" },
        { name: "Newcastle United", desc: "os Magpies, apoiados por uma das torcidas mais fiéis do norte inglês sob a atmosfera ensurdecedora do St. James' Park" },
        { name: "West Ham United", desc: "os Hammers do leste de Londres, famosos pela tradicional canção das bolhas de sabão e por sua academia reveladora" },
        { name: "Brighton & Hove Albion", desc: "modelo de gestão inteligente na costa sul, praticando um futebol moderno de posse de bola e recrutamento genial" },
        { name: "Wolverhampton Wanderers", desc: "os Wolves, caracterizados por uma marcação agressiva, muita velocidade de contra-ataque e elenco competitivo" },
        { name: "Crystal Palace", desc: "os Eagles de Londres, conhecidos por sua torcida ultra-ativa e calorosa no clássico e intimista Selhurst Park" },
        { name: "Fulham", desc: "o clube mais antigo de Londres, mandando seus jogos no histórico Craven Cottage às margens do Rio Tâmisa" },
        { name: "Everton", desc: "os Toffees de Liverpool, um dos fundadores do futebol inglês, donos de uma rica história de garra e tradição na elite" },
        { name: "Brentford", desc: "os Bees, conhecidos por sua abordagem científica baseada em dados e estatísticas para competir em altíssimo nível na liga" },
        { name: "Nottingham Forest", desc: "bicampeão europeu histórico, empurrado pelo barulho do City Ground em noites de muita tradição e garra" },
        { name: "Bournemouth", desc: "os Cherries da costa sul, famosos por sua superação constante e futebol dinâmico sob comandos técnicos ofensivos" },
        { name: "Leicester City", desc: "os Foxes, eternizados pela maior zebra da história do esporte ao conquistarem a Premier League in 2016" },
        { name: "Ipswich Town", desc: "clube histórico do leste inglês com rica tradição europeia nos anos 80, empurrado pela fanática torcida em Portman Road" },
        { name: "Southampton", desc: "os Saints da costa sul, reconhecidos historicamente por uma das academias de base mais férteis e reveladoras da Inglaterra" }
    ],
    "🇪🇸 La Liga (ESP)": [
        { name: "Real Madrid", desc: "os reis absolutos da Europa, donos de uma dinastia incomparável de títulos continentais e da mística de contratar superestrelas galácticas" },
        { name: "Barcelona", desc: "lar do estilo 'tiki-taka' de posse de bola refinada e da lendária academia La Masia, jogando futebol como uma verdadeira obra de arte" },
        { name: "Atlético de Madrid", desc: "os colchoneros caracterizados pela garra defensiva indomável e apoio ensurdecedor de sua fiel torcida na capital espanhola" },
        { name: "Real Sociedad", desc: "clube basco tradicionalista, conhecido por praticar um futebol ofensivo de excelência e valorizar as categorias de base locais" },
        { name: "Real Betis", desc: "a vibrante equipe verde e branca de Sevilha, famosa por uma torcida apaixonante e jogos cheios de drama e emoção" },
        { name: "Sevilla", desc: "os reis absolutos da UEFA Europa League, conhecidos por crescerem de forma colossal e mística em finais de copas continentais" },
        { name: "Athletic Bilbao", desc: "o orgulho basco tradicional que utiliza estritamente jogadores de sua região, mantendo-se na elite com garra e identidade únicas" },
        { name: "Girona", desc: "a grande sensação da Catalunha, jogando um futebol moderno de posse de bola agressiva e transição veloz que surpreendeu a Europa" },
        { name: "Valencia", desc: "gigante histórico do Mestalla, dono de uma torcida exigente, tradição de títulos importantes e celeiro de grandes craques espanhóis" },
        { name: "Villarreal", desc: "o submarino amarelo, um clube exemplar de uma cidade pequena que conquistou a Europa com futebol organizado e técnico" },
        { name: "Osasuna", desc: "a aguerrida equipe de Pamplona, famosa pela atmosfera de caldeirão hostil de seu estádio El Sadar que intimida os adversários" },
        { name: "Getafe", desc: "clube de colisão tática nos arredores de Madrid, conhecido por sua defesa extremamente sólida e competitividade física intensa" },
        { name: "Celta de Vigo", desc: "os celestes da Galícia, conhecidos por praticar um futebol de transição rápida e revelar atacantes lendários para a liga" },
        { name: "Mallorca", desc: "equipe das belas Ilhas Baleares, jogando com muita disciplina defensiva e contra-ataques rápidos que surpreendem os gigantes" },
        { name: "Rayo Vallecano", desc: "o clube da classe operária de Vallecas, em Madrid, famoso pelo engajamento social de sua torcida e pressão em campo curto" },
        { name: "Las Palmas", desc: "equipe das Ilhas Canárias, tradicionalmente adepta de um futebol de toque de bola envolvente, habilidade e criatividade técnica" },
        { name: "Alavés", desc: "os babazorros do País Basco, caracterizados pela dedicação coletiva, forte jogo aéreo e muita entrega física nos duelos" },
        { name: "Leganés", desc: "equipe de superação constante da região metropolitana de Madrid, empurrada por uma torcida familiar alegre e guerreira" },
        { name: "Real Valladolid", desc: "clube histórico presidido pelo fenômeno Ronaldo, buscando consolidar seu espaço na elite com gestão moderna e futebol dinâmico" },
        { name: "Espanyol", desc: "os pericos de Barcelona, donos de uma rivalidade histórica na Catalunha e com grande tradição de garra na primeira divisão" }
    ],
    "🇮🇹 Serie A (ITA)": [
        { name: "Inter de Milão", desc: "os nerazzurri gigantes do San Siro, conhecidos pela força física implacável e esquemas táticos vencedores na Itália e na Europa" },
        { name: "Juventus", desc: "a Velha Senhora do futebol italiano, recordista absoluta de títulos nacionais com foco extremo em disciplina e mentalidade vencedora" },
        { name: "Milan", desc: "gigante rossonero heptacampeão europeu, dono de um legado histórico de zagueiros e atacantes imortais que moldaram o esporte" },
        { name: "Napoli", desc: "os campeões do sul, empurrados pela paixão febril e histórica da torcida em uma cidade que respira a alma do esporte nacional" },
        { name: "Roma", desc: "os lobos da capital italiana, jogando no histórico Estádio Olímpico com uma torcida apaixonante ligada profundamente às raízes romanas" },
        { name: "Lazio", desc: "clube tradicionalíssimo de Roma com rivalidades históricas de tirar o fôlego e enorme identidade com sua base de torcedores" },
        { name: "Atalanta", desc: "a deusa de Bérgamo, mundialmente aclamada por seu futebol ofensivo espetacular, intensidade física e categorias de base excepcionais" },
        { name: "Fiorentina", desc: "a viola de Florença, dona de uma camisa belíssima e de uma torcida apaixonada que exige um futebol elegante e técnico no Artemio Franchi" },
        { name: "Bologna", desc: "equipe histórica da Emília-Romanha, dona de sete títulos nacionais e que vive um renascimento moderno com futebol inteligente e coletivo" },
        { name: "Torino", desc: "o histórico touro de Turim, marcado por uma das histórias mais lendárias e heróicas do futebol, com torcida extremamente fiel" },
        { name: "Monza", desc: "projeto ambicioso e moderno da Lombardia, que alcançou a elite com investimentos precisos e futebol rápido e dinâmico" },
        { name: "Genoa", desc: "o clube de futebol mais antigo da Itália, mandando seus jogos no pulsante estádio Luigi Ferraris sob o apoio incondicional de sua torcida" },
        { name: "Lecce", desc: "os lobos do sul da Itália, caracterizados pela dedicação tática de seu elenco e pelo calor constante de seus torcedores na região da Apúlia" },
        { name: "Udinese", desc: "clube tradicional de Friuli, famoso por sua ampla rede de olheiros mundial e por revelar talentos internacionais na Serie A" },
        { name: "Verona", desc: "equipe histórica campeã do scudetto nos anos 80, conhecida pelo espírito guerreiro e pela atmosfera hostil criada no estádio Bentegodi" },
        { name: "Cagliari", desc: "o orgulho da ilha da Sardenha, empurrado por uma torcida que representa toda uma região de forma fervorosa e muito competitiva" },
        { name: "Empoli", desc: "fábrica de talentos da Toscana, focada inteiramente no desenvolvimento de jovens jogadores e na manutenção estável na primeira divisão" },
        { name: "Parma", desc: "gigante dos anos 90 que conquistou copas europeias, buscando reescrever sua história gloriosa na Serie A com elenco jovem e técnico" },
        { name: "Como", desc: "equipe localizada no belíssimo lago alpino, atraindo atenções globais com gestão ambiciosa e futebol técnico moderno" },
        { name: "Venezia", desc: "clube da romântica cidade dos canais, famoso mundialmente por suas camisas com design de alta moda e futebol de muita entrega" }
    ],
    "🇩🇪 Bundesliga (ALE)": [
        { name: "Bayern de Munique", desc: "a superpotência dominante da Baviera, famosa por sua mentalidade implacável e presença física assustadora no futebol europeu" },
        { name: "Borussia Dortmund", desc: "famoso pela lendária 'Muralha Amarela' de sua torcida vibrante e por projetar grandes revelações ofensivas mundiais" },
        { name: "Bayer Leverkusen", desc: "a inovadora equipe dos 'aspirinas', famosa por quebrar recordes de invencibilidade com futebol tático extremamente envolvente" },
        { name: "RB Leipzig", desc: "projeto esportivo veloz e dinâmico, focado em transições rápidas de contra-ataque e recrutamento científico de jovens talentos" },
        { name: "Eintracht Frankfurt", desc: "conhecido pela paixão monumental de sua torcida, que invade estádios por toda a Europa nas grandes campanhas de copas" },
        { name: "Stuttgart", desc: "clube tradicional de Baden-Württemberg com futebol ofensivo muito agressivo e enorme apoio de sua apaixonada região" },
        { name: "Freiburg", desc: "modelo de estabilidade tática e integração com a comunidade no sul da Alemanha, praticando futebol coletivo muito organizado" },
        { name: "Hoffenheim", desc: "clube moderno da região metropolitana de Reno-Neckar, conhecido por sua excelente infraestrutura de tecnologia esportiva" },
        { name: "Heidenheim", desc: "o conto de fadas do futebol alemão, subindo das ligas amadoras até a elite com o mesmo treinador por mais de uma década" },
        { name: "Werder Bremen", desc: "gigante do norte alemão, dono de uma torcida entusiasmada e tradicionalmente adepto de um futebol alegre e muito ofensivo" },
        { name: "Augsburg", desc: "equipe bávara de muita dedicação física e solidez defensiva, mantendo-se na elite com muita disciplina e entrega nos duelos" },
        { name: "Wolfsburg", desc: "os lobos, patrocinados pela gigante automotiva, buscando sempre competir nas zonas de classificação europeia com elenco forte" },
        { name: "Borussia Mönchengladbach", desc: "os potros históricos dos anos 70, com uma torcida apaixonada e enorme tradição de futebol ofensivo e veloz" },
        { name: "Union Berlin", desc: "o orgulho da classe operária de Berlim Oriental, famoso por seu estádio construído pelos próprios torcedores e garra defensiva" },
        { name: "Mainz 05", desc: "clube formador famoso por revelar treinadores de classe mundial e por praticar um futebol de muita pressão e intensidade" },
        { name: "Bochum", desc: "equipe de muita raça e dedicação da região do Ruhr, empurrada por um caldeirão acústico que pulsa paixão operária tradicional" },
        { name: "St. Pauli", desc: "o icônico clube de Hamburgo conhecido mundialmente por suas causas sociais, torcida rebelde e atmosfera de festival de rock no estádio" },
        { name: "Holstein Kiel", desc: "os dinâmicos representantes da costa norte alemã, estreando na elite com futebol veloz de transições rápidas" },
        { name: "Schalke 04", desc: "um dos gigantes mais tradicionais do futebol alemão, dono de uma torcida monumental e fanática no coração da região do Ruhr" },
        { name: "Hertha Berlin", desc: "a tradicional 'Velha Senhora' da capital alemã, que manda seus jogos no imponente e histórico Estádio Olímpico de Berlim" }
    ],
    "🇫🇷 Ligue 1 (FRA)": [
        { name: "Paris Saint-Germain", desc: "a potência da capital francesa, recheada de estrelas globais e dominando o cenário nacional com muito estilo no Parque dos Príncipes" },
        { name: "Olympique de Marseille", desc: "o único clube francês campeão da Champions League, empurrado pela paixão ensurdecedora no caldeirão do Velódromo" },
        { name: "Monaco", desc: "a tradicional equipe do luxuoso principado, famosa por formar superestrelas mundiais e praticar um jogo dinâmico e vistoso" },
        { name: "Lyon", desc: "dono de uma das bases formadoras mais prestigiadas da Europa e de uma dinastia de títulos nacionais no início deste século" },
        { name: "Lille", desc: "os 'Dogues', conhecidos por surpreender o país ao conquistar a liga quebrando o favoritismo financeiro de equipes maiores" },
        { name: "Lens", desc: "clube tradicional do norte francês, empurrado por uma torcida operária espetacular e famosa pelo caldeirão acústico de seu estádio" },
        { name: "Rennes", desc: "equipe da brevidade com excelente trabalho nas categorias de base e investimentos sólidos, competindo nas posições europeias" },
        { name: "Nice", desc: "os águias da Riviera Francesa, impulsionados por um projeto ambicioso para desafiar o topo do futebol francês com futebol tático" },
        { name: "Reims", desc: "histórico clube semifinalista europeu nos anos 50, que vive um renascimento moderno com jogo rápido de transições velozes" },
        { name: "Toulouse", desc: "equipe do sul da França famosa por sua gestão baseada em análise de dados estatísticos de ponta e futebol inteligente" },
        { name: "Montpellier", desc: "o time do sul campeão histórico em 2012, conhecido pela garra física extrema e por revelar ótimas atacantes para a liga" },
        { name: "Strasbourg", desc: "representante da Alsácia na fronteira, empurrado por uma torcida fanática que lota o estádio com cantos incessantes" },
        { name: "Nantes", desc: "os canários históricos do futebol francês, donos de oito títulos nacionais e conhecidos pelo estilo de jogo tradicionalmente coletivo" },
        { name: "Le Havre", desc: "o clube formador mais antigo da França, conhecido por revelar campeões mundiais em sua prestigiada academia de base" },
        { name: "Brest", desc: "a grande surpresa da Bretanha, conquistando vaga histórica na Champions League com futebol de muita união coletiva e raça" },
        { name: "Auxerre", desc: "clube histórico que revelou lendas do futebol francês, retornando à elite com foco em disciplina e organização defensiva" },
        { name: "Angers", desc: "equipe de muita raça e dedicação coletiva do Vale do Loire, buscando se consolidar na elite com futebol tático disciplinado" },
        { name: "Saint-Étienne", desc: "o clube mais vezes campeão francês ao lado do PSG, dono de uma história gloriosa e de uma das torcidas mais fanáticas do país" },
        { name: "Bordeaux", desc: "gigante tradicionalíssimo do futebol francês, dono de seis títulos nacionais e de um legado imenso de craques que marcaram época" },
        { name: "Metz", desc: "equipe tradicional da região da Lorena, conhecida por sua dedicação competitiva e por ser um celeiro fértil de jovens atletas" }
    ],
    "🇺🇸 MLS (EUA)": [
        { name: "Inter Miami", desc: "a franquia da Flórida que se tornou o centro das atenções mundiais do futebol, atraindo lendas históricas sob o sol de Miami" },
        { name: "LA Galaxy", desc: "uma das marcas mais tradicionais e vitoriosas da MLS, pioneira em trazer lendas europeias de primeira linha para Hollywood" },
        { name: "LAFC", desc: "equipe moderna e inovadora de Los Angeles com torcida fanática, jogos estilo espetáculo e futebol ofensivo dinâmico" },
        { name: "New York City FC", desc: "clube cosmopolita pertencente ao City Football Group, jogando no coração da maior e mais influente metrópole do planeta" },
        { name: "Seattle Sounders", desc: "dono de uma das maiores médias de público dos EUA e tradição de títulos importantes com apoio em massa da torcida esmeralda" },
        { name: "Orlando City", desc: "os 'Leões' da Flórida, famosos por sua comunidade vibrante de torcedores roxos e forte ligação com o futebol brasileiro" },
        { name: "Columbus Crew", desc: "um dos fundadores da liga, multicampeão conhecido por seu jogo de posse refinado e torcida apaixonada em Ohio" },
        { name: "FC Cincinnati", desc: "equipe em rápida ascensão em Ohio, dona de uma torcida enérgica e futebol ofensivo baseado em transições intensas" },
        { name: "Philadelphia Union", desc: "reconhecido por sua excelente academia de jovens e modelo sustentável de futebol focado em intensidade coletiva" },
        { name: "Nashville SC", desc: "equipe do Tennessee caracterizada por uma organização defensiva impecável e grande apoio na capital da música country" },
        { name: "Atlanta United", desc: "potência do sul que quebrou recordes de público da MLS, mandando jogos no espetacular Mercedes-Benz Stadium lotado" },
        { name: "New York Red Bulls", desc: "equipe de Nova Jersey conhecida por sua pressão alta sufocante, intensidade física e style de jogo de transição veloz" },
        { name: "Portland Timbers", desc: "famoso pela torcida ultra-vibrante de Oregon que corta um tronco de madeira real a cada gol marcado em casa" },
        { name: "Sporting Kansas City", desc: "clube tradicional do Centro-Oeste americano, jogando em um belíssimo caldeirão com futebol tático disciplinado" },
        { name: "Austin FC", desc: "equipe do Texas com uma das atmosferas de estádio mais artísticas e festivas da liga, cantando sem parar nos jogos" },
        { name: "Houston Dynamo", desc: "os laranjas do Texas, com histórico de títulos e conhecidos pelo futebol físico e muito competitivo sob altas temperaturas" },
        { name: "Real Salt Lake", desc: "equipe de Utah com excelente rendimento em casa devido à altitude e forte espírito coletivo de garra e dedicação" },
        { name: "Vancouver Whitecaps", desc: "tradicional equipe canadense da MLS na bela costa do Pacífico, jogando com muita velocidade nos contra-ataques" },
        { name: "Charlotte FC", desc: "franquia da Carolina do Norte empurrada por grandes públicos em seu estádio gigante e futebol vertical focado no ataque" },
        { name: "St. Louis City SC", desc: "equipe que estreou de forma espetacular na liga, empurrada por uma cidade com rica tradição histórica de futebol" }
    ],
    "🇯🇵 J1 League (JPN)": ["Kawasaki Frontale", "Yokohama F. Marinos", "Urawa Red Diamonds", "Vissel Kobe", "Sanfrecce Hiroshima", "Kashima Antlers", "Nagoya Grampus", "Cerezo Osaka", "Gamba Osaka", "FC Tokyo", "Consadole Sapporo", "Avispa Fukuoka", "Sagan Tosu", "Kyoto Sanga", "Shonan Bellmare", "Albirex Niigata", "Kashiwa Reysol", "Yokohama FC", "Tokyo Verdy", "Machida Zelvia"],
    "🇦🇷 Liga Profesional (ARG)": ["River Plate", "Boca Juniors", "Racing Club", "Independiente", "San Lorenzo", "Vélez Sarsfield", "Estudiantes de La Plata", "Gimnasia y Esgrima", "Newell's Old Boys", "Rosario Central", "Club Atlético Huracán", "Club Atlético Lanús", "Club Atlético Banfield", "Talleres de Córdoba", "Belgrano de Córdoba", "Defensa y Justicia", "Argentinos Juniors", "Colón de Santa Fe", "Unión de Santa Fe", "Atlético Tucumán"],
    "🇲🇽 Liga MX (MEX)": ["Club América", "Chivas Guadalajara", "Cruz Azul", "Pumas UNAM", "Tigres UANL", "CF Monterrey", "Deportivo Toluca", "CF Pachuca", "Santos Laguna", "Atlas FC", "Club León", "Club Tijuana", "Club Puebla", "Club Necaxa", "Querétaro FC", "Mazatlán FC", "Atlético San Luis", "FC Juárez", "Atlante FC", "Monarcas Morelia"],
    "🇷🇺 Premier League (RUS)": ["Zenit St. Petersburg", "Spartak Moscow", "CSKA Moscow", "Lokomotiv Moscow", "FK Krasnodar", "Dynamo Moscow", "FK Rostov", "Akhmat Grozny", "Krylya Sovetov", "FK Sochi", "Ural Yekaterinburg", "Pari NN", "FK Orenburg", "Baltika Kaliningrad", "Rubin Kazan", "Fakel Voronezh", "Torpedo Moscow", "FK Khimki", "Anzhi Makhachkala", "Alania Vladikavkaz"]
};


const footballPositions = [
    { name: "Goleiro", desc: "o guardião das traves. O último bastião de defesa, responsável por defesas elásticas impressionantes e por liderar a zaga de trás" },
    { name: "Zagueiro", desc: "a rocha defensiva. Um defensor físico e tático imbatível nos combates terrestres e no jogo aéreo, protegendo a área a todo custo" },
    { name: "Lateral Esquerdo", desc: "o motor do flanco esquerdo. Veloz e disciplinado, apoia o ataque com cruzamentos precisos na área e retorna rapidamente para defender" },
    { name: "Lateral Direito", desc: "o motor do flanco direito. Domina a ala direita com arrancadas explosivas, cruzamentos na linha de fundo e combate na marcação direta" },
    { name: "Volante", desc: "o cão de guarda da intermediária. Destrói o jogo ofensivo do adversário com desarmes precisos e organiza a saída de bola da defesa" },
    { name: "Meio-Campo", desc: "o arquiteto do jogo. Controla o ritmo da partida, distribui passes curtos e longos e dita a transição precisa entre defesa e ataque" },
    { name: "Meia-Armador", desc: "o gênio criativo do time. O camisa 10 clássico que enxerga jogadas onde ninguém mais vê, com dribles curtos e passes açucarados" },
    { name: "Ponta Esquerda", desc: "o ponta insinuante. Dono de dribles velozes e cortes diagonais para dentro da área, buscando sempre a finalização ao gol adversário" },
    { name: "Ponta Direito", desc: "o ponta de velocidade. Explora o corredor direito da área com velocidade absurda, buscando infiltrações ou assistências para o centro da área" },
    { name: "Centroavante", desc: "o finalizador implacável. O camisa 9 clássico, oportunista na área, fisicamente forte e letal em qualquer bola aérea ou rebote" }
];

const proAges = [
    { name: "16 anos", desc: "um jovem prodígio absoluto, estreando no time profissional ainda adolescente e quebrando recordes históricos de precocidade" },
    { name: "17 anos", desc: "uma revelação brilhante, conquistando a titularidade no elenco de cima com técnica refinada e maturidade precoce" },
    { name: "18 anos", desc: "o momento ideal de transição, assinando o primeiro contrato profissional assim que atingiu a maioridade oficial" },
    { name: "19 anos", desc: "um talento lapidado na persistência, subindo da base após se destacar intensamente nos torneios nacionais de juniores" },
    { name: "20 anos", desc: "um jogador de evolução consistente, superando a grande concorrência da base com muito esforço e solidez técnica" },
    { name: "21 anos", desc: "um atleta pronto e muito amadurecido, completando todo o ciclo de base para estrear com grande força física e mental" }
];

const heights = [
    { name: "1,55 m", desc: "um centro de gravidade baixíssimo e equilíbrio corporal perfeito, tornando você um verdadeiro pesadelo para os defensores devido à sua agilidade absurda em espaços confinados" },
    { name: "1,60 m", desc: "um drible curto desconcertante e velocidade de reação fantástica, permitindo que você acelere instantaneamente e escape da marcação em frações de segundo" },
    { name: "1,65 m", desc: "a agilidade clássica e fluidez de movimento típica dos armadores mais criativos, facilitando mudanças rápidas de direção sem perder o controle da bola" },
    { name: "1,70 m", desc: "a estatura de lendas clássicas do futebol, oferecendo um balanço perfeito entre agilidade, arrancada explosiva e controle preciso em velocidade sob pressão" },
    { name: "1,75 m", desc: "uma estatura extremamente equilibrada e versátil, concedendo flexibilidade tática para competir tanto na velocidade quanto no vigor físico em qualquer faixa do gramado" },
    { name: "1,80 m", desc: "um porte físico moderno de muita força e dinamismo, ideal para sustentar combates físicos sem perder a agilidade e a facilidade de condução de bola" },
    { name: "1,85 m", desc: "uma estatura imponente que combina passadas largas e elegantes com excelente vigor, ideal para cobrir grandes áreas del campo com facilidade" },
    { name: "1,90 m", desc: "uma presença física dominante com grande impulsão e força, ideal para ditar o ritmo no combate corpo a corpo e dominar o jogo aéreo na defesa ou no ataque" },
    { name: "1,95 m", desc: "uma torre colossal de alcance de passada gigantesco, oferecendo uma vantagem aérea incontestável e intimidando qualquer defensor nas jogadas de bola parada" },
    { name: "2,00 m", desc: "um verdadeiro gigante dos gramados, operando como um paredão intransponível que impõe uma superioridade física e aérea inigualável contra qualquer adversário" }
];

const attributeTiers = [
    { name: "1/10 - Extremamente Ruim", weight: 4.0, rarity: "Comum", color: "#1e293b", desc: "um nível bastante instável e de iniciante, exigindo muita superação e treinos diários para aprimoramento" },
    { name: "2/10 - Muito Ruim", weight: 6.0, rarity: "Comum", color: "#273549", desc: "uma aptidão modesta em campo, necessitando de inteligência tática compensatória para suprir a deficiência técnica" },
    { name: "3/10 - Ruim", weight: 8.0, rarity: "Incomum", color: "#143d25", desc: "uma qualidade ligeiramente abaixo da média, exigindo posicionamento inteligente e esforço dobrado nos combates" },
    { name: "4/10 - Mediano", weight: 18.0, rarity: "Incomum", color: "#14404c", desc: "um rendimento estável e seguro, executando as tarefas táticas básicas com tranquilidade e sem riscos" },
    { name: "5/10 - Bom", weight: 20.0, rarity: "Mediano", color: "#142d4c", desc: "uma qualidade de destaque na liga, servindo de forma sólida nos passes e dando boa fluidez ao jogo" },
    { name: "6/10 - Muito Bom", weight: 15.0, rarity: "Raro", color: "#2d144c", desc: "um futebol técnico diferenciado, superando a maioria dos marcadores da liga com arrancadas inteligentes" },
    { name: "7/10 - Excelente", weight: 10.0, rarity: "Épico", color: "#3b0764", desc: "uma habilidade técnica brilhante e decisiva, quebrando linhas defensivas e gerando chances reais de gols" },
    { name: "8/10 - Classe Mundial", weight: 5.0, rarity: "Lendário", color: "#4c2d14", desc: "um talento cobiçado pelos maiores clubes do planeta, dominando partidas de alta pressão internacional" },
    { name: "9/10 - Lendário", weight: 3.0, rarity: "Mítico", color: "#4c141d", desc: "uma maestria mágica incomparável na história da liga, arrancando aplausos de pé até mesmo da torcida adversária" },
    { name: "10/10 - Rank GOAT", weight: 1.5, rarity: "Divino", color: "#4d1a3a", desc: "o topo absoluto da história do esporte mundial, comparável apenas às maiores lendas de todos os tempos" }
];

const proSeasons = [
    { name: "10 temporadas", desc: "uma carreira focada e objetiva, ideal para demonstrar intensidade competitiva e planejar uma transição de vida precoce fora das quatro linhas" },
    { name: "11 temporadas", desc: "uma jornada profissional consolidada, demonstrando consistência técnica e desfrutando de ótimas fases em grandes campeonatos" },
    { name: "12 temporadas", desc: "uma durabilidade atlética digna de nota, mantendo a regularidade e servindo de referência tática para os atletas mais jovens do elenco" },
    { name: "13 temporadas", desc: "uma bela história de dedicação ao esporte, acumulando experiência de vestiário e vivenciando diversas fases do futebol nacional" },
    { name: "14 temporadas", desc: "uma carreira longa e muito respeitável, superando lesões e mantendo o alto nível de competitividade física ao longo dos anos" },
    { name: "15 temporadas", desc: "uma trajetória grandiosa e marcante, ultrapassando a marca histórica de uma década e meia de dedicação profissional de elite" },
    { name: "16 temporadas", desc: "uma impressionante marca de longevidade, operando como referência técnica incontestável por onde passa nos gramados mundiais" },
    { name: "17 temporadas", desc: "uma carreira espetacular e duradoura, acumulando incontáveis histórias, clássicos emocionantes e bagagem competitiva exemplar" },
    { name: "18 temporadas", desc: "um verdadeiro veterano lendário do esporte, mantendo o respeito de companheiros e rivais com um vigor físico de se admirar" },
    { name: "19 temporadas", desc: "uma durabilidade atlética quase mítica no futebol moderno, ultrapassando gerações e permanecendo ativo em alto rendimento competitivo" },
    { name: "20 temporadas", desc: "duas décadas completas dedicadas de corpo e alma ao esporte! Uma lenda viva e imortal dos gramados, respeitada por toda a história do futebol" }
];

const proClubs = [
    { name: "1 clube", desc: "o maior exemplo de lealdade clássica ao esporte, tornando-se um verdadeiro 'One-Club Man' e entrando para a história como lenda eterna de uma única camisa" },
    { name: "2 clubes", desc: "uma trajetória de muito respeito e identificação profunda, dividindo a sua história e paixão entre duas grandes torcidas apaixonadas" },
    { name: "3 clubes", desc: "uma carreira muito equilibrada e inteligente, vivenciando diferentes filosofias de jogo e construindo legados em três sedes esportivas de peso" },
    { name: "4 clubes", desc: "uma carreira dinâmica e rica em cenários, colecionando experiências e grandes amizades em quatro vestiários diferentes" },
    { name: "5 clubes", desc: "um jogador rodado e respeitado por onde passa, espalhando liderança tática e conquistas por cinco escudos diferentes" },
    { name: "6 clubes", desc: "um autêntico nômade dos gramados, acumulando histórias fascinantes e bagagem de vestiário por seis camisas diferentes do futebol" }
];

const socialClasses = [
    { name: "Classe Pobre", value: "pobre", weight: 35, gradient: ["#451a03", "#1c0a00"], color: "#f97316" },
    { name: "Classe Média", value: "media", weight: 45, gradient: ["#1e3a8a", "#0f172a"], color: "#3b82f6" },
    { name: "Classe Alta", value: "alta", weight: 20, gradient: ["#14532d", "#052e16"], color: "#22c55e" }
];

const stepSubtitles = {
    pt: [
        "Etapa 1: Gire a roleta para descobrir em qual continente você irá nascer!",
        "Etapa 2: Gire a roleta para descobrir o seu país de nascimento!",
        "Etapa 3: Gire a roleta para descobrir a sua estatura física!",
        "Etapa 4: Gire a roleta para descobrir a sua idade de estreia profissional!",
        "Etapa 5: Gire a roleta para descobrir a sua posição ideal nos gramados!",
        "Etapa 6: Gire a roleta para descobrir o seu atributo de velocidade!",
        "Etapa 7: Gire a roleta para descobrir o seu atributo de finalização!",
        "Etapa 8: Gire a roleta para descobrir o seu atributo de drible!",
        "Etapa 9: Gire a roleta para descobrir o seu atributo de passe!",
        "Etapa 10: Gire a roleta para descobrir o seu atributo de força física!",
        "Etapa 11: Gire a roleta para descobrir o seu atributo de defesa!",
        "Etapa 12: Gire a roleta para descobrir quantas temporadas durará sua carreira!",
        "Etapa 13: Gire a roleta para descobrir quantos clubes você defenderá!",
        "Etapa 14: Carreira em andamento! Acompanhe seus sorteios de clubes e seleção!"
    ],
    en: [
        "Step 1: Spin the wheel to discover which continent you will be born in!",
        "Step 2: Spin the wheel to discover your birth country!",
        "Step 3: Spin the wheel to discover your physical height!",
        "Step 4: Spin the wheel to discover your professional debut age!",
        "Step 5: Spin the wheel to discover your playing position!",
        "Step 6: Spin the wheel to discover your speed attribute!",
        "Step 7: Spin the wheel to discover your finishing attribute!",
        "Step 8: Spin the wheel to discover your dribbling attribute!",
        "Step 9: Spin the wheel to discover your passing attribute!",
        "Step 10: Spin the wheel to discover your physical strength!",
        "Step 11: Spin the wheel to discover your defending attribute!",
        "Step 12: Spin the wheel to discover how many seasons you will play!",
        "Step 13: Spin the wheel to discover how many clubs you will defend!",
        "Step 14: Career in progress! Follow your club contract drafts and international caps!"
    ],
    es: [
        "Etapa 1: ¡Gira la ruleta para descubrir en qué continente nacerás!",
        "Etapa 2: ¡Gira la ruleta para descubrir tu país de nacimiento!",
        "Etapa 3: ¡Gira la ruleta para descubrir tu estatura física!",
        "Etapa 4: ¡Gira la ruleta para descubrir tu edad de debut profesional!",
        "Etapa 5: ¡Gira la ruleta para descubrir tu posición ideal en el campo!",
        "Etapa 6: ¡Gira la ruleta para descubrir tu atributo de velocidad!",
        "Etapa 7: ¡Gira la ruleta para descubrir tu atributo de finalización!",
        "Etapa 8: ¡Gira la ruleta para descubrir tu atributo de regate!",
        "Etapa 9: ¡Gira la ruleta para descubrir tu atributo de pase!",
        "Etapa 10: ¡Gira la ruleta para descubrir tu fuerza física!",
        "Etapa 11: ¡Gira la ruleta para descubrir tu atributo de defensa!",
        "Etapa 12: ¡Gira la ruleta para descubrir cuántas temporadas durará tu carrera!",
        "Etapa 13: ¡Gira la ruleta para descubrir cuántos clubes defenderás!",
        "Etapa 14: ¡Carrera en curso! Sigue tus sorteos de clubes y selección nacional!"
    ],
    ja: [
        "ステップ 1: ルーレットを回して、生まれる大陸を決定しましょう！",
        "ステップ 2: ルーレットを回して、あなたの出身国を決定しましょう！",
        "ステップ 3: ルーレットを回して、あなたの身長を決定しましょう！",
        "ステップ 4: ルーレットを回して、あなたのプロデビュー年齢を決定しましょう！",
        "ステップ 5: ルーレットを回して、ピッチ上でのポジションを決定しましょう！",
        "ステップ 6: ルーレットを回して、スピード属性を決定しましょう！",
        "ステップ 7: ルーレットを回して、決定力属性を決定しましょう！",
        "ステップ 8: ルーレットを回して、ドリブル属性を決定しましょう！",
        "ステップ 9: ルーレットを回して、パス属性を決定しましょう！",
        "ステップ 10: ルーレットを回して、フィジカル強度の属性を決定しましょう！",
        "ステップ 11: ルーレットを回して、ディフェンス属性を決定しましょう！",
        "ステップ 12: ルーレットを回して、現役シーズン数を決定しましょう！",
        "ステップ 13: ルーレットを回して、所属するクラブ数を決定しましょう！",
        "ステップ 14: キャリア進行中！クラブ移籍のドラフトと代表戦を追いかけましょう！"
    ],
    zh: [
        "步骤 1：旋转轮盘，探索你出生的洲！",
        "步骤 2：旋转轮盘，探索你的出生国家！",
        "步骤 3：旋转轮盘，探索你的身高！",
        "步骤 4：旋转轮盘，探索你的职业首秀年龄！",
        "步骤 5：旋转轮盘，探索你的场上位置！",
        "步骤 6：旋转轮盘，探索你的速度属性！",
        "步骤 7：旋转轮盘，探索你的射门属性！",
        "步骤 8：旋转轮盘，探索你的盘带属性！",
        "步骤 9：旋转轮盘，探索你的传球属性！",
        "步骤 10：旋转轮盘，探索你的力量属性！",
        "步骤 11：旋转轮盘，探索你的防守属性！",
        "步骤 12：旋转轮盘，探索你的生涯赛季数！",
        "步骤 13：旋转轮盘，探索你的所属俱乐部数！",
        "步骤 14：生涯正在进行！关注你的俱乐部签约与国家队征程！"
    ]
};

// ==========================================
// STATE VARIABLES & DOM SELECTIONS
// ==========================================
let audioCtx = null;
let currentLang = "pt";
let copasJogadasAnos = [];
let copasGanhasAnos = [];

let selectedContinent = null;
let selectedCountry = null;
let selectedHeight = null;
let selectedAge = null;
let selectedPosition = null;
let selectedSpeed = null;
let selectedFinishing = null;
let selectedDribbling = null;
let selectedPassing = null;
let selectedStrength = null;
let selectedDefending = null;
let selectedSeasons = null;
let selectedClubs = null;
let selectedSocialClass = null;
let selectedEvolutionModifier = null;

let currentStep = 0;
let isSpinning = false;
let currentAngle = 0;
let animationFrameId = null;
let lastTickSector = -1;
let currentPlayerAge = 18;
let isWaitingToAdvance = false;
let nextAdvanceCallback = null;
let playerCardName = "INSIRA SEU NOME";
let hasQueuedTransition = false;

// Confetti variables
let confettiActive = false;
let confettiSpawning = false;
let confettiParticles = [];
const confettiColors = ["#ff5f6d", "#ffc371", "#12c2e9", "#c471ed", "#11998e", "#38ef7d", "#f5af19", "#e65c00", "#8a2387", "#e94057", "#00c6ff", "#0072ff"];

// Career Loop State Variables
let selectedCareerLeague = null;
let selectedCareerTeam = null;
let selectedCareerYears = 0;
let wonLeague = false;
let leagueTitlesCount = 0;
let wonCup = false;
let cupTitlesCount = 0;
let wonContinental = false;
let continentalTitlesCount = 0;
let selectedContinentalTournament = null;
let wonIntercontinental = false;
let intercontinentalTitlesCount = 0;
let wonWorldClubCup = false;
let worldClubCupTitlesCount = 0;
let improvedAttributes = false;
let numImprovedAttributes = 0;
let remainingAttributeImprovements = 0;
let numDeclinedAttributes = 0;
let remainingAttributeDeclines = 0;
let currentClubIndex = 0;
let currentSubStep = 0;
let remainingSeasons = 0;
let totalClubsCount = 0;
let careerHistory = [];

// New Market Value and Age variables
let selectedMarketValue = null;
let peakMarketValueRaw = 0;
let peakMarketValueFormatted = "€0";
let selectedClubGoals = 0;
let selectedClubAssists = 0;
let selectedClubCleanSheets = 0;

let globalTopTierWinningYears = [];
let intercontinentalEligibleCount = 0;
let cwcEligibleCount = 0;
let selectedRetirementReason = null;

// Step 14: International Career & Individual Awards State Variables
let convocandoSelecao = false;
let jogouCopaMundo = false;
let quantidadeCopasDisputadas = 0;
let ganhouContinentalSelecoes = false;
let titulosContinentalSelecoesCount = 0;
let ganhouCopaMundo = false;
let titulosCopaMundoCount = 0;
let ganhouBolaDeOuro = false;
let bolaDeOuroCount = 0;
let selectedBallonDorPlacement = null;
let selectedCareerGoals = 0;
let selectedCareerAssists = 0;
let selectedGoalsRange = null;
let selectedAssistsRange = null;
let selectedCareerCleanSheets = 0;
let selectedCleanSheetsRange = null;

// Selection transition variables
let pendingSelectionTournaments = [];
let currentSelectionTournamentIndex = 0;
let currentSelectionSubStep = 0;
let inSelectionTransition = false;
let currentCalendarYear = 2026;

// 3. DOM Elements
const canvas = document.getElementById("wheelCanvas");
const ctx = canvas.getContext("2d");
const spinBtn = document.getElementById("spinBtn");
const pointer = document.querySelector(".roulette-pointer");
const statusText = document.getElementById("statusText");
const appTitle = document.getElementById("app-title");
const appSubtitle = document.getElementById("app-subtitle");
const resetJourneyBtn = document.getElementById("resetJourneyBtn");

// Result Boxes
const boxContinent = document.getElementById("box-continent");
const boxCountry = document.getElementById("box-country");
const boxHeight = document.getElementById("box-height");
const boxAge = document.getElementById("box-age");
const boxPosition = document.getElementById("box-position");
const boxSpeed = document.getElementById("box-speed");
const boxFinishing = document.getElementById("box-finishing");
const boxDribbling = document.getElementById("box-dribbling");
const boxPassing = document.getElementById("box-passing");
const boxStrength = document.getElementById("box-strength");
const boxDefending = document.getElementById("box-defending");
const boxSeasons = document.getElementById("box-seasons");
const boxClubs = document.getElementById("box-clubs");
const boxLeague = document.getElementById("box-league");
const boxTeam = document.getElementById("box-team");

// Tables
const speedTableSection = document.getElementById("speedTableSection");
const seasonsTableSection = document.getElementById("seasonsTableSection");

// Modal
const resultModal = document.getElementById("resultModal");
const destinyStory = document.getElementById("destinyStory");
const summaryContinent = document.getElementById("summaryContinent");
const summaryCountry = document.getElementById("summaryCountry");
const summaryHeight = document.getElementById("summaryHeight");
const summaryAge = document.getElementById("summaryAge");
const summaryPosition = document.getElementById("summaryPosition");
const summarySpeed = document.getElementById("summarySpeed");
const summaryFinishing = document.getElementById("summaryFinishing");
const summaryDribbling = document.getElementById("summaryDribbling");
const summaryPassing = document.getElementById("summaryPassing");
const summaryStrength = document.getElementById("summaryStrength");
const summaryDefending = document.getElementById("summaryDefending");
const summarySeasons = document.getElementById("summarySeasons");
const summaryClubs = document.getElementById("summaryClubs");
const summaryLeague = document.getElementById("summaryLeague");
const summaryTeam = document.getElementById("summaryTeam");

const tabBtns = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");
const closeModalBtn = document.getElementById("closeModalBtn");

const confettiCanvas = document.getElementById("confettiCanvas");
const ctxConfetti = confettiCanvas.getContext("2d");

class ConfettiParticle {
    constructor() {
        this.x = Math.random() * confettiCanvas.width;
        this.y = Math.random() * -confettiCanvas.height - 20;
        this.size = Math.random() * 8 + 6;
        this.color = confettiColors[Math.floor(Math.random() * confettiColors.length)];
        this.speedX = Math.random() * 4 - 2;
        this.speedY = Math.random() * 5 + 4;
        this.rotation = Math.random() * 360;
        this.rotationSpeed = Math.random() * 4 - 2;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.rotation += this.rotationSpeed;

        if (this.y > confettiCanvas.height) {
            if (confettiSpawning) {
                this.y = -20;
                this.x = Math.random() * confettiCanvas.width;
            } else {
                this.y = 99999;
            }
        }
    }

    draw() {
        ctxConfetti.save();
        ctxConfetti.translate(this.x, this.y);
        ctxConfetti.rotate((this.rotation * Math.PI) / 180);
        ctxConfetti.fillStyle = this.color;
        ctxConfetti.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
        ctxConfetti.restore();
    }
}

function getTranslatedHeightValue(heightStr) {
    if (!heightStr) return "";
    if (currentLang === "en" || currentLang === "ja" || currentLang === "zh") {
        return heightStr.replace(",", ".");
    }
    return heightStr;
}

function getTranslatedAgeValue(ageStr) {
    if (!ageStr) return "";
    const match = ageStr.match(/^(\d+)\s*(anos|ano)?$/i);
    if (!match) return ageStr;
    const num = match[1];
    if (currentLang === "en") {
        return `${num} years old`;
    } else if (currentLang === "es") {
        return `${num} años`;
    } else if (currentLang === "ja") {
        return `${num}歳`;
    } else if (currentLang === "zh") {
        return `${num}岁`;
    } else {
        return `${num} anos`;
    }
}

function getTranslatedAttributeValue(attrStr) {
    if (!attrStr) return "";
    const match = attrStr.match(/^(\d+\/10)\s+-\s+(.*?)\s*\((.*?)\)$/);
    if (!match) {
        const simpleMatch = attrStr.match(/^(\d+\/10)\s+-\s+(.*?)$/);
        if (simpleMatch) {
            const score = simpleMatch[1];
            const desc = simpleMatch[2];
            const transDesc = translateTerm("attributes", desc);
            return `${score} - ${transDesc}`;
        }
        return attrStr;
    }
    const score = match[1];
    const desc = match[2];
    const rarity = match[3];
    const transDesc = translateTerm("attributes", desc);
    const transRarity = translateTerm("rarities", rarity);
    return `${score} - ${transDesc} (${transRarity})`;
}

function getTranslatedSeasonsValue(seasonsStr) {
    if (!seasonsStr) return "";
    const match = seasonsStr.match(/^(\d+)\s*(temporadas|temporada)?$/i);
    if (!match) return seasonsStr;
    const num = parseInt(match[1], 10);
    if (currentLang === "en") {
        return num === 1 ? "1 season" : `${num} seasons`;
    } else if (currentLang === "es") {
        return num === 1 ? "1 temporada" : `${num} temporadas`;
    } else if (currentLang === "ja") {
        return `${num}シーズン`;
    } else if (currentLang === "zh") {
        return `${num}个赛季`;
    } else {
        return num === 1 ? "1 temporada" : `${num} temporadas`;
    }
}

function getTranslatedClubsValue(clubsStr) {
    if (!clubsStr) return "";
    const match = clubsStr.match(/^(\d+)\s*(clubes|clube)?$/i);
    if (!match) return clubsStr;
    const num = parseInt(match[1], 10);
    if (currentLang === "en") {
        return num === 1 ? "1 club" : `${num} clubs`;
    } else if (currentLang === "es") {
        return num === 1 ? "1 club" : `${num} clubes`;
    } else if (currentLang === "ja") {
        return `${num}クラブ`;
    } else if (currentLang === "zh") {
        return `${num}家俱乐部`;
    } else {
        return num === 1 ? "1 clube" : `${num} clubes`;
    }
}

function getTranslatedValue(boxId, rawValue) {
    if (!rawValue) return "";
    switch (boxId) {
        case "box-continent":
            return translateTerm("continents", rawValue);
        case "box-country":
            return translateTerm("countries", rawValue);
        case "box-height":
            return getTranslatedHeightValue(rawValue);
        case "box-age":
            return getTranslatedAgeValue(rawValue);
        case "box-position":
            return translateTerm("positions", rawValue);
        case "box-speed":
        case "box-finishing":
        case "box-dribbling":
        case "box-passing":
        case "box-strength":
        case "box-defending":
            return getTranslatedAttributeValue(rawValue);
        case "box-seasons":
            return getTranslatedSocialClassName(rawValue, currentLang);
        case "box-clubs":
            return getTranslatedModifierName(rawValue, currentLang);
        default:
            return rawValue;
    }
}

function getHeightOptions() {
    const country = selectedCountry ? selectedCountry.name : "Brasil";
    const tallCountries = ["Holanda", "Alemanha", "Croácia", "Bélgica", "Rússia", "Ucrânia"];
    const shortCountries = [
        "Chile", "Colômbia", "Venezuela", "México", "Japão", "China", 
        "Índia", "Bangladesh", "Indonésia", "Paquistão", "Filipinas", 
        "Papua Nova Guiné", "Fiji"
    ];
    
    let weights = [];
    if (tallCountries.includes(country)) {
        weights = [1, 2, 5, 12, 25, 25, 15, 10, 4, 1];
    } else if (shortCountries.includes(country)) {
        weights = [10, 20, 25, 20, 12, 8, 3, 1, 0.5, 0.5];
    } else {
        weights = [3, 8, 15, 25, 25, 12, 7, 3, 1, 1];
    }
    
    return heights.map((h, idx) => {
        return {
            ...h,
            weight: weights[idx]
        };
    });
}

function getSocialClassOptions() {
    const country = selectedCountry ? selectedCountry.name : "Brasil";
    const highIncome = [
        "Holanda", "Alemanha", "França", "Reino Unido", "Bélgica", 
        "Estados Unidos", "Canadá", "Japão", "Austrália", "Nova Zelândia"
    ];
    const lowIncome = [
        "Venezuela", "Nigéria", "Senegal", "Camarões", "R.D. Congo", 
        "Etiópia", "Índia", "Bangladesh", "Indonésia", "Paquistão", 
        "Filipinas", "Papua Nova Guiné"
    ];
    
    let pobreW = 35, mediaW = 45, altaW = 20;
    if (highIncome.includes(country)) {
        pobreW = 10;
        mediaW = 60;
        altaW = 30;
    } else if (lowIncome.includes(country)) {
        pobreW = 65;
        mediaW = 30;
        altaW = 5;
    }
    
    return [
        { name: "Classe Pobre", value: "pobre", weight: pobreW, gradient: ["#451a03", "#1c0a00"], color: "#f97316" },
        { name: "Classe Média", value: "media", weight: mediaW, gradient: ["#1e3a8a", "#0f172a"], color: "#3b82f6" },
        { name: "Classe Alta", value: "alta", weight: altaW, gradient: ["#14532d", "#052e16"], color: "#22c55e" }
    ];
}

function getEvolutionModifierOptions() {
    const sClass = selectedSocialClass ? selectedSocialClass.value : "media";
    let wLow = 20, wMod = 60, wHigh = 20;
    if (sClass === "pobre") {
        wLow = 60; wMod = 30; wHigh = 10;
    } else if (sClass === "alta") {
        wLow = 10; wMod = 30; wHigh = 60;
    }
    return [
        { name: "Evoluiu Pouco (-1)", value: -1, weight: wLow, gradient: ["#7f1d1d", "#450a0a"], color: "#ef4444" },
        { name: "Evoluiu Moderado (0)", value: 0, weight: wMod, gradient: ["#475569", "#1e293b"], color: "#94a3b8" },
        { name: "Evoluiu Muito (+1)", value: 1, weight: wHigh, gradient: ["#14532d", "#064e3b"], color: "#10b981" }
    ];
}

function getAdjustedAttribute(winner) {
    const modifierVal = (selectedEvolutionModifier && typeof selectedEvolutionModifier.value === 'number') ? selectedEvolutionModifier.value : 0;
    const currentIndex = attributeTiers.findIndex(t => t.name === winner.name);
    if (currentIndex === -1) return winner;
    const adjustedIndex = Math.max(0, Math.min(attributeTiers.length - 1, currentIndex + modifierVal));
    return attributeTiers[adjustedIndex];
}

function getTranslatedSocialClassName(name, lang) {
    const names = {
        "Classe Pobre": { pt: "Classe Pobre", en: "Underprivileged", es: "Clase Baja", ja: "貧困層", zh: "贫穷阶层" },
        "Classe Média": { pt: "Classe Média", en: "Middle Class", es: "Clase Media", ja: "中流階層", zh: "中产阶层" },
        "Classe Alta": { pt: "Classe Alta", en: "Affluent", es: "Clase Alta", ja: "富裕層", zh: "富裕阶层" }
    };
    if (names[name]) {
        return names[name][lang] || names[name]["pt"];
    }
    return name;
}

function getTranslatedModifierName(name, lang) {
    const names = {
        "Evoluiu Pouco (-1)": { pt: "Evoluiu Pouco (-1)", en: "Low Growth (-1)", es: "Creció Poco (-1)", ja: "低成長 (-1)", zh: "微幅成长 (-1)" },
        "Evoluiu Moderado (0)": { pt: "Evoluiu Moderado (0)", en: "Moderate Growth (0)", es: "Creció Moderado (0)", ja: "並成長 (0)", zh: "适度成长 (0)" },
        "Evoluiu Muito (+1)": { pt: "Evoluiu Muito (+1)", en: "High Growth (+1)", es: "Creció Mucho (+1)", ja: "高成長 (+1)", zh: "大幅成长 (+1)" }
    };
    if (names[name]) {
        return names[name][lang] || names[name]["pt"];
    }
    return name;
}

function handleSelectionTransitionResult(winner) {
    playWinSound();
    const t = pendingSelectionTournaments[currentSelectionTournamentIndex];
    if (!t) return;
    
    const isWc = t.type === "WorldCup";
    const contName = getContinentalSelectionTournamentName();
    const translatedContName = translateContinentalTournamentName(contName, currentLang);
    
    if (currentSelectionSubStep === 0) {
        convocandoSelecao = winner.value;
        if (convocandoSelecao) {
            statusText.innerText = currentLang === 'pt' 
                ? `Excelente! Você foi convocado para a Seleção de ${selectedCountry.name}!`
                : `Excellent! You have been called up to the ${selectedCountry.name} national team!`;
            queueTransition(() => {
                currentSelectionSubStep = 1;
                startSelectionTransitionSubStep();
            });
        } else {
            statusText.innerText = currentLang === 'pt'
                ? `Não foi convocado para a Seleção no ciclo de ${t.year}.`
                : `Not called up to the national team for the ${t.year} cycle.`;
            queueTransition(() => {
                finishSelectionTournament();
            });
        }
    } else if (currentSelectionSubStep === 1) {
        const participated = winner.value;
        if (participated) {
            if (isWc) {
                quantidadeCopasDisputadas++;
                jogouCopaMundo = true;
                if (!copasJogadasAnos.includes(t.year)) {
                    copasJogadasAnos.push(t.year);
                }
                statusText.innerText = currentLang === 'pt'
                    ? `Confirmado! Você jogará a Copa do Mundo de ${t.year}!`
                    : `Confirmed! You will play in the ${t.year} FIFA World Cup!`;
            } else {
                statusText.innerText = currentLang === 'pt'
                    ? `Confirmado! Você disputará a ${translatedContName} de ${t.year}!`
                    : `Confirmed! You will play in the ${t.year} ${translatedContName}!`;
            }
            queueTransition(() => {
                currentSelectionSubStep = 2;
                startSelectionTransitionSubStep();
            });
        } else {
            statusText.innerText = isWc
                ? (currentLang === 'pt' ? `Não foi listado para a Copa do Mundo de ${t.year}.` : `Not rostered for the ${t.year} FIFA World Cup.`)
                : (currentLang === 'pt' ? `Não foi listado para a ${translatedContName} de ${t.year}.` : `Not rostered for the ${t.year} ${translatedContName}.`);
            queueTransition(() => {
                finishSelectionTournament();
            });
        }
    } else if (currentSelectionSubStep === 2) {
        if (isWc) {
            const won = winner.win;
            if (won) {
                titulosCopaMundoCount++;
                ganhouCopaMundo = true;
                if (!copasGanhasAnos.includes(t.year)) {
                    copasGanhasAnos.push(t.year);
                }
                statusText.innerText = currentLang === 'pt'
                    ? `GLÓRIA ETERNA! Campeão da Copa do Mundo de ${t.year}! 🏆`
                    : `GLORY ETERNAL! FIFA World Cup Champion of ${t.year}! 🏆`;
            } else {
                if (winner.value === "vice") {
                    statusText.innerText = currentLang === 'pt'
                        ? `Ficou no quase! Vice-campeão da Copa do Mundo de ${t.year}! 🥈`
                        : `So close! Runner-up of the ${t.year} FIFA World Cup! 🥈`;
                } else {
                    statusText.innerText = currentLang === 'pt'
                        ? `Fim da linha! Campanha na Copa de ${t.year}: ${winner.name.replace(" ❌", "")}`
                        : `End of the road! Campaign in ${t.year} World Cup: ${winner.name.replace(" ❌", "")}`;
                }
            }
        } else {
            const won = winner.win;
            if (won) {
                titulosContinentalSelecoesCount++;
                ganhouContinentalSelecoes = true;
                statusText.innerText = currentLang === 'pt'
                    ? `CAMPEÃO! Conquistou o título da ${translatedContName} de ${t.year}! 🏆`
                    : `CHAMPION! Won the ${t.year} ${translatedContName}! 🏆`;
            } else {
                if (winner.value === "vice") {
                    statusText.innerText = currentLang === 'pt'
                        ? `Ficou no quase! Vice-campeão da ${translatedContName} de ${t.year}! 🥈`
                        : `So close! Runner-up of the ${t.year} ${translatedContName}! 🥈`;
                } else {
                    statusText.innerText = currentLang === 'pt'
                        ? `Fim da linha! Campanha na ${translatedContName} de ${t.year}: ${winner.name.replace(" ❌", "")}`
                        : `End of the road! Campaign in ${t.year} ${translatedContName}: ${winner.name.replace(" ❌", "")}`;
                }
            }
        }
        queueTransition(() => {
            finishSelectionTournament();
        });
    }
}

function startSelectionTransitionSubStep() {
    spinBtn.disabled = false;
    resetJourneyBtn.disabled = false;

    const t = pendingSelectionTournaments[currentSelectionTournamentIndex];
    if (!t) {
        finishSelectionTransition();
        return;
    }

    const year = t.year;
    const isWc = t.type === "WorldCup";
    const contName = getContinentalSelectionTournamentName();
    const translatedContName = translateContinentalTournamentName(contName, currentLang);
    const flag = getCountryFlag(selectedCountry.name);

    if (currentSelectionSubStep === 0) {
        appTitle.innerText = currentLang === 'pt' ? `Convocação da Seleção - ${year}` : `${flag} Call-Up - ${year}`;
        appSubtitle.innerText = currentLang === 'pt' 
            ? `Será que você foi convocado para a Seleção de ${selectedCountry.name} para o ciclo de ${year}?`
            : `Will you be called up to the ${selectedCountry.name} national team for the ${year} cycle?`;
        statusText.innerText = currentLang === 'pt' ? "Aguardando sorteio da convocação..." : "Waiting for call-up draw...";
    } else if (currentSelectionSubStep === 1) {
        appTitle.innerText = isWc 
            ? (currentLang === 'pt' ? `Copa do Mundo - ${year}` : `FIFA World Cup - ${year}`)
            : `${translatedContName} - ${year}`;
        appSubtitle.innerText = isWc
            ? (currentLang === 'pt' ? `Você participará da Copa do Mundo de ${year}?` : `Will you participate in the ${year} FIFA World Cup?`)
            : (currentLang === 'pt' ? `Você jogará a ${translatedContName} de ${t.year}?` : `Will you play in the ${t.year} ${translatedContName}?`);
        statusText.innerText = currentLang === 'pt' ? "Aguardando sorteio de participação..." : "Waiting for participation draw...";
    } else if (currentSelectionSubStep === 2) {
        appTitle.innerText = isWc 
            ? (currentLang === 'pt' ? `Copa do Mundo - ${year}` : `FIFA World Cup - ${year}`)
            : `${translatedContName} - ${year}`;
        appSubtitle.innerText = isWc
            ? (currentLang === 'pt' ? `Sua seleção conquistará a Copa do Mundo de ${year}?` : `Will your national team win the ${year} FIFA World Cup?`)
            : (currentLang === 'pt' ? `Sua seleção conquistará a ${translatedContName} de ${t.year}?` : `Will your national team win the ${t.year} ${translatedContName}?`);
        statusText.innerText = currentLang === 'pt' ? "Aguardando sorteio do título..." : "Waiting for title draw...";
    }
    
    drawWheel();
}

function finishSelectionTournament() {
    currentSelectionTournamentIndex++;
    currentSelectionSubStep = 0;
    
    if (convocandoSelecao) {
        currentSelectionSubStep = 1;
    }
    
    startSelectionTransitionSubStep();
}

function finishSelectionTransition() {
    inSelectionTransition = false;
    pendingSelectionTournaments = [];
    currentSelectionTournamentIndex = 0;
    currentSelectionSubStep = 0;
    
    selectedCareerLeague = null;
    selectedCareerTeam = null;
    selectedCareerYears = 0;
    selectedClubGoals = 0;
    selectedClubAssists = 0;
    selectedClubCleanSheets = 0;
    wonLeague = false;
    leagueTitlesCount = 0;
    wonCup = false;
    cupTitlesCount = 0;
    wonContinental = false;
    continentalTitlesCount = 0;
    selectedContinentalTournament = null;
    wonIntercontinental = false;
    intercontinentalTitlesCount = 0;
    wonWorldClubCup = false;
    worldClubCupTitlesCount = 0;
    improvedAttributes = false;
    numImprovedAttributes = 0;
    intercontinentalEligibleCount = 0;
    cwcEligibleCount = 0;
    selectedMarketValue = null;
    
    // Reset currentSubStep to 0 for the next club draft!
    currentSubStep = 0;
    
    queueTransition(() => {
        currentStep = 13;
        startCareerSubStep();
    });
}

function handleRetirementSubStepResult(winner) {
    playWinSound();

    switch (currentSubStep) {
        case 0:
            selectedGoalsRange = winner;
            selectedCareerGoals = Math.floor(Math.random() * (winner.max - winner.min + 1)) + winner.min;
            statusText.innerText = currentLang === 'pt' 
                ? `Estatística: Marcou ${selectedCareerGoals} gols na carreira!`
                : `Statistic: Scored ${selectedCareerGoals} career goals!`;
            queueTransition(() => {
                currentSubStep = 1;
                startCareerSubStep();
            });
            break;
            
        case 1:
            if (selectedPosition && selectedPosition.name === "Goleiro") {
                selectedCleanSheetsRange = winner;
                selectedCareerCleanSheets = Math.floor(Math.random() * (winner.max - winner.min + 1)) + winner.min;
                statusText.innerText = currentLang === 'pt'
                    ? `Estatística: Ficou ${selectedCareerCleanSheets} jogos sem sofrer gols (Clean Sheets)!`
                    : `Statistic: Kept ${selectedCareerCleanSheets} clean sheets!`;
            } else {
                selectedAssistsRange = winner;
                selectedCareerAssists = Math.floor(Math.random() * (winner.max - winner.min + 1)) + winner.min;
                statusText.innerText = currentLang === 'pt'
                    ? `Estatística: Distribuiu ${selectedCareerAssists} assistências!`
                    : `Statistic: Provided ${selectedCareerAssists} assists!`;
            }
            queueTransition(() => {
                currentSubStep = 2;
                startCareerSubStep();
            });
            break;
            
        case 2:
            ganhouBolaDeOuro = winner.value;
            statusText.innerText = ganhouBolaDeOuro 
                ? (currentLang === 'pt' ? "Consagração Máxima! Vencedor da Bola de Ouro!" : "Highest Honor! Ballon d'Or Winner!")
                : (currentLang === 'pt' ? "Não obteve o prêmio de melhor do mundo na carreira." : "Did not win the World Player of the Year award.");
            if (ganhouBolaDeOuro) {
                queueTransition(() => { currentSubStep = 3; startCareerSubStep(); });
            } else {
                bolaDeOuroCount = 0;
                const bChance = getBallonDorChance();
                if (bChance >= 30) {
                    queueTransition(() => { currentSubStep = 5; startCareerSubStep(); });
                } else {
                    selectedBallonDorPlacement = null;
                    queueTransition(() => { currentSubStep = 4; startCareerSubStep(); });
                }
            }
            break;
            
        case 3:
            bolaDeOuroCount = winner.value;
            statusText.innerText = currentLang === 'pt'
                ? `Consagrado com ${bolaDeOuroCount} ${bolaDeOuroCount === 1 ? 'Bola de Ouro' : 'Bolas de Ouro'}!`
                : `Awarded with ${bolaDeOuroCount} ${bolaDeOuroCount === 1 ? 'Ballon d\'Or' : 'Ballon d\'Ors'}!`;
            queueTransition(() => { currentSubStep = 4; startCareerSubStep(); });
            break;
            
        case 5:
            selectedBallonDorPlacement = winner;
            statusText.innerText = currentLang === 'pt'
                ? `Melhor colocação na premiação da Bola de Ouro: ${selectedBallonDorPlacement.name}!`
                : `Best Ballon d'Or placement: ${selectedBallonDorPlacement.name}!`;
            queueTransition(() => { currentSubStep = 4; startCareerSubStep(); });
            break;
            
        case 4:
            selectedRetirementReason = winner;
            statusText.innerText = currentLang === 'pt'
                ? `Aposentadoria definida: ${selectedRetirementReason.name}!`
                : `Retirement defined: ${selectedRetirementReason.name}!`;
            queueTransition(() => {
                transitionToStep(15);
            });
            break;
    }
}

function updateResultBoxValueOnly(boxId, rawValue) {
    const box = document.getElementById(boxId);
    if (!box || !box.classList.contains("completed")) return;
    
    const valueEl = box.querySelector(".box-value");
    if (!valueEl) return;
    
    const translatedValue = getTranslatedValue(boxId, rawValue);
    valueEl.innerText = translatedValue;
    
    // Sincronização com o painel móvel de progresso rápido
    const boxToMobileMap = {
        "box-continent": { id: "m-box-origin" },
        "box-country": { id: "m-box-origin" },
        "box-height": { id: "m-box-height" },
        "box-age": { id: "m-box-age" },
        "box-current-age": { id: "m-box-current-age" },
        "box-position": { id: "m-box-position" },
        "box-speed": { id: "m-box-speed" },
        "box-finishing": { id: "m-box-finishing" },
        "box-dribbling": { id: "m-box-dribbling" },
        "box-passing": { id: "m-box-passing" },
        "box-strength": { id: "m-box-strength" },
        "box-defending": { id: "m-box-defending" },
        "box-seasons": { id: "m-box-seasons" },
        "box-clubs": { id: "m-box-clubs" }
    };
    
    const mobileMap = boxToMobileMap[boxId];
    if (mobileMap) {
        const mCard = document.getElementById(mobileMap.id);
        if (mCard && mCard.classList.contains("completed")) {
            const mVal = mCard.querySelector(".m-stat-val");
            if (mVal) {
                if (boxId === "box-continent") {
                    if (!(typeof selectedCountry !== 'undefined' && selectedCountry)) {
                        mVal.innerText = translatedValue;
                    }
                } else if (boxId === "box-country") {
                    const flag = getCountryFlag(rawValue);
                    mVal.innerText = `${flag} ${translatedValue}`;
                } else if (["box-speed", "box-finishing", "box-dribbling", "box-passing", "box-strength", "box-defending"].includes(boxId)) {
                    mVal.innerText = translatedValue.split("/")[0];
                } else {
                    mVal.innerText = translatedValue;
                }
            }
        }
    }
}

function queueTransition(callback) {
    hasQueuedTransition = true;
    spinBtn.disabled = true; // Desabilita o botão imediatamente durante o intervalo da transição
    
    // Desabilita temporariamente o botão durante a transição curta (10ms)
    // para o jogador ver o resultado do giro na roleta, e depois muda para "AVANÇAR"
    setTimeout(() => {
        isWaitingToAdvance = true;
        nextAdvanceCallback = callback;
        spinBtn.disabled = false;
        spinBtn.innerHTML = "<span>AVANÇAR</span>";
        spinBtn.classList.add("btn-advance");
        
        // Adiciona dica no texto de status para o usuário saber que deve clicar
        if (statusText.innerText && !statusText.innerText.includes("Clique em AVANÇAR")) {
            statusText.innerText += " (Clique em AVANÇAR para prosseguir)";
        }
    }, 10);
}

function initAudio() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
}

function playTickSound() {
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const filter = audioCtx.createBiquadFilter();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(1300, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(220, audioCtx.currentTime + 0.035);

    filter.type = 'highpass';
    filter.frequency.value = 550;

    gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.035);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + 0.04);
}

function playWinSound() {
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const notes = [261.63, 329.63, 392.00, 493.88, 523.25, 659.25, 783.99, 987.77, 1046.50];
    
    notes.forEach((freq, index) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + index * 0.07);
        
        const lfo = audioCtx.createOscillator();
        const lfoGain = audioCtx.createGain();
        lfo.frequency.value = 14;
        lfoGain.gain.value = 4;
        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);
        lfo.start(now + index * 0.07);
        lfo.stop(now + index * 0.07 + 0.5);

        gain.gain.setValueAtTime(0.0, now + index * 0.07);
        gain.gain.linearRampToValueAtTime(0.12, now + index * 0.07 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + index * 0.07 + 0.45);
        
        osc.connect(gain);
        gain.connect(audioCtx.destination);
    });
}

function interpolateColor(color1, color2, factor) {
    const r1 = parseInt(color1.substring(1, 3), 16);
    const g1 = parseInt(color1.substring(3, 5), 16);
    const b1 = parseInt(color1.substring(5, 7), 16);
    
    const r2 = parseInt(color2.substring(1, 3), 16);
    const g2 = parseInt(color2.substring(3, 5), 16);
    const b2 = parseInt(color2.substring(5, 7), 16);
    
    const r = Math.round(r1 + factor * (r2 - r1));
    const g = Math.round(g1 + factor * (g2 - g1));
    const b = Math.round(b1 + factor * (b2 - b1));
    
    return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}

function getTeamDescription(teamName, leagueName) {
    const city = teamName.replace(" FC", "").replace(" City", "").replace(" United", "").replace(" Real", "").replace(" Atletico", "").replace(" CSD", "").replace(" FK", "").replace(" SC", "").replace(" Club", "");
    
    // Deterministic hash based on team name to ensure description consistency
    let hash = 0;
    for (let i = 0; i < teamName.length; i++) {
        hash = teamName.charCodeAt(i) + ((hash << 5) - hash);
    }
    const index = Math.abs(hash) % 5;
    
    const templates = [
        `um clube tradicionalíssimo e muito respeitado, conhecido por sua torcida calorosa e por sua rica história de raça dentro de campo.`,
        `uma equipe competitiva de grande importância nacional, caracterizada por sua forte disciplina tática e busca constante por conquistas.`,
        `um clube em ascensão meteórica nas divisões, empurrado por uma comunidade local muito apaixonada e focada em revelar jovens atletas.`,
        `um time histórico e copeiro do futebol local, que manda seus jogos em uma atmosfera de caldeirão e pressão absoluta sobre os rivais.`,
        `um dinâmico e ambicioso projeto esportivo estruturado, focado em um futebol moderno de posse de bola e transição de alta intensidade.`
    ];
    
    return templates[index];
}

function checkIsDynamicWeight() {
    if (inSelectionTransition) {
        return [0, 1, 2].includes(currentSelectionSubStep);
    }
    if (currentStep === 1 || currentStep === 2 || currentStep === 5 || currentStep === 6 || (currentStep >= 7 && currentStep <= 12)) {
        return true;
    }
    if (currentStep === 13) {
        return [0, 1, 3, 5, 7, 9, 10, 12, 13, 15, 17, 18, 19, 20, 21, 22].includes(currentSubStep);
    }
    if (currentStep === 14) {
        return [0, 1, 2, 3, 4, 5].includes(currentSubStep);
    }
    return false;
}

function getCurrentItems() {
    if (inSelectionTransition) {
        const t = pendingSelectionTournaments[currentSelectionTournamentIndex];
        if (!t) return [];
        if (currentSelectionSubStep === 0) {
            return getSimNaoOptions(getNationalTeamCallUpChance());
        } else if (currentSelectionSubStep === 1) {
            if (t.type === "WorldCup") return getSimNaoOptions(getWorldCupParticipationChance());
            return getSimNaoOptions(getContinentalSelectionChance());
        } else if (currentSelectionSubStep === 2) {
            if (t.type === "WorldCup") return getWorldCupOptions();
            return getSelectionContinentalOptions();
        }
        return [];
    }

    if (currentStep < 13) {
        switch (currentStep) {
            case 0: return continents;
            case 1: return countryData[selectedContinent] || [];
            case 2: return getHeightOptions();
            case 3: return proAges;
            case 4: return footballPositions;
            case 5: return getSocialClassOptions();
            case 6: return getEvolutionModifierOptions();
            case 7: return getPositionAttributeTiers("speed");
            case 8: return getPositionAttributeTiers("finishing");
            case 9: return getPositionAttributeTiers("dribbling");
            case 10: return getPositionAttributeTiers("passing");
            case 11: return getPositionAttributeTiers("strength");
            case 12: return getPositionAttributeTiers("defending");
            default: return [];
        }
    } else if (currentStep === 13) {
        switch (currentSubStep) {
            case 0: return getLeagueOptionsWithWeights();
            case 1: 
                const rawTeams = teamDatabase[selectedCareerLeague] || [];
                return getTeamOptionsWithWeights(rawTeams, selectedCareerLeague);
            case 2: return getCareerYearsOptions();
            case 3: return getSimNaoOptions(getLeagueWinChance());
            case 4: return getNumberOptions(selectedCareerYears);
            case 5: return getSimNaoOptions(getCupWinChance());
            case 6: return getNumberOptions(selectedCareerYears);
            case 7: return getSimNaoOptions(getContinentalWinChance());
            case 8: return getNumberOptions(selectedCareerYears);
            case 9: return getAttributeChangeOptions();
            case 10: return getAttributeImprovementCountOptions();
            case 11: return getAttributeOptions();
            case 12: return getContinentalTournamentOptions();
            case 13: return getSimNaoOptions(getIntercontinentalWinChance());
            case 14: return getIntercontinentalCountOptions(intercontinentalEligibleCount);
            case 15: return getClubWorldCupOptions();
            case 16: return getNumberOptions(cwcEligibleCount);
            case 17: return getMarketValueOptions();
            case 18: return getClubGoalsOptions();
            case 19: return getClubAssistsOptions();
            case 20: return getClubCleanSheetsOptions();
            case 22: return getAttributeDeclineCountOptions();
            case 23: return getAttributeOptions();
            default: return [];
        }
    } else if (currentStep === 14) {
        switch (currentSubStep) {
            case 0: return getGoalsOptions();
            case 1: 
                if (selectedPosition && selectedPosition.name === "Goleiro") {
                    return getCleanSheetsOptions();
                }
                return getAssistsOptions();
            case 2: return getSimNaoOptions(getBallonDorChance());
            case 3: return getBallonDorCountOptions();
            case 5: return getBallonDorPlacementOptions();
            case 4: return getRetirementReasonOptions();
            default: return [];
        }
    }
    return [];
}

function drawWheel() {
    const width = canvas.width;
    const height = canvas.height;
    const radius = width / 2;
    const cx = width / 2;
    const cy = height / 2;

    ctx.clearRect(0, 0, width, height);

    const items = getCurrentItems();
    if (items.length === 0) return;

    const isDynamicWeight = checkIsDynamicWeight();

    let totalWeight = 0;
    if (isDynamicWeight) {
        totalWeight = items.reduce((sum, item) => sum + item.weight, 0);
    }

    let accumulatedAngle = 0;

    for (let i = 0; i < items.length; i++) {
        const item = items[i];
        let sliceAngleDeg = 0;

        if (isDynamicWeight) {
            sliceAngleDeg = (item.weight / totalWeight) * 360;
        } else {
            sliceAngleDeg = 360 / items.length;
        }

        const startAngleRad = ((accumulatedAngle - 90) * Math.PI) / 180;
        const endAngleRad = ((accumulatedAngle + sliceAngleDeg - 90) * Math.PI) / 180;
        const midAngleRad = ((accumulatedAngle + sliceAngleDeg / 2 - 90) * Math.PI) / 180;

        // Draw Slice
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, radius - 15, startAngleRad, endAngleRad);
        ctx.closePath();

        const grad = ctx.createRadialGradient(cx, cy, 10, cx, cy, radius - 15);
        let stopsAdded = false;

        if (item.gradient && item.gradient.length >= 2) {
            grad.addColorStop(0, item.gradient[0]);
            grad.addColorStop(1, item.gradient[1]);
            stopsAdded = true;
        } else if (item.color) {
            grad.addColorStop(0, item.color);
            grad.addColorStop(1, "#090618");
            stopsAdded = true;
        }

        if (currentStep === 2) {
            if (i % 2 === 0) {
                grad.addColorStop(0, "#1c3d25");
                grad.addColorStop(1, "#0a1f12");
            } else {
                grad.addColorStop(0, "#254e32");
                grad.addColorStop(1, "#122a1a");
            }
            stopsAdded = true;
        } else if (currentStep === 3) {
            if (i % 2 === 0) {
                grad.addColorStop(0, "#112030");
                grad.addColorStop(1, "#0a1320");
            } else {
                grad.addColorStop(0, "#18283a");
                grad.addColorStop(1, "#101a28");
            }
            stopsAdded = true;
        } else if (currentStep === 4) {
            if (i % 2 === 0) {
                grad.addColorStop(0, "#2d1f18");
                grad.addColorStop(1, "#1c130f");
            } else {
                grad.addColorStop(0, "#3e2a20");
                grad.addColorStop(1, "#261a14");
            }
            stopsAdded = true;
        } else if (inSelectionTransition) {
            grad.addColorStop(0, item.color);
            grad.addColorStop(1, "#020104");
            stopsAdded = true;
        } else if (currentStep === 13) {
            if (currentSubStep === 0) {
                grad.addColorStop(0, item.color);
                grad.addColorStop(1, "#020104");
            } else if (currentSubStep === 1) {
                const activeLeagueObj = leagues.find(l => l.name === selectedCareerLeague) || leagues[1];
                const startColor = interpolateColor(activeLeagueObj.color, "#222a36", i / items.length);
                const endColor = interpolateColor(activeLeagueObj.color, "#020104", (i + 0.5) / items.length);
                grad.addColorStop(0, startColor);
                grad.addColorStop(1, endColor);
            } else if (currentSubStep === 2) {
                if (i % 2 === 0) {
                    grad.addColorStop(0, "#112030");
                    grad.addColorStop(1, "#0a1320");
                } else {
                    grad.addColorStop(0, "#18283a");
                    grad.addColorStop(1, "#101a28");
                }
            } else if (currentSubStep === 3 || currentSubStep === 5 || currentSubStep === 7 || currentSubStep === 13 || currentSubStep === 15) {
                grad.addColorStop(0, item.color);
                grad.addColorStop(1, "#020104");
            } else if (currentSubStep === 4 || currentSubStep === 6 || currentSubStep === 8 || currentSubStep === 14 || currentSubStep === 16) {
                if (i % 2 === 0) {
                    grad.addColorStop(0, "#2e1828");
                    grad.addColorStop(1, "#1c0e18");
                } else {
                    grad.addColorStop(0, "#2d1818");
                    grad.addColorStop(1, "#1c0e0e");
                }
            } else if (currentSubStep === 11) {
                if (isAttributeAtMax(item.key)) {
                    grad.addColorStop(0, "#475569");
                    grad.addColorStop(1, "#1e293b");
                } else {
                    grad.addColorStop(0, item.color);
                    grad.addColorStop(1, "#020104");
                }
            }
            stopsAdded = true;
        } else if (currentStep === 14) {
            if (currentSubStep === 0) {
                if (i % 2 === 0) {
                    grad.addColorStop(0, "#122418");
                    grad.addColorStop(1, "#0b170f");
                } else {
                    grad.addColorStop(0, "#112030");
                    grad.addColorStop(1, "#0a1320");
                }
                stopsAdded = true;
            } else if (currentSubStep === 1) {
                if (selectedPosition && selectedPosition.name === "Goleiro") {
                    if (i % 2 === 0) {
                        grad.addColorStop(0, "#113c34");
                        grad.addColorStop(1, "#0a241f");
                    } else {
                        grad.addColorStop(0, "#1a4e44");
                        grad.addColorStop(1, "#10322c");
                    }
                } else {
                    if (i % 2 === 0) {
                        grad.addColorStop(0, "#2e1828");
                        grad.addColorStop(1, "#1c0e0e");
                    } else {
                        grad.addColorStop(0, "#1f162e");
                        grad.addColorStop(1, "#130a20");
                    }
                }
                stopsAdded = true;
            } else if (currentSubStep === 2) {
                grad.addColorStop(0, item.color);
                grad.addColorStop(1, "#020104");
                stopsAdded = true;
            } else if (currentSubStep === 3 || currentSubStep === 5) {
                if (i % 2 === 0) {
                    grad.addColorStop(0, "#2e1828");
                    grad.addColorStop(1, "#1c0e18");
                } else {
                    grad.addColorStop(0, "#2d1818");
                    grad.addColorStop(1, "#1c0e0e");
                }
                stopsAdded = true;
            } else if (currentSubStep === 4) {
                if (i % 2 === 0) {
                    grad.addColorStop(0, "#1e293b");
                    grad.addColorStop(1, "#0f172a");
                } else {
                    grad.addColorStop(0, "#334155");
                    grad.addColorStop(1, "#1e293b");
                }
                stopsAdded = true;
            }
        }

        if (!stopsAdded) {
            if (i % 2 === 0) {
                grad.addColorStop(0, "#222a36");
                grad.addColorStop(1, "#141a22");
            } else {
                grad.addColorStop(0, "#1a202c");
                grad.addColorStop(1, "#0f131a");
            }
        }

        ctx.fillStyle = grad;
        ctx.fill();

        ctx.strokeStyle = "rgba(8, 5, 18, 0.45)";
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.restore();

        // Draw Text
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(midAngleRad);

        ctx.fillStyle = "#ffffff";
        ctx.shadowColor = "rgba(0, 0, 0, 0.85)";
        ctx.shadowBlur = 6;
        ctx.shadowOffsetX = 1;
        ctx.shadowOffsetY = 1;

        let nameToDraw = item.name;
        if (nameToDraw === "Sim") {
            nameToDraw = currentLang === "pt" ? "Sim" : currentLang === "en" ? "Yes" : currentLang === "es" ? "Sí" : currentLang === "ja" ? "はい" : "是";
        } else if (nameToDraw === "Não") {
            nameToDraw = currentLang === "pt" ? "Não" : currentLang === "en" ? "No" : currentLang === "es" ? "No" : currentLang === "ja" ? "いいえ" : "否";
        }

        let fontSize = 17;
        if (nameToDraw.length > 15) {
            fontSize = 11;
        } else if (nameToDraw.length > 11) {
            fontSize = 13;
        }
        
        if (sliceAngleDeg < 14) {
            fontSize = Math.min(fontSize, 9);
        } else if (sliceAngleDeg < 22) {
            fontSize = Math.min(fontSize, 11);
        }

        ctx.font = "600 " + fontSize + "px 'Outfit', sans-serif";
        ctx.textAlign = "right";
        ctx.textBaseline = "middle";

        let displayText = nameToDraw;
        if (isDynamicWeight && sliceAngleDeg > 18) {
            const percentage = Math.round((item.weight / totalWeight) * 100);
            displayText = nameToDraw + " (" + percentage + "%)";
        }

        ctx.fillText(displayText, radius - 35, 0);

        ctx.restore();

        accumulatedAngle += sliceAngleDeg;
    }

    // Outer Silver Frame
    ctx.beginPath();
    ctx.arc(cx, cy, radius - 6, 0, 2 * Math.PI);
    const outerSilverGrad = ctx.createLinearGradient(0, 0, width, height);
    outerSilverGrad.addColorStop(0, "#cbd5e1");
    outerSilverGrad.addColorStop(0.25, "#ffffff");
    outerSilverGrad.addColorStop(0.5, "#94a3b8");
    outerSilverGrad.addColorStop(0.75, "#e2e8f0");
    outerSilverGrad.addColorStop(1, "#475569");
    ctx.strokeStyle = outerSilverGrad;
    ctx.lineWidth = 12;
    ctx.stroke();

    // Fine inner border
    ctx.beginPath();
    ctx.arc(cx, cy, radius - 13, 0, 2 * Math.PI);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.12)";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Hub Outer Silver Rim
    ctx.beginPath();
    ctx.arc(cx, cy, 54, 0, 2 * Math.PI);
    const hubSilverGrad = ctx.createLinearGradient(cx - 45, cy - 45, cx + 45, cy + 45);
    hubSilverGrad.addColorStop(0, "#cbd5e1");
    hubSilverGrad.addColorStop(0.3, "#ffffff");
    hubSilverGrad.addColorStop(0.5, "#94a3b8");
    hubSilverGrad.addColorStop(0.8, "#e2e8f0");
    hubSilverGrad.addColorStop(1, "#475569");
    ctx.fillStyle = hubSilverGrad;
    ctx.shadowColor = "rgba(0, 0, 0, 0.8)";
    ctx.shadowBlur = 20;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 4;
    ctx.fill();
    ctx.shadowColor = "transparent";

    // Inner Hub Core
    ctx.beginPath();
    ctx.arc(cx, cy, 44, 0, 2 * Math.PI);
    ctx.fillStyle = "#0c0c0c";
    ctx.fill();

    // Shiny Hub Inner Ring
    ctx.beginPath();
    ctx.arc(cx, cy, 44, 0, 2 * Math.PI);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.25)";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Center Silver Star Icon (⭐)
    ctx.save();
    ctx.translate(cx, cy);
    ctx.fillStyle = "#ffffff";
    ctx.shadowColor = "rgba(255, 255, 255, 0.7)";
    ctx.shadowBlur = 10;
    ctx.font = "20px 'Outfit', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("⭐", 0, 0);
    ctx.restore();
}

function getSectorAtAngle(angleDeg) {
    const items = getCurrentItems();
    if (!items || items.length === 0) return 0;
    
    const targetAngle = ((360 - angleDeg) + 360) % 360;
    const isDynamicWeight = checkIsDynamicWeight();

    if (isDynamicWeight) {
        const totalWeight = items.reduce((sum, item) => sum + item.weight, 0);
        let accumulatedAngle = 0;
        for (let i = 0; i < items.length; i++) {
            const item = items[i];
            const sliceAngle = (item.weight / totalWeight) * 360;
            if (targetAngle >= accumulatedAngle && targetAngle < accumulatedAngle + sliceAngle) {
                return i;
            }
            accumulatedAngle += sliceAngle;
        }
        return items.length - 1;
    } else {
        const sliceAngle = 360 / items.length;
        return Math.floor(targetAngle / sliceAngle) % items.length;
    }
}

function trackSpinTicks() {
    if (!isSpinning) return;
    
    const style = window.getComputedStyle(canvas);
    const matrix = style.transform || style.webkitTransform;
    
    if (matrix && matrix !== 'none') {
        const values = matrix.split('(')[1].split(')')[0].split(',');
        const a = parseFloat(values[0]);
        const b = parseFloat(values[1]);
        
        let angle = Math.round(Math.atan2(b, a) * (180 / Math.PI));
        if (angle < 0) angle += 360;

        const activeSector = getSectorAtAngle(angle);
        
        if (activeSector !== lastTickSector) {
            playTickSound();
            lastTickSector = activeSector;
        }
    }
    
    animationFrameId = requestAnimationFrame(trackSpinTicks);
}

function spinWheel() {
    if (isSpinning) return;

    initAudio();

    isSpinning = true;
    spinBtn.disabled = true;
    resetJourneyBtn.disabled = true;
    pointer.classList.add("wobble");

    const items = getCurrentItems();
    const numSectors = items.length;

    const isDynamicWeight = checkIsDynamicWeight();

    const extraRotations = 5 + Math.floor(Math.random() * 4);
    
    let targetIndex = 0;
    if (isDynamicWeight) {
        const totalWeight = items.reduce((sum, item) => sum + item.weight, 0);
        let randomValue = Math.random() * totalWeight;
        for (let i = 0; i < items.length; i++) {
            randomValue -= items[i].weight;
            if (randomValue <= 0) {
                targetIndex = i;
                break;
            }
        }
    } else {
        if (currentStep === 4) {
            // Posição de atuação (Etapa 5) - Ponderação interna para reduzir defensores/goleiro e favorecer meias/atacantes
            // Goleiro (5), Zagueiro (5), Lat. Esquerdo (7), Lat. Direito (7), Volante (8) -> Total 32% (antes 50%)
            // Meio-Campo (13), Meia-Armador (15), Ponta Esq (13), Ponta Dir (13), Centroavante (14) -> Total 68% (antes 50%)
            const positionWeights = [5, 5, 7, 7, 8, 13, 15, 13, 13, 14];
            const totalWeight = positionWeights.reduce((sum, w) => sum + w, 0);
            let randomValue = Math.random() * totalWeight;
            targetIndex = 0;
            for (let i = 0; i < positionWeights.length; i++) {
                randomValue -= positionWeights[i];
                if (randomValue <= 0) {
                    targetIndex = i;
                    break;
                }
            }
        } else if (currentStep === 13 && currentSubStep === 11) {
            const validIndices = [];
            for (let i = 0; i < items.length; i++) {
                if (!isAttributeAtMax(items[i].key)) {
                    validIndices.push(i);
                }
            }
            if (validIndices.length > 0) {
                targetIndex = validIndices[Math.floor(Math.random() * validIndices.length)];
            } else {
                targetIndex = Math.floor(Math.random() * numSectors);
            }
        } else {
            targetIndex = Math.floor(Math.random() * numSectors);
        }
    }

    let targetSectorAngle = 0;
    if (isDynamicWeight) {
        const totalWeight = items.reduce((sum, item) => sum + item.weight, 0);
        let accumulatedAngle = 0;
        for (let i = 0; i < targetIndex; i++) {
            accumulatedAngle += (items[i].weight / totalWeight) * 360;
        }
        const targetWidth = (items[targetIndex].weight / totalWeight) * 360;
        targetSectorAngle = accumulatedAngle + (targetWidth / 2);
    } else {
        const sectorAngle = 360 / numSectors;
        targetSectorAngle = (targetIndex * sectorAngle) + (sectorAngle / 2);
    }

    const sliceAngleWidth = isDynamicWeight
        ? (items[targetIndex].weight / items.reduce((sum, item) => sum + item.weight, 0)) * 360 
        : 360 / numSectors;
    const randomOffset = (Math.random() - 0.5) * (sliceAngleWidth * 0.5);
    const finalTargetAngle = targetSectorAngle + randomOffset;

    const targetSpinAngle = (extraRotations * 360) - finalTargetAngle;
    currentAngle = targetSpinAngle;

    canvas.style.transition = "transform 1s cubic-bezier(0.1, 0.8, 0.1, 1)";
    canvas.style.transform = "rotate(" + currentAngle + "deg)";

    setTimeout(() => {
        isSpinning = false;
        pointer.classList.remove("wobble");
        if (animationFrameId) cancelAnimationFrame(animationFrameId);
        
        const positiveNormalizedAngle = ((360 - (currentAngle % 360)) + 360) % 360;
        let winnerIndex = 0;

        if (isDynamicWeight) {
            const totalWeight = items.reduce((sum, item) => sum + item.weight, 0);
            let accumulatedAngle = 0;
            for (let i = 0; i < items.length; i++) {
                const sliceAngle = (items[i].weight / totalWeight) * 360;
                if (positiveNormalizedAngle >= accumulatedAngle && positiveNormalizedAngle < accumulatedAngle + sliceAngle) {
                    winnerIndex = i;
                    break;
                }
                accumulatedAngle += sliceAngle;
            }
        } else {
            const sliceAngle = 360 / items.length;
            winnerIndex = Math.floor(positiveNormalizedAngle / sliceAngle) % items.length;
        }

        handleStepResult(items[winnerIndex]);
    }, 1000);
}

function handleStepResult(winner) {
    playWinSound();

    if (inSelectionTransition) {
        handleSelectionTransitionResult(winner);
        return;
    }

    if (currentStep === 0) {
        selectedContinent = winner.name;
        updateResultBox("box-continent", selectedContinent, winner.gradient);
        statusText.innerText = `Você nasceu na ${selectedContinent}!`;
        resetJourneyBtn.disabled = false;
        queueTransition(() => { transitionToStep(1); });

    } else if (currentStep === 1) {
        selectedCountry = winner;
        const continentObj = continents.find(c => c.name === selectedContinent);
        updateResultBox("box-country", selectedCountry.name, continentObj.gradient);
        statusText.innerText = `Nascido no país: ${selectedCountry.name}!`;
        queueTransition(() => { transitionToStep(2); });

    } else if (currentStep === 2) {
        selectedHeight = winner;
        updateResultBox("box-height", selectedHeight.name, ["#1a4d2d", "#cbd5e1"]);
        statusText.innerText = `Altura física: ${selectedHeight.name}!`;
        queueTransition(() => { transitionToStep(3); });

    } else if (currentStep === 3) {
        selectedAge = winner;
        updateResultBox("box-age", selectedAge.name, ["#1a2d4d", "#cbd5e1"]);
        statusText.innerText = `Idade de profissionalização: ${selectedAge.name}!`;
        queueTransition(() => { transitionToStep(4); });

    } else if (currentStep === 4) {
        selectedPosition = winner;
        updateResultBox("box-position", selectedPosition.name, ["#4d2d1a", "#cbd5e1"]);
        statusText.innerText = `Posição decidida: ${selectedPosition.name}!`;
        
        // Se for Goleiro, atualiza dinamicamente os rótulos na interface e no modal
        const isGoleiro = selectedPosition.name === "Goleiro";
        const speedLabel = document.querySelector("#box-speed .box-label");
        const finishingLabel = document.querySelector("#box-finishing .box-label");
        const dribblingLabel = document.querySelector("#box-dribbling .box-label");
        if (speedLabel) speedLabel.innerText = isGoleiro ? "Tempo de Reação" : "Velocidade";
        if (finishingLabel) finishingLabel.innerText = isGoleiro ? "Impulsão" : "Finalização";
        if (dribblingLabel) dribblingLabel.innerText = isGoleiro ? "Elasticidade" : "Drible";
        
        const modalSpeedLabel = document.querySelector("#summarySpeed")?.previousElementSibling;
        const modalFinishingLabel = document.querySelector("#summaryFinishing")?.previousElementSibling;
        const modalDribblingLabel = document.querySelector("#summaryDribbling")?.previousElementSibling;
        if (modalSpeedLabel) modalSpeedLabel.innerText = isGoleiro ? "Tempo de Reação" : "Velocidade";
        if (modalFinishingLabel) modalFinishingLabel.innerText = isGoleiro ? "Impulsão" : "Finalização";
        if (modalDribblingLabel) modalDribblingLabel.innerText = isGoleiro ? "Elasticidade" : "Drible";
        
        queueTransition(() => { transitionToStep(5); });

    } else if (currentStep === 5) {
        selectedSocialClass = winner;
        updateResultBox("box-seasons", getTranslatedSocialClassName(selectedSocialClass.name, currentLang), [selectedSocialClass.color || "#475569", "#cbd5e1"]);
        statusText.innerText = `Classe Social: ${getTranslatedSocialClassName(selectedSocialClass.name, currentLang)}!`;
        queueTransition(() => { transitionToStep(6); });

    } else if (currentStep === 6) {
        selectedEvolutionModifier = winner;
        updateResultBox("box-clubs", getTranslatedModifierName(selectedEvolutionModifier.name, currentLang), [selectedEvolutionModifier.color || "#475569", "#cbd5e1"]);
        statusText.innerText = `Modificador: ${getTranslatedModifierName(selectedEvolutionModifier.name, currentLang)}!`;
        queueTransition(() => { transitionToStep(7); });

    } else if (currentStep === 7) {
        selectedSpeed = getAdjustedAttribute(winner);
        const modSuffix = selectedEvolutionModifier && selectedEvolutionModifier.value !== 0 
            ? ` (${selectedEvolutionModifier.value > 0 ? '+' : ''}${selectedEvolutionModifier.value})`
            : "";
        updateResultBox("box-speed", `${selectedSpeed.name}${modSuffix} (${translateTerm("rarities", selectedSpeed.rarity)})`, [selectedSpeed.color, "#090618"]);
        const isGoleiro = selectedPosition && selectedPosition.name === "Goleiro";
        statusText.innerText = `${isGoleiro ? "Tempo de reação definido" : "Velocidade definida"}: ${selectedSpeed.name}!`;
        highlightRarityRow(winner);
        queueTransition(() => { transitionToStep(8); });

    } else if (currentStep === 8) {
        selectedFinishing = getAdjustedAttribute(winner);
        const modSuffix = selectedEvolutionModifier && selectedEvolutionModifier.value !== 0 
            ? ` (${selectedEvolutionModifier.value > 0 ? '+' : ''}${selectedEvolutionModifier.value})`
            : "";
        updateResultBox("box-finishing", `${selectedFinishing.name}${modSuffix} (${translateTerm("rarities", selectedFinishing.rarity)})`, [selectedFinishing.color, "#090618"]);
        const isGoleiro = selectedPosition && selectedPosition.name === "Goleiro";
        statusText.innerText = `${isGoleiro ? "Impulsão definida" : "Finalização definida"}: ${selectedFinishing.name}!`;
        highlightRarityRow(winner);
        queueTransition(() => { transitionToStep(9); });

    } else if (currentStep === 9) {
        selectedDribbling = getAdjustedAttribute(winner);
        const modSuffix = selectedEvolutionModifier && selectedEvolutionModifier.value !== 0 
            ? ` (${selectedEvolutionModifier.value > 0 ? '+' : ''}${selectedEvolutionModifier.value})`
            : "";
        updateResultBox("box-dribbling", `${selectedDribbling.name}${modSuffix} (${translateTerm("rarities", selectedDribbling.rarity)})`, [selectedDribbling.color, "#090618"]);
        const isGoleiro = selectedPosition && selectedPosition.name === "Goleiro";
        statusText.innerText = `${isGoleiro ? "Elasticidade definida" : "Drible definido"}: ${selectedDribbling.name}!`;
        highlightRarityRow(winner);
        queueTransition(() => { transitionToStep(10); });

    } else if (currentStep === 10) {
        selectedPassing = getAdjustedAttribute(winner);
        const modSuffix = selectedEvolutionModifier && selectedEvolutionModifier.value !== 0 
            ? ` (${selectedEvolutionModifier.value > 0 ? '+' : ''}${selectedEvolutionModifier.value})`
            : "";
        updateResultBox("box-passing", `${selectedPassing.name}${modSuffix} (${translateTerm("rarities", selectedPassing.rarity)})`, [selectedPassing.color, "#090618"]);
        statusText.innerText = `Passe definido: ${selectedPassing.name}!`;
        highlightRarityRow(winner);
        queueTransition(() => { transitionToStep(11); });

    } else if (currentStep === 11) {
        selectedStrength = getAdjustedAttribute(winner);
        const modSuffix = selectedEvolutionModifier && selectedEvolutionModifier.value !== 0 
            ? ` (${selectedEvolutionModifier.value > 0 ? '+' : ''}${selectedEvolutionModifier.value})`
            : "";
        updateResultBox("box-strength", `${selectedStrength.name}${modSuffix} (${translateTerm("rarities", selectedStrength.rarity)})`, [selectedStrength.color, "#090618"]);
        statusText.innerText = `Força física definida: ${selectedStrength.name}!`;
        highlightRarityRow(winner);
        queueTransition(() => { transitionToStep(12); });

    } else if (currentStep === 12) {
        selectedDefending = getAdjustedAttribute(winner);
        const modSuffix = selectedEvolutionModifier && selectedEvolutionModifier.value !== 0 
            ? ` (${selectedEvolutionModifier.value > 0 ? '+' : ''}${selectedEvolutionModifier.value})`
            : "";
        updateResultBox("box-defending", `${selectedDefending.name}${modSuffix} (${translateTerm("rarities", selectedDefending.rarity)})`, [selectedDefending.color, "#090618"]);
        statusText.innerText = `Defesa definida: ${selectedDefending.name}!`;
        highlightRarityRow(winner);
        
        queueTransition(() => {
            speedTableSection.classList.add("hidden");
            updateTableVisibility();
            transitionToStep(13); // Career loop!
        });

    } else if (currentStep === 13) {
        handleCareerSubStepResult(winner);
    } else if (currentStep === 14) {
        handleRetirementSubStepResult(winner);
    }
}

function updateResultBox(boxId, value, gradientColors) {
    const box = document.getElementById(boxId);
    box.classList.remove("active-step");
    box.classList.add("completed");
    
    const placeholder = box.querySelector(".box-placeholder");
    const valueEl = box.querySelector(".box-value");
    
    placeholder.classList.add("hidden");
    valueEl.classList.remove("hidden");
    valueEl.innerText = value;

    box.style.borderColor = gradientColors[0];
    box.style.boxShadow = `0 0 12px rgba(${hexToRgb(gradientColors[0])}, 0.1), inset 0 0 8px rgba(${hexToRgb(gradientColors[0])}, 0.04)`;
    
    const glow = box.querySelector(".box-glow");
    if (glow) {
        glow.style.background = `radial-gradient(circle at 100% 50%, rgba(${hexToRgb(gradientColors[0])}, 0.08) 0%, transparent 65%)`;
        glow.style.opacity = 1;
    }

    // Sincronização com o painel móvel de progresso rápido
    const boxToMobileMap = {
        "box-continent": { id: "m-box-origin" },
        "box-country": { id: "m-box-origin" },
        "box-height": { id: "m-box-height" },
        "box-age": { id: "m-box-age" },
        "box-current-age": { id: "m-box-current-age" },
        "box-position": { id: "m-box-position" },
        "box-speed": { id: "m-box-speed" },
        "box-finishing": { id: "m-box-finishing" },
        "box-dribbling": { id: "m-box-dribbling" },
        "box-passing": { id: "m-box-passing" },
        "box-strength": { id: "m-box-strength" },
        "box-defending": { id: "m-box-defending" },
        "box-seasons": { id: "m-box-seasons" },
        "box-clubs": { id: "m-box-clubs" }
    };

    const mobileMap = boxToMobileMap[boxId];
    if (mobileMap) {
        const mCard = document.getElementById(mobileMap.id);
        if (mCard) {
            mCard.classList.add("completed");
            const mVal = mCard.querySelector(".m-stat-val");
            
            if (boxId === "box-continent") {
                mVal.innerText = value;
            } else if (boxId === "box-country") {
                const flag = getCountryFlag(value);
                mVal.innerText = `${flag} ${value}`;
            } else if (["box-speed", "box-finishing", "box-dribbling", "box-passing", "box-strength", "box-defending"].includes(boxId)) {
                const parts = value.split(" (");
                let label = parts[0];
                if (value.includes("(+1)")) label += " (+1)";
                else if (value.includes("(-1)")) label += " (-1)";
                mVal.innerText = label;
            } else {
                mVal.innerText = value;
            }
            
            if (gradientColors && gradientColors[0]) {
                mCard.style.borderColor = gradientColors[0];
                mCard.style.color = "#ffffff";
            }
        }
    }
    updateGameHUD();
}

function updateGameHUD() {
    const hudEl = document.getElementById("game-hud");
    if (!hudEl) return;
    
    // Position
    const posVal = document.getElementById("hud-player-position");
    if (posVal) {
        posVal.innerText = selectedPosition ? selectedPosition.name : (currentLang === 'pt' ? "Pendente" : "Pending");
    }
    
    // Age
    const ageVal = document.getElementById("hud-player-age");
    if (ageVal) {
        if (typeof currentPlayerAge !== 'undefined' && currentPlayerAge > 0) {
            ageVal.innerText = `${currentPlayerAge} ${currentLang === 'pt' ? 'anos' : 'years'}`;
        } else {
            ageVal.innerText = "--";
        }
    }
    
    // Team
    const teamVal = document.getElementById("hud-team-name");
    const teamEmoji = document.getElementById("hud-team-emoji");
    if (teamVal) {
        if (selectedCareerTeam) {
            teamVal.innerText = selectedCareerTeam.name;
            if (teamEmoji) teamEmoji.innerText = getClubCrestEmoji(selectedCareerTeam.name);
        } else {
            teamVal.innerText = currentLang === 'pt' ? "Sem Clube" : "No Club";
            if (teamEmoji) teamEmoji.innerText = "⚽";
        }
    }
    
    // Overall
    const ovrVal = document.getElementById("hud-player-ovr");
    if (ovrVal) {
        const ovr = getPlayerOVR();
        if (ovr === null) {
            ovrVal.innerText = "--";
            ovrVal.className = "hud-val highlight";
        } else {
            ovrVal.innerText = `OVR ${ovr}`;
            
            // Dynamic OVR tiers
            ovrVal.className = "hud-val highlight";
            if (ovr >= 90) {
                ovrVal.classList.add("ovr-goat");
            } else if (ovr >= 80) {
                ovrVal.classList.add("ovr-gold");
            } else if (ovr >= 70) {
                ovrVal.classList.add("ovr-silver");
            } else {
                ovrVal.classList.add("ovr-bronze");
            }
        }
    }
    
    // Show HUD from step 1 to 14, hide on step 0 and 15 (start screen / results screen)
    if (currentStep > 0 && currentStep < 15) {
        hudEl.style.display = "flex";
    } else {
        hudEl.style.display = "none";
    }
}

function highlightRarityRow(winner) {
    const index = attributeTiers.findIndex(t => t.name === winner.name);
    document.querySelectorAll(".speed-rarity-table tbody tr").forEach(tr => tr.classList.remove("active-row"));
    const activeRow = document.getElementById(`row-speed-${index}`);
    if (activeRow) activeRow.classList.add("active-row");
}

function hexToRgb(hex) {
    const bigint = parseInt(hex.startsWith('#') ? hex.slice(1) : hex, 16);
    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;
    return `${r}, ${g}, ${b}`;
}

function resetResultBoxes() {
    const boxes = [
        { id: "box-continent", placeholder: "Pendente" },
        { id: "box-country", placeholder: "Aguardando..." },
        { id: "box-height", placeholder: "Aguardando..." },
        { id: "box-age", placeholder: "Aguardando..." },
        { id: "box-current-age", placeholder: "Aguardando..." },
        { id: "box-position", placeholder: "Aguardando..." },
        { id: "box-speed", placeholder: "Aguardando..." },
        { id: "box-finishing", placeholder: "Aguardando..." },
        { id: "box-dribbling", placeholder: "Aguardando..." },
        { id: "box-passing", placeholder: "Aguardando..." },
        { id: "box-strength", placeholder: "Aguardando..." },
        { id: "box-defending", placeholder: "Aguardando..." },
        { id: "box-seasons", placeholder: "Aguardando..." },
        { id: "box-clubs", placeholder: "Aguardando..." },
        { id: "box-league", placeholder: "Aguardando..." },
        { id: "box-team", placeholder: "Aguardando..." }
    ];

    boxes.forEach(item => {
        const box = document.getElementById(item.id);
        if (box) {
            box.className = "result-box";
            box.style = "";
            
            const placeholder = box.querySelector(".box-placeholder");
            const valueEl = box.querySelector(".box-value");
            const glow = box.querySelector(".box-glow");
            
            placeholder.classList.remove("hidden");
            placeholder.innerText = item.placeholder;
            valueEl.classList.add("hidden");
            valueEl.innerText = "-";
            
            if (glow) {
                glow.style = "";
            }
        }
    });

    // Limpar os cartões móveis de progresso
    const mobileBoxIds = [
        "m-box-origin", "m-box-height", "m-box-age", "m-box-current-age", "m-box-position",
        "m-box-speed", "m-box-finishing", "m-box-dribbling", "m-box-passing",
        "m-box-strength", "m-box-defending", "m-box-seasons", "m-box-clubs"
    ];
    mobileBoxIds.forEach(id => {
        const mCard = document.getElementById(id);
        if (mCard) {
            mCard.className = "quick-stat-card";
            mCard.style = "";
            const mVal = mCard.querySelector(".m-stat-val");
            if (mVal) mVal.innerText = "-";
        }
    });
}

function transitionToStep(step) {
    if (inSelectionTransition) return;
    
    currentStep = step;
    
    // Automatic Tab Switching based on active phase
    if (step >= 7 && step <= 12) {
        switchTab("tab-references");
    } else if (step >= 13 && step <= 14) {
        switchTab("tab-timeline");
    } else if (step === 15) {
        switchTab("tab-stats");
    } else if (step < 7) {
        switchTab("tab-stats");
    }
    
    if (currentStep === 14) {
        currentSubStep = 2;
        startCareerSubStep();
        return;
    }
    
    if (currentStep === 15) {
        appTitle.innerText = currentLang === 'pt' ? "Carreira Concluída" : "Career Completed";
        appSubtitle.innerText = currentLang === 'pt'
            ? "Parabéns! Sua jornada lendária pelos gramados foi eternizada nos livros de história."
            : "Congratulations! Your legendary journey on the pitch is forever written in history.";
        statusText.innerText = currentLang === 'pt' 
            ? "Clique em 'VER BIO' para reler sua biografia ou use a barra lateral."
            : "Click 'VIEW BIO' to read your biography or use the sidebar tabs.";
        spinBtn.innerHTML = "<span>" + translate("viewBioBtn", "VER BIO") + "</span>";
        spinBtn.disabled = false;
        resetJourneyBtn.disabled = false;
        
        // Finalizar cartões móveis com status concluído
        const mSeasons = document.getElementById("m-box-seasons");
        if (mSeasons) mSeasons.querySelector(".m-stat-val").innerText = "Concluída";
        const mClubs = document.getElementById("m-box-clubs");
        if (mClubs) mClubs.querySelector(".m-stat-val").innerText = "Concluído";
        
        showFinalJourney();
        return;
    }
    
    const visualAngle = currentAngle % 360;
    canvas.style.transition = "none";
    canvas.style.transform = "rotate(" + visualAngle + "deg)";
    currentAngle = visualAngle;
    
    document.querySelectorAll(".result-box").forEach(box => box.classList.remove("active-step"));

    // Set up step parameters
    if (currentStep === 1) {
        appTitle.innerText = "Carreira";
        appSubtitle.innerText = currentLang === 'pt'
            ? "Etapa 2: Descubra o seu país de origem na " + selectedContinent + "! (Chances baseadas na demografia real)"
            : "Step 2: Discover your country of origin in " + translateTerm("continents", selectedContinent) + "!";
        statusText.innerText = currentLang === 'pt' ? "Aguardando giro do país natal..." : "Waiting for origin country draw...";
        activateBox("box-country");
    } else if (currentStep === 2) {
        appTitle.innerText = "Carreira";
        appSubtitle.innerText = currentLang === 'pt'
            ? "Etapa 3: Qual é a sua altura corporal como atleta profissional?"
            : "Step 3: What is your physical height as a professional athlete?";
        statusText.innerText = currentLang === 'pt' ? "Aguardando giro da altura..." : "Waiting for height draw...";
        activateBox("box-height");
    } else if (currentStep === 3) {
        appTitle.innerText = "Carreira";
        appSubtitle.innerText = currentLang === 'pt'
            ? "Etapa 4: Com qual idade você subiu das categorias de base para estrear no profissional?"
            : "Step 4: At what age did you debut as a professional player?";
        statusText.innerText = currentLang === 'pt' ? "Aguardando giro da idade de profissionalização..." : "Waiting for debut age draw...";
        activateBox("box-age");
    } else if (currentStep === 4) {
        appTitle.innerText = "Carreira";
        appSubtitle.innerText = currentLang === 'pt'
            ? "Etapa 5: Qual será a sua posição de atuação nos gramados?"
            : "Step 5: What will be your position on the field?";
        statusText.innerText = currentLang === 'pt' ? "Aguardando giro da posição..." : "Waiting for position draw...";
        activateBox("box-position");
    } else if (currentStep === 5) {
        appTitle.innerText = "Nascimento";
        appSubtitle.innerText = currentLang === 'pt'
            ? "Etapa 6: Defina a sua Classe Social de origem!"
            : "Step 6: Determine your starting Social Class!";
        statusText.innerText = currentLang === 'pt' ? "Aguardando sorteio da classe social..." : "Waiting for social class draw...";
        activateBox("box-seasons");
    } else if (currentStep === 6) {
        appTitle.innerText = "Nascimento";
        appSubtitle.innerText = currentLang === 'pt'
            ? "Etapa 7: Gire a roleta para determinar seu Modificador de Evolução!"
            : "Step 7: Spin the wheel to determine your Evolution Modifier!";
        statusText.innerText = currentLang === 'pt' ? "Aguardando sorteio do modificador..." : "Waiting for evolution modifier draw...";
        activateBox("box-clubs");
    } else if (currentStep === 7) {
        appTitle.innerText = "Carreira";
        const isGoleiro = selectedPosition && selectedPosition.name === "Goleiro";
        appSubtitle.innerText = currentLang === 'pt'
            ? "Etapa 8: Defina o seu atributo de " + (isGoleiro ? "Tempo de Reação" : "Velocidade") + "! (Rank de 1 a 10)"
            : "Step 8: Define your " + (isGoleiro ? "Reaction Time" : "Speed") + " attribute! (Rank 1 to 10)";
        statusText.innerText = currentLang === 'pt' ? "Aguardando giro do " + (isGoleiro ? "tempo de reação" : "a velocidade") + "..." : "Waiting for attribute draw...";
        activateBox("box-speed");
        speedTableSection.classList.remove("hidden");
        updateTableVisibility();
    } else if (currentStep === 8) {
        appTitle.innerText = "Carreira";
        const isGoleiro = selectedPosition && selectedPosition.name === "Goleiro";
        appSubtitle.innerText = currentLang === 'pt'
            ? "Etapa 9: Defina o seu nível de " + (isGoleiro ? "Impulsão" : "Finalização") + "! (Rank de 1 a 10)"
            : "Step 9: Define your " + (isGoleiro ? "Jumping/Reflexes" : "Finishing") + " attribute! (Rank 1 to 10)";
        statusText.innerText = currentLang === 'pt' ? "Aguardando giro do " + (isGoleiro ? "impulsão" : "a finalização") + "..." : "Waiting for attribute draw...";
        activateBox("box-finishing");
    } else if (currentStep === 9) {
        appTitle.innerText = "Carreira";
        const isGoleiro = selectedPosition && selectedPosition.name === "Goleiro";
        appSubtitle.innerText = currentLang === 'pt'
            ? "Etapa 10: Defina o seu nível de " + (isGoleiro ? "Elasticidade" : "Drible") + "! (Rank de 1 a 10)"
            : "Step 10: Define your " + (isGoleiro ? "Elasticity" : "Dribbling") + " attribute! (Rank 1 to 10)";
        statusText.innerText = currentLang === 'pt' ? "Aguardando " + (isGoleiro ? "elasticidade" : "drible") + "..." : "Waiting for attribute draw...";
        activateBox("box-dribbling");
    } else if (currentStep === 10) {
        appTitle.innerText = "Carreira";
        appSubtitle.innerText = currentLang === 'pt'
            ? "Etapa 11: Defina o seu nível de Passe! (Rank de 1 a 10)"
            : "Step 11: Define your Passing attribute! (Rank 1 to 10)";
        statusText.innerText = currentLang === 'pt' ? "Aguardando passe..." : "Waiting for attribute draw...";
        activateBox("box-passing");
    } else if (currentStep === 11) {
        appTitle.innerText = "Carreira";
        appSubtitle.innerText = currentLang === 'pt'
            ? "Etapa 12: Defina a sua Força Física! (Rank de 1 a 10)"
            : "Step 12: Define your Strength/Physicality attribute! (Rank 1 to 10)";
        statusText.innerText = currentLang === 'pt' ? "Aguardando força física..." : "Waiting for attribute draw...";
        activateBox("box-strength");
    } else if (currentStep === 12) {
        appTitle.innerText = "Carreira";
        appSubtitle.innerText = currentLang === 'pt'
            ? "Etapa 13: Defina o seu nível de Combate e Desarme na Defesa! (Rank de 1 a 10)"
            : "Step 13: Define your Defending/Tackling attribute! (Rank 1 to 10)";
        statusText.innerText = currentLang === 'pt' ? "Aguardando defesa..." : "Waiting for attribute draw...";
        activateBox("box-defending");
    } else if (currentStep === 13) {
        currentClubIndex = 0;
        currentSubStep = 0;
        careerHistory = [];
        currentPlayerAge = parseInt(selectedAge.name) || 18;
        updateResultBox("box-current-age", `${currentPlayerAge} anos`, ["#1a2d4d", "#cbd5e1"]);
        const mCurrentAgeBox = document.getElementById("m-box-current-age");
        if (mCurrentAgeBox) {
            mCurrentAgeBox.classList.add("completed");
            const mVal = mCurrentAgeBox.querySelector(".m-stat-val");
            if (mVal) mVal.innerText = `${currentPlayerAge} anos`;
            mCurrentAgeBox.style.borderColor = "#1a2d4d";
            mCurrentAgeBox.style.color = "#ffffff";
        }
        
        const timelineContainer = document.getElementById("timelineContainer");
        if (timelineContainer) {
            timelineContainer.innerHTML = '<div class="timeline-placeholder">Aguardando início da carreira...</div>';
        }
        
        startCareerSubStep();
        return;
    }
    
    drawWheel();
    updateGameHUD();
}

function syncMobileQuickStatsActive() {
    const stepToMobileCardId = {
        0: "m-box-origin",
        1: "m-box-origin",
        2: "m-box-height",
        3: "m-box-age",
        4: "m-box-position",
        5: "m-box-seasons",  // Social Class
        6: "m-box-clubs",    // Evolution Modifier
        7: "m-box-speed",    // Speed
        8: "m-box-finishing",// Finishing
        9: "m-box-dribbling",// Dribbling
        10: "m-box-passing",  // Passing
        11: "m-box-strength", // Strength
        12: "m-box-defending",// Defending
        13: "m-box-origin",   // Career Loop
        14: "m-box-origin"    // Retirement
    };

    // Remove active-step de todos os cartões móveis
    document.querySelectorAll(".quick-stat-card").forEach(c => c.classList.remove("active-step"));

    const activeCardId = stepToMobileCardId[currentStep];
    if (activeCardId) {
        const card = document.getElementById(activeCardId);
        if (card) {
            card.classList.add("active-step");
            
            // Centraliza o cartão ativo na barra de rolagem móvel
            const track = document.querySelector(".mobile-quick-stats-track");
            if (track) {
                const trackWidth = track.clientWidth;
                const cardLeft = card.offsetLeft;
                const cardWidth = card.clientWidth;
                track.scrollTo({
                    left: cardLeft - (trackWidth / 2) + (cardWidth / 2),
                    behavior: 'smooth'
                });
            }
        }
    }
}

function activateBox(boxId) {
    const box = document.getElementById(boxId);
    box.classList.add("active-step");
    box.querySelector(".box-placeholder").innerText = "Pendente";
}

function getCountryFlag(countryName) {
    if (!countryName) return "🏳️";
    const norm = countryName.trim().toLowerCase();
    const flags = {
        "nigéria": "🇳🇬", "etiópia": "🇪🇹", "egito": "🇪🇬", "r.d. congo": "🇨🇩", "áfrica do sul": "🇿🇦", "quênia": "🇰🇪",
        "estados unidos": "🇺🇸", "usa": "🇺🇸", "eua": "🇺🇸", "us": "🇺🇸", "méxico": "🇲🇽", "canadá": "🇨🇦", "ca": "🇨🇦", "guatemala": "🇬🇹", "cuba": "🇨🇺",
        "brasil": "🇧🇷", "br": "🇧🇷", "colômbia": "🇨🇴", "argentina": "🇦🇷", "ar": "🇦🇷", "peru": "🇵🇪", "venezuela": "🇻🇪", "chile": "🇨🇱",
        "índia": "🇮🇳", "china": "🇨🇳", "indonésia": "🇮🇩", "paquistão": "🇵🇰", "bangladesh": "🇧🇩", "japão": "🇯🇵", "jp": "🇯🇵", "filipinas": "🇵🇭",
        "rússia": "🇷🇺", "alemanha": "🇩🇪", "reino unido": "🇬🇧", "uk": "🇬🇧", "gb": "🇬🇧", "frança": "🇫🇷", "itália": "🇮🇹", "espanha": "🇪🇸", "ucrânia": "🇺🇦",
        "austrália": "🇦🇺", "papua nova guiné": "🇵🇬", "nova zelândia": "🇳🇿", "fiji": "🇫🇯"
    };
    return flags[norm] || "🏳️";
}

function formatCountryDisplay(countryName) {
    if (!countryName) return "";
    let name = countryName.trim();
    const norm = name.toLowerCase();
    
    if (norm === "ca") {
        name = "Canadá";
    } else if (norm === "us" || norm === "eua" || norm === "estados unidos" || norm === "united states") {
        name = "USA";
    } else if (norm === "br") {
        name = "Brasil";
    } else if (norm === "ar") {
        name = "Argentina";
    } else if (norm === "mx") {
        name = "México";
    } else if (norm === "jp") {
        name = "Japão";
    } else if (norm === "gb" || norm === "uk") {
        name = "Reino Unido";
    }
    
    const flag = getCountryFlag(name);
    return `${name} ${flag}`;
}

function getClubCrestEmoji(teamName) {
    const crests = {
        "Flamengo": "🔴⚫", "Palmeiras": "🟢⚪", "São Paulo": "🔴⚪🖤", "Corinthians": "🖤⚪",
        "Grêmio": "🩵⚪🖤", "Atlético Mineiro": "🖤⚪", "Fluminense": "🔴💚", "Botafogo": "🖤⚪⭐",
        "Vasco da Gama": "🖤⚪💢", "Cruzeiro": "🔵🦊", "Internacional": "🔴⚪", "Santos": "⚪🖤🐋",
        "Athletico Paranaense": "🔴⚫🌪️", "Bahia": "🔵🔴⚪", "Fortaleza": "🔵🔴⚪", "Red Bull Bragantino": "🔴⚪🐂",
        "Vitória": "🔴⚫🦁", "Criciúma": "💛🖤🐯", "Juventude": "🟢⚪🍀", "Cuiabá": "🔰🐟",
        
        "Manchester City": "🩵⛵", "Arsenal": "🔴🔫", "Liverpool": "🔴🦁", "Manchester United": "🔴😈",
        "Chelsea": "🔵🦁", "Tottenham": "⚪🐓", "Aston Villa": "🦁🟪", "Newcastle United": "🖤⚪🦅",
        "West Ham United": "⚒️🟪", "Brighton & Hove Albion": "🔵⚪🕊️", "Wolverhampton Wanderers": "🐺💛",
        "Crystal Palace": "🦅🔵", "Fulham": "⚪🖤🛡️", "Everton": "🔵🛡️", "Brentford": "🐝🔴",
        "Nottingham Forest": "🌳🔴", "Bournemouth": "🍒🍒", "Leicester City": "🦊🦊", "Southampton": "🔴😇",
        
        "Real Madrid": "⚪👑", "Barcelona": "🔵🔴🏰", "Atlético de Madrid": "🔴⚪🛡️", "Real Sociedad": "🔵⚪👑",
        "Real Betis": "🟢⚪🌴", "Sevilla": "🔴⚪🛡️", "Athletic Bilbao": "🔴⚪🦁", "Girona": "🔴⚪🔴",
        "Valencia": "🦇🦇", "Villarreal": "💛💛🚢", "Osasuna": "🔴🐃", "Getafe": "🔵🔵",
        
        "Inter de Milão": "🔵⚫🐍", "Juventus": "🖤⚪🦓", "Milan": "🔴⚫😈", "Napoli": "🔵🔵🦧",
        "Roma": "🟨🔴🐺", "Lazio": "🩵🦅", "Atalanta": "🔵⚫👩", "Fiorentina": "💜⚜️",
        
        "Bayern de Munique": "🔴🔵🛡️", "Borussia Dortmund": "💛🖤🐝", "Bayer Leverkusen": "🔴🖤🦁",
        "RB Leipzig": "🔴⚪🐂", "Eintracht Frankfurt": "🦅🔴", "Stuttgart": "🔴⚪⚔️",
        
        "Paris Saint-Germain": "🔵🗼🔴", "Olympique de Marseille": "🩵⚪⭐", "Monaco": "🔴⚪👑",
        "Lyon": "🦁🦁", "Lille": "🐕🔴", "Lens": "🔴🟡⚒️",
        
        "Inter Miami": "🩷🦩", "LA Galaxy": "⚪🌌", "LAFC": "🖤💛👑", "New York City FC": "🩵🗽",
        "Seattle Sounders": "🟢🟢🌊", "Orlando City": "💜🦁", "Columbus Crew": "💛🖤🛡️"
    };
    return crests[teamName] || "⚽";
}

function getPlayerOVR(optAttrs) {
    const speedSrc = optAttrs ? optAttrs.speed : selectedSpeed;
    const finishingSrc = optAttrs ? optAttrs.finishing : selectedFinishing;
    const dribblingSrc = optAttrs ? optAttrs.dribbling : selectedDribbling;
    const passingSrc = optAttrs ? optAttrs.passing : selectedPassing;
    const strengthSrc = optAttrs ? optAttrs.strength : selectedStrength;
    const defendingSrc = optAttrs ? optAttrs.defending : selectedDefending;

    if (!speedSrc || !finishingSrc || !dribblingSrc || !passingSrc || !strengthSrc || !defendingSrc) {
        return null;
    }

    const getStatVal = (statObj) => (statObj && statObj.name) ? (parseInt(statObj.name.split("/")[0]) || 5) : 5;

    const speed = getStatVal(speedSrc);
    const finishing = getStatVal(finishingSrc);
    const dribbling = getStatVal(dribblingSrc);
    const passing = getStatVal(passingSrc);
    const strength = getStatVal(strengthSrc);
    const defending = getStatVal(defendingSrc);
    
    const mapStat = (val) => Math.round(35 + val * 6.4);
    
    const sSpd = mapStat(speed);
    const sFin = mapStat(finishing);
    const sDri = mapStat(dribbling);
    const sPas = mapStat(passing);
    const sStr = mapStat(strength);
    const sDef = mapStat(defending);
    
    const pos = selectedPosition ? selectedPosition.name : "Meio-Campo";
    
    if (pos === "Goleiro") {
        return Math.round(sDri * 0.4 + sFin * 0.3 + sSpd * 0.15 + sPas * 0.15);
    }
    if (pos === "Zagueiro") {
        return Math.round(sDef * 0.5 + sStr * 0.3 + sPas * 0.1 + sSpd * 0.1);
    }
    if (pos === "Lateral Esquerdo" || pos === "Lateral Direito") {
        return Math.round(sSpd * 0.35 + sDef * 0.25 + sPas * 0.25 + sDri * 0.15);
    }
    if (pos === "Volante") {
        return Math.round(sDef * 0.35 + sPas * 0.25 + sStr * 0.25 + sDri * 0.15);
    }
    if (pos === "Meio-Campo") {
        return Math.round(sPas * 0.4 + sDri * 0.2 + sSpd * 0.15 + sStr * 0.15 + sDef * 0.1);
    }
    if (pos === "Meia-Armador") {
        return Math.round(sPas * 0.35 + sDri * 0.35 + sFin * 0.15 + sSpd * 0.15);
    }
    if (pos === "Ponta Esquerda" || pos === "Ponta Direito" || pos === "Ponta Direita") {
        return Math.round(sSpd * 0.4 + sDri * 0.3 + sFin * 0.2 + sPas * 0.1);
    }
    if (pos === "Centroavante") {
        return Math.round(sFin * 0.55 + sStr * 0.2 + sSpd * 0.15 + sDri * 0.1);
    }
    
    return Math.round((sSpd + sFin + sDri + sPas + sStr + sDef) / 6);
}

function getFUTStats(optAttrs) {
    const isGL = selectedPosition && selectedPosition.name === "Goleiro";
    
    const speedSrc = optAttrs ? optAttrs.speed : selectedSpeed;
    const finishingSrc = optAttrs ? optAttrs.finishing : selectedFinishing;
    const dribblingSrc = optAttrs ? optAttrs.dribbling : selectedDribbling;
    const passingSrc = optAttrs ? optAttrs.passing : selectedPassing;
    const strengthSrc = optAttrs ? optAttrs.strength : selectedStrength;
    const defendingSrc = optAttrs ? optAttrs.defending : selectedDefending;

    const sSpeed = speedSrc ? (parseInt(speedSrc.name.split("/")[0]) || 5) : 5;
    const sFinishing = finishingSrc ? (parseInt(finishingSrc.name.split("/")[0]) || 5) : 5;
    const sDribbling = dribblingSrc ? (parseInt(dribblingSrc.name.split("/")[0]) || 5) : 5;
    const sPassing = passingSrc ? (parseInt(passingSrc.name.split("/")[0]) || 5) : 5;
    const sStrength = strengthSrc ? (parseInt(strengthSrc.name.split("/")[0]) || 5) : 5;
    const sDefending = defendingSrc ? (parseInt(defendingSrc.name.split("/")[0]) || 5) : 5;
    
    const mapStat = (val) => Math.round(35 + val * 6.4);
    
    if (isGL) {
        const labelsGL = {
            pt: ["ELS", "IMP", "PAS", "REA", "DEF", "FOR"],
            en: ["DIV", "HAN", "KIC", "REF", "SPD", "POS"],
            es: ["EST", "MAN", "SAC", "REF", "VEL", "POS"],
            ja: ["DIV", "HAN", "KIC", "REF", "SPD", "POS"],
            zh: ["鱼跃", "手控", "开球", "反应", "速度", "防守"]
        };
        const langLabels = labelsGL[currentLang] || labelsGL["pt"];
        return [
            { val: mapStat(sDribbling), lbl: langLabels[0] },
            { val: mapStat(sFinishing), lbl: langLabels[1] },
            { val: mapStat(sPassing), lbl: langLabels[2] },
            { val: mapStat(sSpeed), lbl: langLabels[3] },
            { val: mapStat(sDefending), lbl: langLabels[4] },
            { val: mapStat(sStrength), lbl: langLabels[5] }
        ];
    } else {
        return [
            { val: mapStat(sSpeed), lbl: translate("futPAC") },  // Ritmo/Velocidade
            { val: mapStat(sFinishing), lbl: translate("futSHO") },  // Finalização
            { val: mapStat(sPassing), lbl: translate("futPAS") },    // Passe
            { val: mapStat(sDribbling), lbl: translate("futDRI") },  // Drible
            { val: mapStat(sDefending), lbl: translate("futDEF") },  // Defesa
            { val: mapStat(sStrength), lbl: translate("futPHY") }    // Físico/Força
        ];
    }
}

function getFUTAvatarEmoji() {
    if (ganhouBolaDeOuro) return "👑";
    if (selectedPosition) {
        const pos = selectedPosition.name;
        if (pos === "Goleiro") return "🧤";
        if (["Zagueiro", "Lateral Esquerdo", "Lateral Direito"].includes(pos)) return "🛡️";
        if (["Volante", "Meio-Campo", "Meia-Armador"].includes(pos)) return "🪄";
        if (["Ponta Esquerda", "Ponta Direita", "Centroavante"].includes(pos)) return "🔥";
    }
    return "🏃‍♂️";
}

function generateModalTrophiesHtml() {
    let html = '<div class="modal-trophies-list">';
    
    // Termos de troféus traduzidos
    const tLeague = currentLang === 'pt' ? 'Liga Nacional' : currentLang === 'en' ? 'National League' : currentLang === 'es' ? 'Liga Nacional' : currentLang === 'ja' ? '国内リーグ' : '国内顶级联赛';
    const tInter = currentLang === 'pt' ? 'Copa Intercontinental' : currentLang === 'en' ? 'Intercontinental Cup' : currentLang === 'es' ? 'Copa Intercontinental' : currentLang === 'ja' ? 'インターコンチネンタルカップ' : '丰田杯/洲际杯';
    const tWorld = currentLang === 'pt' ? 'Mundial de Clubes da FIFA' : currentLang === 'en' ? 'FIFA Club World Cup' : currentLang === 'es' ? 'Mundial de Clubes de la FIFA' : currentLang === 'ja' ? 'FIFAクラブワールドカップ' : '国际足联世俱杯';
    const tNone = currentLang === 'pt' ? 'Sem títulos oficiais conquistados' : currentLang === 'en' ? 'No official titles won' : currentLang === 'es' ? 'Sin títulos oficiales ganados' : currentLang === 'ja' ? '公式タイトル獲得なし' : '未赢得任何官方冠军';
    const tWc = currentLang === 'pt' ? 'Copa do Mundo da FIFA' : currentLang === 'en' ? 'FIFA World Cup' : currentLang === 'es' ? 'Copa Mundial de la FIFA' : currentLang === 'ja' ? 'FIFAワールドカップ' : '国际足联世界杯';
    const tSelNone = currentLang === 'pt' ? 'Convocado para a seleção (Sem títulos conquistados)' : currentLang === 'en' ? 'Called up to national team (No titles won)' : currentLang === 'es' ? 'Convocado a la selección (Sin títulos ganados)' : currentLang === 'ja' ? '代表招集 (タイトル獲得なし)' : '入选国家队 (未获得冠军)';
    const tBdor = currentLang === 'pt' ? 'Bola de Ouro (Melhor do Mundo)' : currentLang === 'en' ? 'Ballon d\'Or (World Player of the Year)' : currentLang === 'es' ? 'Balón de Oro (Mejor del Mundo)' : currentLang === 'ja' ? 'バロンドール (世界最優秀選手)' : '金球奖 (世界最佳球员)';

    // 1. Clubes
    careerHistory.forEach((rec, idx) => {
        let trophiesList = [];
        const cupName = getDomesticCupName(rec.league);
        const contName = rec.continentalTournament || getContinentalTournamentName(rec.league);
        
        // Tradução do nome do torneio de clubes
        let tCupName = cupName;
        if (currentLang === "en") tCupName = cupName.replace("Copa do ", "").replace("Copa de ", "") + " Cup";
        else if (currentLang === "ja") tCupName = cupName === "Copa do Brasil" ? "ブラジルカップ" : "カップ戦";
        else if (currentLang === "zh") tCupName = cupName === "Copa do Brasil" ? "巴西杯" : "国内杯赛";
        
        let tContName = translateContinentalTournamentName(contName, currentLang);
        
        if (rec.wonLeague && rec.leagueTitles > 0) {
            trophiesList.push(`<li><span class="trophy-icon">🏆</span> <strong>${rec.leagueTitles}x</strong> ${tLeague}</li>`);
        }
        if (rec.wonCup && rec.cupTitles > 0) {
            trophiesList.push(`<li><span class="trophy-icon">🏆</span> <strong>${rec.cupTitles}x</strong> ${tCupName}</li>`);
        }
        if (rec.wonContinental && rec.continentalTitles > 0) {
            trophiesList.push(`<li><span class="trophy-icon">🏆</span> <strong>${rec.continentalTitles}x</strong> ${tContName}</li>`);
        }
        if (rec.wonIntercontinental && rec.intercontinentalTitles > 0) {
            trophiesList.push(`<li><span class="trophy-icon">🌐</span> <strong>${rec.intercontinentalTitles}x</strong> ${tInter}</li>`);
        }
        if (rec.wonWorldClubCup && rec.worldClubCupTitles > 0) {
            trophiesList.push(`<li><span class="trophy-icon">👑</span> <strong>${rec.worldClubCupTitles}x</strong> ${tWorld}</li>`);
        }
        
        let statsText = "";
        if (selectedPosition && selectedPosition.name === "Goleiro") {
            statsText = `🧤 ${rec.cleanSheets || 0} SG ${rec.goals ? ` / ⚽ ${rec.goals} Gols` : ''}`;
        } else {
            statsText = `⚽ ${rec.goals || 0} Gols / 🪄 ${rec.assists || 0} Assist.`;
        }
        trophiesList.unshift(`<li><span class="trophy-icon">📊</span> <strong>Estatísticas:</strong> ${statsText}</li>`);
        
        if (trophiesList.length === 0) {
            trophiesList.push(`<li><span class="trophy-icon" style="opacity: 0.45;">⚪</span> ${tNone}</li>`);
        }
        
        const activeLeagueObj = leagues.find(l => l.name === rec.league) || leagues[1];
        const marketValueText = rec.marketValue ? `💰 Valor: ${rec.marketValue.name}` : '';
        html += `
            <div class="modal-trophy-card">
                <div class="modal-trophy-card-header">
                    <span class="modal-trophy-club" style="color: ${activeLeagueObj.color}">${getClubCrestEmoji(rec.team.name)} ${rec.team.name}</span>
                    <span class="modal-trophy-duration">${rec.years} ${rec.years === 1 ? 'ano' : 'anos'} (${rec.startYear}-${rec.endYear})</span>
                </div>
                <div style="font-size: 0.68rem; color: var(--color-text-secondary); margin-bottom: 5px; text-align: left; padding-left: 0.4rem; display: flex; justify-content: space-between; align-items: center; padding-right: 0.4rem;">
                    <span>${translateTerm("continents", rec.league) || rec.league}</span>
                    ${marketValueText ? `<span style="color: #4ade80; font-weight: 600;">${marketValueText}</span>` : ''}
                </div>
                <ul class="modal-trophy-ul">
                    ${trophiesList.join("")}
                </ul>
            </div>
        `;
    });
    
    // 2. Seleção
    if (convocandoSelecao) {
        let selectionTrophies = [];
        const contNameSel = getContinentalSelectionTournamentName();
        const tContSelName = translateContinentalTournamentName(contNameSel, currentLang);
        
        if (ganhouContinentalSelecoes && titulosContinentalSelecoesCount > 0) {
            selectionTrophies.push(`<li><span class="trophy-icon">🏆</span> <strong>${titulosContinentalSelecoesCount}x</strong> ${tContSelName}</li>`);
        }
        if (ganhouCopaMundo && titulosCopaMundoCount > 0) {
            selectionTrophies.push(`<li><span class="trophy-icon">🏆</span> <strong>${titulosCopaMundoCount}x</strong> ${tWc}</li>`);
        }
        if (copasJogadasAnos.length > 0) {
            selectionTrophies.push(`<li><span class="trophy-icon">⚽</span> <strong>Copas Disputadas:</strong> ${copasJogadasAnos.join(", ")}</li>`);
        }
        if (copasGanhasAnos.length > 0) {
            selectionTrophies.push(`<li><span class="trophy-icon">⭐</span> <strong>Copas Ganhas:</strong> ${copasGanhasAnos.join(", ")}</li>`);
        }
        
        if (selectionTrophies.length === 0) {
            selectionTrophies.push(`<li><span class="trophy-icon" style="opacity: 0.45;">⚪</span> ${tSelNone}</li>`);
        }
        
        const selectionTitle = currentLang === 'pt' ? `Seleção de ${selectedCountry.name}` : currentLang === 'en' ? `${translateTerm("countries", selectedCountry.name)} National Team` : currentLang === 'es' ? `Selección de ${translateTerm("countries", selectedCountry.name)}` : currentLang === 'ja' ? `${translateTerm("countries", selectedCountry.name)}代表` : `${translateTerm("countries", selectedCountry.name)}国家队`;
        const durationText = currentLang === 'pt' ? 'Internacional' : currentLang === 'en' ? 'International' : currentLang === 'es' ? 'Internacional' : currentLang === 'ja' ? '代表キャリア' : '国家队生涯';

        html += `
            <div class="modal-trophy-card selection-card">
                <div class="modal-trophy-card-header">
                    <span class="modal-trophy-club" style="color: #60a5fa">🇺🇳 ${currentLang === 'pt' ? `Seleção de ${selectedCountry.name}` : currentLang === 'en' ? `${translateTerm("countries", selectedCountry.name)} National Team` : currentLang === 'es' ? `Selección de ${translateTerm("countries", selectedCountry.name)}` : currentLang === 'ja' ? `${translateTerm("countries", selectedCountry.name)}代表` : `${translateTerm("countries", selectedCountry.name)}国家队`} ${getCountryFlag(selectedCountry.name)}</span>
                    <span class="modal-trophy-duration">${durationText}</span>
                </div>
                <ul class="modal-trophy-ul">
                    ${selectionTrophies.join("")}
                </ul>
            </div>
        `;
    }
    
    // 3. Prêmios Individuais
    if (ganhouBolaDeOuro && bolaDeOuroCount > 0) {
        const indTitle = currentLang === 'pt' ? 'Prêmios Individuais' : currentLang === 'en' ? 'Individual Awards' : currentLang === 'es' ? 'Premios Individuales' : currentLang === 'ja' ? '個人賞' : '个人荣誉';
        const indDuration = currentLang === 'pt' ? 'Consagração' : currentLang === 'en' ? 'Consecration' : currentLang === 'es' ? 'Consagración' : currentLang === 'ja' ? '栄誉' : '殿堂荣誉';
        html += `
            <div class="modal-trophy-card individual-card">
                <div class="modal-trophy-card-header">
                    <span class="modal-trophy-club" style="color: #fbbf24">⭐ ${indTitle}</span>
                    <span class="modal-trophy-duration">${indDuration}</span>
                </div>
                <ul class="modal-trophy-ul">
                    <li><span class="trophy-icon">⭐</span> <strong>${bolaDeOuroCount}x</strong> ${tBdor}</li>
                </ul>
            </div>
        `;
    }
    
    // Se o histórico de carreira estiver totalmente vazio
    if (careerHistory.length === 0 && !convocandoSelecao && (!ganhouBolaDeOuro || bolaDeOuroCount === 0)) {
        html += `
            <div class="timeline-placeholder" style="padding: 3rem 1rem;">
                😔 ${currentLang === 'pt' ? 'Nenhuma informação de carreira disponível.' : currentLang === 'en' ? 'No career information available.' : currentLang === 'es' ? 'Ninguna información de carrera disponible.' : currentLang === 'ja' ? 'キャリア情報がありません。' : '暂无职业生涯信息。'}
            </div>
        `;
    }
    
    html += '</div>';
    return html;
}

function getBestCardData() {
    let bestRecord = null;
    let maxOvr = -1;
    
    careerHistory.forEach((rec, idx) => {
        if (rec.ovr && rec.ovr >= maxOvr) {
            maxOvr = rec.ovr;
            bestRecord = { type: "club", index: idx, data: rec };
        }
    });
    
    const finalOvr = getPlayerOVR();
    if (finalOvr > maxOvr) {
        return { type: "final" };
    }
    
    if (bestRecord) {
        return bestRecord;
    } else {
        return { type: "final" };
    }
}

function showFinalJourney() {
    // Render trophies list
    const trophiesGallery = document.getElementById("modalTrophiesGallery");
    if (trophiesGallery) {
        trophiesGallery.innerHTML = generateModalTrophiesHtml();
    }

    summaryContinent.innerText = selectedContinent ? translateTerm("continents", selectedContinent) : "";
    summaryCountry.innerText = (selectedCountry && selectedCountry.name) ? translateTerm("countries", selectedCountry.name) : "";
    summaryHeight.innerText = selectedHeight ? selectedHeight.name : "";
    summaryAge.innerText = selectedAge ? selectedAge.name : "";
    summaryPosition.innerText = selectedPosition ? translateTerm("positions", selectedPosition.name) : "";
    
    // Função local para formatar e traduzir atributos do summary grid
    const formatAttr = (attrObj) => {
        if (!attrObj || !attrObj.name) return "";
        const parts = attrObj.name.split(" - ");
        return parts[0] + " - " + translateTerm("attributes", parts[1]);
    };
    summarySpeed.innerText = formatAttr(selectedSpeed);
    summaryFinishing.innerText = formatAttr(selectedFinishing);
    summaryDribbling.innerText = formatAttr(selectedDribbling);
    summaryPassing.innerText = formatAttr(selectedPassing);
    summaryStrength.innerText = formatAttr(selectedStrength);
    summaryDefending.innerText = formatAttr(selectedDefending);
    summarySeasons.innerText = selectedSocialClass ? getTranslatedSocialClassName(selectedSocialClass.name, currentLang) : "";
    summaryClubs.innerText = selectedEvolutionModifier ? getTranslatedModifierName(selectedEvolutionModifier.name, currentLang) : "";

    // Fetch and populate the 5 new summary items
    const summarySelection = document.getElementById("summarySelection");
    const summaryWorldCup = document.getElementById("summaryWorldCup");
    const summaryContinentalSelection = document.getElementById("summaryContinentalSelection");
    const summaryStats = document.getElementById("summaryStats");
    const summaryBallonDor = document.getElementById("summaryBallonDor");
    
    if (summarySelection) {
        summarySelection.innerText = convocandoSelecao 
            ? (currentLang === 'pt' ? "Convocado 🌟" : currentLang === 'en' ? "Called Up 🌟" : currentLang === 'es' ? "Convocado 🌟" : currentLang === 'ja' ? "招集 🌟" : "获得入选 🌟") 
            : (currentLang === 'pt' ? "Não convocado ❌" : currentLang === 'en' ? "Not Called ❌" : currentLang === 'es' ? "No convocado ❌" : currentLang === 'ja' ? "招集なし ❌" : "未获得入选 ❌");
        summarySelection.style.color = convocandoSelecao ? "#86efac" : "#fca5a5";
    }

    if (summaryWorldCup) {
        if (convocandoSelecao && jogouCopaMundo) {
            const labelCopas = currentLang === 'ja' ? '大会' : currentLang === 'zh' ? '届' : 'Copa(s)';
            summaryWorldCup.innerText = `${ganhouCopaMundo ? `${titulosCopaMundoCount}x 🏆` : "0x 🏆"} / ${quantidadeCopasDisputadas} ${labelCopas}`;
            summaryWorldCup.style.color = ganhouCopaMundo ? "#fef08a" : "#cbd5e1";
        } else {
            summaryWorldCup.innerText = currentLang === 'pt' ? "Não disputou ❌" : currentLang === 'en' ? "Didn't play ❌" : currentLang === 'es' ? "No disputó ❌" : currentLang === 'ja' ? "出場なし ❌" : "未参赛 ❌";
            summaryWorldCup.style.color = "#cbd5e1";
        }
    }

    if (summaryContinentalSelection) {
        const contName = getContinentalSelectionTournamentName();
        const translatedContName = translateContinentalTournamentName(contName, currentLang);
        if (convocandoSelecao) {
            summaryContinentalSelection.innerText = `${ganhouContinentalSelecoes ? `${titulosContinentalSelecoesCount}x 🏆` : "0x 🏆"} ${translatedContName.split(" ")[0]}`;
            summaryContinentalSelection.style.color = ganhouContinentalSelecoes ? "#fef08a" : "#cbd5e1";
        } else {
            summaryContinentalSelection.innerText = currentLang === 'pt' ? "Não disputou ❌" : currentLang === 'en' ? "Didn't play ❌" : currentLang === 'es' ? "No disputó ❌" : currentLang === 'ja' ? "出場なし ❌" : "未参赛 ❌";
            summaryContinentalSelection.style.color = "#cbd5e1";
        }
    }

    if (summaryStats) {
        const totalGoals = careerHistory.reduce((sum, r) => sum + (r.goals || 0), 0);
        const totalAssists = careerHistory.reduce((sum, r) => sum + (r.assists || 0), 0);
        const totalCleanSheets = careerHistory.reduce((sum, r) => sum + (r.cleanSheets || 0), 0);
        
        if (selectedPosition && selectedPosition.name === "Goleiro") {
            summaryStats.innerText = `${totalGoals} Gols / ${totalCleanSheets} SG`;
        } else {
            summaryStats.innerText = `${totalGoals} Gols / ${totalAssists} Assist.`;
        }
        summaryStats.style.color = "#cbd5e1";
    }

    if (summaryBallonDor) {
        if (ganhouBolaDeOuro) {
            summaryBallonDor.innerText = `${bolaDeOuroCount}x 🏆`;
            summaryBallonDor.style.color = "#fef08a";
        } else if (selectedBallonDorPlacement) {
            summaryBallonDor.innerText = selectedBallonDorPlacement.name;
            summaryBallonDor.style.color = "#cbd5e1";
        } else {
            summaryBallonDor.innerText = "0x 🏆";
            summaryBallonDor.style.color = "#cbd5e1";
        }
    }

    let careerJourneyText = "";
    let totalLeaguesWon = 0;
    let totalCupsWon = 0;
    let totalContinentalsWon = 0;
    let totalIntercontinentalsWon = 0;
    let totalWorldClubCupsWon = 0;

    const template = bioTemplates[currentLang] || bioTemplates["pt"];

    careerHistory.forEach((rec, idx) => {
        const clubNum = idx + 1;
        const cupName = getDomesticCupName(rec.league);
        const contName = rec.continentalTournament || getContinentalTournamentName(rec.league);
        
        let trophies = [];
        
        let translatedCupName = cupName;
        if (currentLang === "en") {
            translatedCupName = cupName.replace("Copa do ", "").replace("Copa de ", "") + " Cup";
        } else if (currentLang === "ja") {
            translatedCupName = cupName === "Copa do Brasil" ? "ブラジルカップ" : "カップ戦";
        } else if (currentLang === "zh") {
            translatedCupName = cupName === "Copa do Brasil" ? "巴西杯" : "国内杯赛";
        }
        
        let translatedContName = translateContinentalTournamentName(contName, currentLang);

        if (rec.wonLeague) {
            const term = currentLang === "pt" ? `${rec.leagueTitles}x Campeão da Liga` 
                        : currentLang === "en" ? `${rec.leagueTitles}x League Champion`
                        : currentLang === "es" ? `${rec.leagueTitles}x Campeón de Liga`
                        : currentLang === "ja" ? `リーグ優勝 ${rec.leagueTitles}回`
                        : `联赛冠军 ${rec.leagueTitles}次`;
            trophies.push(`<strong class="hl-gold">${term}</strong>`);
            totalLeaguesWon += rec.leagueTitles;
        }
        if (rec.wonCup) {
            const term = currentLang === "pt" ? `${rec.cupTitles}x Campeão da ${cupName}` 
                        : currentLang === "en" ? `${rec.cupTitles}x ${translatedCupName} Champion`
                        : currentLang === "es" ? `${rec.cupTitles}x Campeón de la ${cupName}`
                        : currentLang === "ja" ? `${translatedCupName}優勝 ${rec.cupTitles}回`
                        : `${translatedCupName}冠军 ${rec.cupTitles}次`;
            trophies.push(`<strong class="hl-gold">${term}</strong>`);
            totalCupsWon += rec.cupTitles;
        }
        if (rec.wonContinental) {
            const term = currentLang === "pt" ? `${rec.continentalTitles}x Campeão da ${contName}` 
                        : currentLang === "en" ? `${rec.continentalTitles}x ${translatedContName} Champion`
                        : currentLang === "es" ? `${rec.continentalTitles}x Campeón de la ${contName}`
                        : currentLang === "ja" ? `${translatedContName}優勝 ${rec.continentalTitles}回`
                        : `${translatedContName}冠军 ${rec.continentalTitles}次`;
            trophies.push(`<strong class="hl-gold">${term}</strong>`);
            totalContinentalsWon += rec.continentalTitles;
        }
        if (rec.wonIntercontinental) {
            const term = currentLang === "pt" ? `${rec.intercontinentalTitles}x Campeão da Copa Intercontinental` 
                        : currentLang === "en" ? `${rec.intercontinentalTitles}x Intercontinental Cup Champion`
                        : currentLang === "es" ? `${rec.intercontinentalTitles}x Campeón de la Copa Intercontinental`
                        : currentLang === "ja" ? `インターコンチネンタルカップ優勝 ${rec.intercontinentalTitles}回`
                        : `丰田杯/洲际杯冠军 ${rec.intercontinentalTitles}次`;
            trophies.push(`<strong class="hl-gold">${term}</strong>`);
            totalIntercontinentalsWon += rec.intercontinentalTitles;
        }
        if (rec.wonWorldClubCup) {
            const term = currentLang === "pt" ? `${rec.worldClubCupTitles}x Campeão do Mundial de Clubes da FIFA` 
                        : currentLang === "en" ? `${rec.worldClubCupTitles}x FIFA Club World Cup Champion`
                        : currentLang === "es" ? `${rec.worldClubCupTitles}x Campeón del Mundial de Clubes de la FIFA`
                        : currentLang === "ja" ? `FIFAクラブワールドカップ優勝 ${rec.worldClubCupTitles}回`
                        : `世俱杯冠军 ${rec.worldClubCupTitles}次`;
            trophies.push(`<strong class="hl-gold">${term}</strong>`);
            totalWorldClubCupsWon += rec.worldClubCupTitles;
        }
        
        let listStr = trophies.join(", ");
        let trophyStr = trophies.length > 0 
            ? template.trophyWonList.replace("{list}", listStr)
            : template.noTrophiesText;
            
        let evolutionStr = rec.improvedAttributes 
            ? template.evolvedText.replace("{num}", rec.numImproved).replace("{attrText}", rec.numImproved === 1 ? template.attrSingular : template.attrPlural)
            : template.noEvolutionText;
            
        let yearsText = rec.years === 1 ? template.yearsSingular : template.yearsPlural;
        
        let itemHtml = template.clubJourneyItem
            .replace("{clubNum}", clubNum)
            .replace("{teamName}", rec.team.name)
            .replace("{leagueName}", translateTerm("continents", rec.league) || rec.league.replace(/\s*\(.*?\)/, ""))
            .replace("{years}", rec.years)
            .replace("{yearsText}", yearsText)
            .replace("{trophyStr}", trophyStr)
            .replace("{evolutionStr}", evolutionStr);
            
        careerJourneyText += itemHtml;
    });

    const finalTeamObj = careerHistory[careerHistory.length - 1];
    
    // Calculate total years and clubs dynamically
    const totalYearsPlayed = careerHistory.reduce((sum, r) => sum + r.years, 0);
    const totalClubsPlayed = careerHistory.length;

    let seasonsText = "";
    if (currentLang === "en") {
        seasonsText = totalYearsPlayed === 1 ? "1 season" : `${totalYearsPlayed} seasons`;
    } else if (currentLang === "es") {
        seasonsText = totalYearsPlayed === 1 ? "1 temporada" : `${totalYearsPlayed} temporadas`;
    } else if (currentLang === "ja") {
        seasonsText = `${totalYearsPlayed}シーズン`;
    } else if (currentLang === "zh") {
        seasonsText = `${totalYearsPlayed}个赛季`;
    } else {
        seasonsText = totalYearsPlayed === 1 ? "1 temporada" : `${totalYearsPlayed} temporadas`;
    }

    let clubsText = "";
    if (currentLang === "en") {
        clubsText = totalClubsPlayed === 1 ? "1 club" : `${totalClubsPlayed} clubs`;
    } else if (currentLang === "es") {
        clubsText = totalClubsPlayed === 1 ? "1 club" : `${totalClubsPlayed} clubes`;
    } else if (currentLang === "ja") {
        clubsText = `${totalClubsPlayed}クラブ`;
    } else if (currentLang === "zh") {
        clubsText = `${totalClubsPlayed}个俱乐部`;
    } else {
        clubsText = totalClubsPlayed === 1 ? "1 clube" : `${totalClubsPlayed} clubes`;
    }
    
    // Club narrative
    let clubStory = template.clubStoryStart
        .replace("{continent}", translateTerm("continents", selectedContinent))
        .replace("{country}", translateTerm("countries", selectedCountry.name))
        .replace("{countryDesc}", getTranslatedCountryDesc(selectedCountry.name, currentLang))
        .replace("{height}", selectedHeight.name)
        .replace("{heightDesc}", getTranslatedHeightDesc(selectedHeight.desc, currentLang))
        .replace("{age}", selectedAge.name)
        .replace("{ageDesc}", getTranslatedAgeDesc(selectedAge.desc, currentLang))
        .replace("{position}", translateTerm("positions", selectedPosition.name))
        .replace("{positionDesc}", getTranslatedPositionDesc(selectedPosition.name, currentLang))
        .replace("{seasons}", seasonsText)
        .replace("{clubs}", clubsText)
        + careerJourneyText + "<br><br>";
        
    // International narrative
    let internationalStory = "";
    if (convocandoSelecao) {
        internationalStory += template.intCallUp.replace("{country}", translateTerm("countries", selectedCountry.name));
        
        if (jogouCopaMundo) {
            let edText = quantidadeCopasDisputadas === 1 ? template.editionSingular : template.editionPlural;
            let playedText = template.wcPlayed.replace("{wcEditions}", quantidadeCopasDisputadas).replace("{editionText}", edText);
            if (copasJogadasAnos.length > 0) {
                playedText += ` (${copasJogadasAnos.join(", ")})`;
            }
            internationalStory += playedText + ". ";
            
            if (ganhouCopaMundo) {
                let timesText = titulosCopaMundoCount === 1 ? template.timesSingular : template.timesPlural;
                let wonText = template.wcWon.replace("{wcCount}", titulosCopaMundoCount).replace("{timesText}", timesText);
                if (copasGanhasAnos.length > 0) {
                    wonText += ` (${copasGanhasAnos.join(", ")})`;
                }
                internationalStory += wonText + ". ";
            } else {
                internationalStory += template.wcNotWon;
            }
        } else {
            internationalStory += template.wcNotPlayed;
        }
        
        const contName = getContinentalSelectionTournamentName();
        const translatedContName = translateContinentalTournamentName(contName, currentLang);
        
        if (ganhouContinentalSelecoes) {
            let timesText = titulosContinentalSelecoesCount === 1 ? template.timesSingular : template.timesPlural;
            internationalStory += template.contWon.replace("{contName}", translatedContName).replace("{contCount}", titulosContinentalSelecoesCount).replace("{timesText}", timesText);
        } else {
            internationalStory += template.contNotWon.replace("{contName}", translatedContName);
        }
    } else {
        internationalStory += template.intNoCallUp.replace("{country}", translateTerm("countries", selectedCountry.name));
    }
    internationalStory += "<br><br>";
    
    // Goals & Assists narrative
    let statsStory = "";
    if (selectedPosition && selectedPosition.name === "Goleiro") {
        statsStory = `Ao longo de toda a sua trajetória profissional de elite, operando sob as traves, você acumulou estatísticas defensivas monumentais. Além de marcar <strong class="hl-rose">${selectedCareerGoals} gols</strong> (surpreendendo em cobranças de falta, pênaltis ou subidas dramáticas na área adversária no último minuto) e distribuir <strong class="hl-rose">${selectedCareerAssists} assistências</strong>, você alcançou a marca incrível de <strong class="hl-rose">${selectedCareerCleanSheets} jogos sem sofrer gols (Clean Sheets)</strong>, tornando-se uma verdadeira muralha intransponível.<br><br>`;
    } else {
        statsStory = `Ao longo de toda a sua trajetória profissional de elite, você acumulou estatísticas marcantes nos gramados. Com extrema presença de jogo e inteligência tática, você encerrou sua carreira oficial com a marca incrível de <strong class="hl-rose">${selectedCareerGoals} gols marcados</strong> e <strong class="hl-rose">${selectedCareerAssists} assistências distribuídas</strong> em partidas oficiais de clubes e seleção.<br><br>`;
    }
    
    // Ballon d'Or and Individual Climax
    let awardsStory = "";
    if (ganhouBolaDeOuro) {
        awardsStory += `Como consagração individual máxima de seu gênio inquestionável com a bola nos pés, você foi eleito o melhor jogador do planeta, conquistando a cobiçada <strong class="hl-gold">Bola de Ouro (${bolaDeOuroCount}x)</strong>. Suas atuações inesquecíveis e lances memoráveis justificaram plenamente cada troféu individual recebido.<br><br>`;
    } else if (selectedBallonDorPlacement) {
        awardsStory += `Apesar de não levar o troféu máximo para casa, seu talento foi amplamente reconhecido internacionalmente, alcançando a espetacular colocação de <strong class="hl-gold">${selectedBallonDorPlacement.name} do mundo</strong> na premiação da Bola de Ouro.<br><br>`;
    }
    
    const isGoleiro = selectedPosition && selectedPosition.name === "Goleiro";
    const speedAttrName = isGoleiro ? "Tempo de Reação" : "Velocidade";
    const finishingAttrName = isGoleiro ? "Impulsão" : "Finalização";
    const dribblingAttrName = isGoleiro ? "Elasticidade" : "Drible";
 
    let retirementText = "";
    if (selectedRetirementReason) {
        retirementText = `<br><br>Sua despedida oficial dos gramados ocorreu devido a <strong>${selectedRetirementReason.name}</strong> (${selectedRetirementReason.desc}). `;
    }

    const story = `${clubStory}
    ${internationalStory}
    ${statsStory}
    ${awardsStory}
    ${retirementText}<br>
    Você encerrou a sua gloriosa carreira no imponente <strong>${finalTeamObj.team.name}</strong>. Nos livros de história do futebol mundial, você ficará eternizado como uma verdadeira lenda viva, acumulando um recorde incrível de <strong>${totalLeaguesWon} Ligas Nacionais</strong>, <strong>${totalCupsWon} Copas Nacionais</strong>, <strong>${totalContinentalsWon} Torneios Continentais</strong>, <strong>${totalIntercontinentalsWon} Copas Intercontinentais</strong> e <strong>${totalWorldClubCupsWon} Mundiais de Clubes da FIFA</strong>. Seus atributos finais refletem o auge de sua evolução técnica: ${speedAttrName} ${selectedSpeed.name.split(" ")[0]}, ${finishingAttrName} ${selectedFinishing.name.split(" ")[0]}, ${dribblingAttrName} ${selectedDribbling.name.split(" ")[0]}, Passe ${selectedPassing.name.split(" ")[0]}, Força Física ${selectedStrength.name.split(" ")[0]} e Defesa ${selectedDefending.name.split(" ")[0]}. Um verdadeiro imortal do esporte!`;
    
    destinyStory.innerHTML = story;

    // FUT Card Generation
    const cardContainer = document.getElementById("fifaCardContainer");
    if (cardContainer) {
        // Create selector bar if not already present
        let selectorContainer = document.getElementById("cardSelectorContainer");
        if (!selectorContainer) {
            selectorContainer = document.createElement("div");
            selectorContainer.id = "cardSelectorContainer";
            selectorContainer.className = "no-print";
            selectorContainer.style.marginTop = "0.75rem";
            selectorContainer.style.display = "flex";
            selectorContainer.style.gap = "0.5rem";
            selectorContainer.style.width = "100%";
            selectorContainer.style.maxWidth = "260px";
            selectorContainer.style.justifyContent = "center";
            selectorContainer.style.alignItems = "center";
            
            cardContainer.parentNode.appendChild(selectorContainer);
        }

        function renderCard(ovrVal, attrsVal, clubNameVal, crestVal, isIcon) {
            const posMap = {
                "Goleiro": "GL", "Zagueiro": "ZAG", "Lateral Esquerdo": "LE", "Lateral Direito": "LD",
                "Volante": "VOL", "Meio-Campo": "MC", "Meia-Armador": "MEI", "Ponta Esquerda": "PE",
                "Ponta Direita": "PD", "Centroavante": "ATA"
            };
            const posAbbr = posMap[selectedPosition.name] || "CRA";
            
            let rarityClass = "card-bronze";
            if (isIcon) {
                rarityClass = "card-icon";
            } else if (ovrVal >= 80) {
                rarityClass = "card-gold";
            } else if (ovrVal >= 60) {
                rarityClass = "card-silver";
            }
            
            const futStats = getFUTStats(attrsVal);
            
            let totalClubTrophies = totalLeaguesWon + totalCupsWon + totalContinentalsWon + totalIntercontinentalsWon + totalWorldClubCupsWon;
            let badgesHtml = "";
            if (ganhouCopaMundo && titulosCopaMundoCount > 0) {
                badgesHtml += `<div class="fut-card-trophy-badge" title="Copa do Mundo">🏆 <span>${titulosCopaMundoCount}</span></div>`;
            }
            if (ganhouBolaDeOuro && bolaDeOuroCount > 0) {
                badgesHtml += `<div class="fut-card-trophy-badge" title="Bola de Ouro">⭐ <span>${bolaDeOuroCount}</span></div>`;
            }
            if (totalClubTrophies > 0) {
                badgesHtml += `<div class="fut-card-trophy-badge" title="Títulos por Clubes">👑 <span>${totalClubTrophies}</span></div>`;
            }
            
            const avatarEmoji = isIcon ? "👑" : getFUTAvatarEmoji();
            const flag = getCountryFlag(selectedCountry.name);

            cardContainer.innerHTML = `
                <div class="fut-card-container ${rarityClass}">
                    <div class="fut-card">
                        <div class="fut-card-header">
                            <div class="fut-card-badge-col">
                                <span class="fut-card-ovr">${ovrVal}</span>
                                <span class="fut-card-pos">${posAbbr}</span>
                                <span class="fut-card-flag" title="${selectedCountry.name}">${flag}</span>
                                <span class="fut-card-crest" title="${clubNameVal}">${crestVal}</span>
                            </div>
                            <div class="fut-card-avatar-wrapper">
                                <div class="fut-card-avatar-bg"></div>
                                <span class="fut-card-avatar-emoji">${avatarEmoji}</span>
                            </div>
                        </div>
                        
                        <input type="text" class="fut-card-name-input" id="futCardNameInput" value="${playerCardName}" placeholder="SEU NOME" maxlength="14" autocomplete="off" spellcheck="false" />
                        
                        <div class="fut-card-stats">
                            <div class="fut-card-stats-col">
                                <div class="fut-card-stat-item">
                                    <span class="fut-card-stat-val">${futStats[0].val}</span>
                                    <span class="fut-card-stat-lbl">${futStats[0].lbl}</span>
                                </div>
                                <div class="fut-card-stat-item">
                                    <span class="fut-card-stat-val">${futStats[1].val}</span>
                                    <span class="fut-card-stat-lbl">${futStats[1].lbl}</span>
                                </div>
                                <div class="fut-card-stat-item">
                                    <span class="fut-card-stat-val">${futStats[2].val}</span>
                                    <span class="fut-card-stat-lbl">${futStats[2].lbl}</span>
                                </div>
                            </div>
                            
                            <div class="fut-card-stats-divider"></div>
                            
                            <div class="fut-card-stats-col">
                                <div class="fut-card-stat-item">
                                    <span class="fut-card-stat-val">${futStats[3].val}</span>
                                    <span class="fut-card-stat-lbl">${futStats[3].lbl}</span>
                                </div>
                                <div class="fut-card-stat-item">
                                    <span class="fut-card-stat-val">${futStats[4].val}</span>
                                    <span class="fut-card-stat-lbl">${futStats[4].lbl}</span>
                                </div>
                                <div class="fut-card-stat-item">
                                    <span class="fut-card-stat-val">${futStats[5].val}</span>
                                    <span class="fut-card-stat-lbl">${futStats[5].lbl}</span>
                                </div>
                            </div>
                        </div>
                        
                        <div class="fut-card-trophies">
                            ${badgesHtml || '<div class="fut-card-trophy-badge" title="Títulos">⚽ <span>0</span></div>'}
                        </div>
                    </div>
                </div>
            `;
            
            const nameInput = document.getElementById("futCardNameInput");
            if (nameInput) {
                nameInput.addEventListener("input", (e) => {
                    playerCardName = e.target.value.toUpperCase();
                    const dashNameInput = document.getElementById("dashboardPlayerNameInput");
                    if (dashNameInput) {
                        dashNameInput.value = playerCardName;
                    }
                });
                nameInput.addEventListener("focus", (e) => {
                    if (e.target.value === "INSIRA SEU NOME") {
                        e.target.value = "";
                    }
                });
                nameInput.addEventListener("blur", (e) => {
                    if (e.target.value.trim() === "") {
                        e.target.value = "INSIRA SEU NOME";
                        playerCardName = "INSIRA SEU NOME";
                        const dashNameInput = document.getElementById("dashboardPlayerNameInput");
                        if (dashNameInput) {
                            dashNameInput.value = "INSIRA SEU NOME";
                        }
                    }
                });
            }
        }

        let optionsHtml = `<option value="best">${currentLang === 'pt' ? 'Melhor Carta ⭐' : 'Best Card ⭐'}</option>`;
        optionsHtml += `<option value="final">${currentLang === 'pt' ? 'Fim de Carreira' : 'Career End'}</option>`;
        
        careerHistory.forEach((rec, idx) => {
            const clubName = rec.team ? rec.team.name : "Clube";
            optionsHtml += `<option value="${idx}">${idx + 1}º: ${clubName} (OVR ${rec.ovr || '--'})</option>`;
        });
        
        selectorContainer.innerHTML = `
            <select id="cardClubSelect" style="flex: 1; min-width: 0; padding: 0.4rem 0.6rem; border-radius: 8px; border: 1px solid rgba(255,255,255,0.15); background: rgba(15,23,42,0.95); color: #f1f5f9; font-family: 'Outfit', sans-serif; font-size: 0.75rem; font-weight: 600; cursor: pointer; outline: none; transition: all 0.2s; box-shadow: 0 4px 12px rgba(0,0,0,0.3); box-sizing: border-box;">
                ${optionsHtml}
            </select>
            <button id="bestCardBtn" style="padding: 0.4rem 0.75rem; border-radius: 8px; border: 1px solid #eab308; background: rgba(234,179,8,0.15); color: #fef08a; font-family: 'Outfit', sans-serif; font-size: 0.75rem; font-weight: 700; cursor: pointer; transition: all 0.2s; white-space: nowrap; box-shadow: 0 4px 12px rgba(234,179,8,0.15);" title="Mostrar a melhor carta da carreira">
                ${currentLang === 'pt' ? 'Melhor' : 'Best'} ⭐
            </button>
        `;

        const clubSelect = document.getElementById("cardClubSelect");
        const bestBtn = document.getElementById("bestCardBtn");
        
        function handleCardChange(val) {
            const dashOvr = document.getElementById("dashboardOvrBadge");
            if (val === "best") {
                const best = getBestCardData();
                if (best.type === "club") {
                    const rec = best.data;
                    renderCard(rec.ovr, rec.attributes, rec.team.name, getClubCrestEmoji(rec.team.name), false);
                    clubSelect.value = best.index.toString();
                    if (dashOvr) dashOvr.innerText = `OVR ${rec.ovr}`;
                } else {
                    const finalOvr = getPlayerOVR();
                    const lastClubName = finalTeamObj ? finalTeamObj.team.name : "";
                    const crest = getClubCrestEmoji(lastClubName);
                    const avgAttrVal = getPlayerAverageAttribute();
                    const isIcon = ganhouBolaDeOuro || avgAttrVal >= 9.0;
                    renderCard(finalOvr, null, lastClubName, crest, isIcon);
                    clubSelect.value = "final";
                    if (dashOvr) dashOvr.innerText = `OVR ${finalOvr}`;
                }
            } else if (val === "final") {
                const finalOvr = getPlayerOVR();
                const lastClubName = finalTeamObj ? finalTeamObj.team.name : "";
                const crest = getClubCrestEmoji(lastClubName);
                const avgAttrVal = getPlayerAverageAttribute();
                const isIcon = ganhouBolaDeOuro || avgAttrVal >= 9.0;
                renderCard(finalOvr, null, lastClubName, crest, isIcon);
                if (dashOvr) dashOvr.innerText = `OVR ${finalOvr}`;
            } else {
                const idx = parseInt(val);
                const rec = careerHistory[idx];
                if (rec) {
                    renderCard(rec.ovr, rec.attributes, rec.team.name, getClubCrestEmoji(rec.team.name), false);
                    if (dashOvr) dashOvr.innerText = `OVR ${rec.ovr}`;
                }
            }
        }
        
        if (clubSelect) {
            clubSelect.addEventListener("change", (e) => {
                handleCardChange(e.target.value);
            });
        }
        
        if (bestBtn) {
            bestBtn.addEventListener("click", () => {
                clubSelect.value = "best";
                handleCardChange("best");
            });
            bestBtn.addEventListener("mouseover", () => {
                bestBtn.style.background = "rgba(234,179,8,0.3)";
            });
            bestBtn.addEventListener("mouseout", () => {
                bestBtn.style.background = "rgba(234,179,8,0.15)";
            });
        }
        
        handleCardChange("best");
    }
 
    // Popular campos do Dashboard Final
    const dashOvr = document.getElementById("dashboardOvrBadge");
    if (dashOvr) {
        dashOvr.innerText = `OVR ${getPlayerOVR()}`;
    }

    const dashPos = document.getElementById("dashboardPlayerPosition");
    if (dashPos) {
        dashPos.innerText = selectedPosition ? (translateTerm("positions", selectedPosition.name) || selectedPosition.name) : "-";
    }

    const dashOrigin = document.getElementById("dashboardPlayerOrigin");
    if (dashOrigin) {
        dashOrigin.innerText = selectedCountry ? formatCountryDisplay(selectedCountry.name) : "-";
    }

    const summaryCareer = document.getElementById("summaryCareer");
    if (summaryCareer) {
        summaryCareer.innerText = `${totalYearsPlayed} Temp. / ${totalClubsPlayed} ${totalClubsPlayed === 1 ? 'Clube' : 'Clubes'}`;
    }

    const summaryClubTrophies = document.getElementById("summaryClubTrophies");
    if (summaryClubTrophies) {
        let totalClubTrophies = totalLeaguesWon + totalCupsWon + totalContinentalsWon + totalIntercontinentalsWon + totalWorldClubCupsWon;
        summaryClubTrophies.innerText = `${totalClubTrophies} Títulos`;
    }

    const summaryNationalTrophies = document.getElementById("summaryNationalTrophies");
    if (summaryNationalTrophies) {
        if (convocandoSelecao) {
            const list = [];
            if (titulosCopaMundoCount > 0) {
                list.push(`${titulosCopaMundoCount}x Copa do Mundo`);
            }
            if (titulosContinentalSelecoesCount > 0) {
                const contName = getContinentalSelectionTournamentName();
                const translatedContName = translateContinentalTournamentName(contName, currentLang);
                list.push(`${titulosContinentalSelecoesCount}x ${translatedContName}`);
            }
            if (list.length > 0) {
                summaryNationalTrophies.innerText = list.join(" / ");
            } else {
                summaryNationalTrophies.innerText = currentLang === 'pt' ? "0 Títulos" : "0 Titles";
            }
        } else {
            summaryNationalTrophies.innerText = currentLang === 'pt' ? "Não convocado ❌" : "Not called up ❌";
        }
    }

    const summaryHeightAge = document.getElementById("summaryHeightAge");
    if (summaryHeightAge) {
        const startAge = (selectedAge && selectedAge.name) ? parseInt(selectedAge.name) : 18;
        summaryHeightAge.innerText = `${selectedHeight ? selectedHeight.name : "-"} / ${startAge} anos`;
    }

    const summaryRetirement = document.getElementById("summaryRetirement");
    if (summaryRetirement) {
        summaryRetirement.innerText = selectedRetirementReason ? selectedRetirementReason.name : "-";
    }

    // Sincronização de nomes editáveis
    const dashNameInput = document.getElementById("dashboardPlayerNameInput");
    
    if (dashNameInput) {
        dashNameInput.value = playerCardName || "";
        const newDashNameInput = dashNameInput.cloneNode(true);
        dashNameInput.parentNode.replaceChild(newDashNameInput, dashNameInput);
        
        newDashNameInput.addEventListener("input", (e) => {
            playerCardName = e.target.value.toUpperCase();
            const currentCardNameInput = document.getElementById("futCardNameInput");
            if (currentCardNameInput) currentCardNameInput.value = playerCardName;
        });
        
        newDashNameInput.addEventListener("focus", (e) => {
            if (e.target.value === "INSIRA SEU NOME") {
                e.target.value = "";
            }
        });
        
        newDashNameInput.addEventListener("blur", (e) => {
            if (e.target.value.trim() === "") {
                e.target.value = "INSIRA SEU NOME";
                playerCardName = "INSIRA SEU NOME";
                const currentCardNameInput = document.getElementById("futCardNameInput");
                if (currentCardNameInput) currentCardNameInput.value = "INSIRA SEU NOME";
            }
        });
    }

    // Conversão de valor de mercado EUR/BRL
    let peakValueEUR = 0;
    careerHistory.forEach(rec => {
        if (rec.marketValue && rec.marketValue.rawValue > peakValueEUR) {
            peakValueEUR = rec.marketValue.rawValue;
        }
    });

    let currencyIsBRL = false; // Inicia em Euros
    function formatMarketValueBRL(val) {
        if (val >= 1000000000) {
            return "R$ " + (val / 1000000000).toFixed(1).replace(".0", "") + " BI";
        }
        if (val >= 1000000) {
            return "R$ " + (val / 1000000).toFixed(1).replace(".0", "") + " MI";
        }
        return "R$ " + Math.round(val / 1000) + " mil";
    }

    function updateMarketValueDisplay() {
        const summaryMarketValue = document.getElementById("summaryMarketValue");
        const currencyToggleBtn = document.getElementById("currencyToggleBtn");
        if (!summaryMarketValue) return;
        
        if (currencyIsBRL) {
            const valBRL = peakValueEUR * 6; // Conversão aproximada 1 EUR = 6 BRL
            summaryMarketValue.innerText = formatMarketValueBRL(valBRL);
            if (currencyToggleBtn) currencyToggleBtn.innerText = "€";
        } else {
            summaryMarketValue.innerText = formatMarketValue(peakValueEUR);
            if (currencyToggleBtn) currencyToggleBtn.innerText = "R$";
        }
    }

    const currencyToggleBtn = document.getElementById("currencyToggleBtn");
    if (currencyToggleBtn) {
        const newToggleBtn = currencyToggleBtn.cloneNode(true);
        currencyToggleBtn.parentNode.replaceChild(newToggleBtn, currencyToggleBtn);
        newToggleBtn.addEventListener("click", () => {
            currencyIsBRL = !currencyIsBRL;
            updateMarketValueDisplay();
        });
    }
    updateMarketValueDisplay();

    resultModal.classList.remove("hidden");
    startConfetti();
}

function resetWholeJourney() {
    resultModal.classList.add("hidden");
    stopConfetti();
    clearAllTimeouts();
    
    const selector = document.getElementById("cardSelectorContainer");
    if (selector) selector.remove();
    
    isWaitingToAdvance = false;
    nextAdvanceCallback = null;
    playerCardName = "INSIRA SEU NOME";
    
    currentStep = 0;
    selectedContinent = null;
    selectedCountry = null;
    selectedHeight = null;
    selectedAge = null;
    selectedPosition = null;
    selectedSpeed = null;
    selectedFinishing = null;
    selectedDribbling = null;
    selectedPassing = null;
    selectedStrength = null;
    selectedDefending = null;
    selectedSeasons = null;
    selectedClubs = null;

    // Reset Career Loop State Variables
    selectedCareerLeague = null;
    selectedCareerTeam = null;
    selectedCareerYears = 0;
    selectedClubGoals = 0;
    selectedClubAssists = 0;
    selectedClubCleanSheets = 0;
    wonLeague = false;
    leagueTitlesCount = 0;
    wonCup = false;
    cupTitlesCount = 0;
    wonContinental = false;
    continentalTitlesCount = 0;
    selectedContinentalTournament = null;
    wonIntercontinental = false;
    intercontinentalTitlesCount = 0;
    wonWorldClubCup = false;
    worldClubCupTitlesCount = 0;
    improvedAttributes = false;
    numImprovedAttributes = 0;
    remainingAttributeImprovements = 0;
    numDeclinedAttributes = 0;
    remainingAttributeDeclines = 0;
    currentClubIndex = 0;
    currentSubStep = 0;
    remainingSeasons = 0;
    totalClubsCount = 0;
    careerHistory = [];

    // Reset Realistic Calendar, Dual Cup & Retirement Variables
    currentCalendarYear = 2026;
    globalTopTierWinningYears = [];
    intercontinentalEligibleCount = 0;
    cwcEligibleCount = 0;
    selectedRetirementReason = null;

    convocandoSelecao = false;
    jogouCopaMundo = false;
    copasJogadasAnos = [];
    copasGanhasAnos = [];
    quantidadeCopasDisputadas = 0;
    ganhouContinentalSelecoes = false;
    titulosContinentalSelecoesCount = 0;
    ganhouCopaMundo = false;
    titulosCopaMundoCount = 0;
    ganhouBolaDeOuro = false;
    bolaDeOuroCount = 0;
    selectedCareerGoals = 0;
    selectedCareerAssists = 0;
    selectedGoalsRange = null;
    selectedAssistsRange = null;
    selectedCareerCleanSheets = 0;
    selectedCleanSheetsRange = null;
    
    resetResultBoxes();
    
    // Clear Timeline Container
    const timelineContainer = document.getElementById("timelineContainer");
    if (timelineContainer) {
        timelineContainer.innerHTML = '<div class="timeline-placeholder">Aguardando início da carreira...</div>';
    }
    
    speedTableSection.classList.add("hidden");
    seasonsTableSection.classList.add("hidden");
    updateTableVisibility();
    document.querySelectorAll(".speed-rarity-table tbody tr").forEach(tr => tr.classList.remove("active-row"));
    
    document.getElementById("box-continent").classList.add("active-step");
    
    appTitle.innerText = "Carreira";
    appSubtitle.innerText = "Etapa 1: Gire a roleta para descobrir em qual continente você irá nascer!";
    statusText.innerText = "Aguardando giro do continente...";
    
    canvas.style.transition = "none";
    canvas.style.transform = "rotate(0deg)";
    currentAngle = 0;
    
    drawWheel();
    
    spinBtn.innerHTML = "<span>GIRAR</span>";
    spinBtn.disabled = false;
    resetJourneyBtn.disabled = true;
    updateGameHUD();
}

function getTeamStrength(teamName) {
    const stars5 = ["Flamengo", "Palmeiras", "Manchester City", "Real Madrid", "Bayern de Munique", "Paris Saint-Germain", "Inter Miami", "Al-Hilal", "Al-Nassr"];
    const stars4 = ["São Paulo", "Atlético Mineiro", "Arsenal", "Liverpool", "Manchester United", "Barcelona", "Atlético de Madrid", "Inter de Milão", "Juventus", "Milan", "Borussia Dortmund", "Bayer Leverkusen", "Monaco", "Lyon", "LA Galaxy", "LAFC", "Al-Ittihad", "Al-Ahli", "Al-Shabab", "Benfica", "Porto", "Sporting CP"];
    const stars3 = ["Fluminense", "Cruzeiro", "Grêmio", "Tottenham", "Chelsea", "Newcastle United", "Aston Villa", "Sevilla", "Real Sociedad", "Athletic Bilbao", "Roma", "Lazio", "Atalanta", "RB Leipzig", "Eintracht Frankfurt", "Stuttgart", "Lille", "Lens", "Columbus Crew", "Seattle Sounders", "Al-Ettifaq", "Al-Taawoun", "Al-Fateh", "Al-Qadsiah", "Braga"];
    const stars2 = ["Botafogo", "Vasco da Gama", "Santos", "Athletico Paranaense", "Red Bull Bragantino", "Bahia", "Fortaleza", "West Ham United", "Brighton & Hove Albion", "Everton", "Valencia", "Villarreal", "Real Betis", "Napoli", "Fiorentina", "Bologna", "Torino", "Genoa", "Wolfsburg", "Freiburg", "Werder Bremen", "Nice", "Rennes", "Reims", "Orlando City", "Atlanta United", "New York City FC", "Al-Khaleej", "Al-Wehda", "Al-Fayha", "Damac", "Al-Raed", "Al-Tai", "Vitória de Guimarães"];

    if (stars5.includes(teamName)) return 5;
    if (stars4.includes(teamName)) return 4;
    if (stars3.includes(teamName)) return 3;
    if (stars2.includes(teamName)) return 2;
    return 1;
}

function getHomeLeague() {
    if (!selectedCountry) return null;
    const country = selectedCountry.name;
    
    // Direct domestic mappings
    if (country === "Brasil") return "🇧🇷 Brasileirão (BRA)";
    if (country === "Portugal") return "🇵🇹 Liga Portugal (POR)";
    if (country === "Reino Unido" || country === "Inglaterra") return "🏴󠁧󠁢󠁥󠁮󠁧󠁿 Premier League (ING)";
    if (country === "Espanha") return "🇪🇸 La Liga (ESP)";
    if (country === "Itália") return "🇮🇹 Serie A (ITA)";
    if (country === "Alemanha") return "🇩🇪 Bundesliga (ALE)";
    if (country === "França") return "🇫🇷 Ligue 1 (FRA)";
    if (country === "Estados Unidos") return "🇺🇸 MLS (EUA)";
    if (country === "México") return "🇲🇽 Liga MX (MEX)";
    if (country === "Argentina") return "🇦🇷 Liga Profesional (ARG)";
    if (country === "Japão") return "🇯🇵 J1 League (JPN)";
    if (country === "Rússia") return "🇷🇺 Premier League (RUS)";
    if (country === "Arábia Saudita") return "🇸🇦 Saudi Pro League (SAU)";
    
    // Regional/Traditional gateway mapping for countries whose domestic leagues were removed
    // North America -> MLS
    if (country === "Canadá") return "🇺🇸 MLS (EUA)";
    
    // Central America -> Liga MX (Mexico)
    if (["Guatemala", "Cuba"].includes(country)) return "🇲🇽 Liga MX (MEX)";
    
    // South America -> Liga Profesional (Argentina)
    if (["Colômbia", "Peru", "Venezuela", "Chile"].includes(country)) return "🇦🇷 Liga Profesional (ARG)";
    
    // Africa -> Ligue 1 (FRA) (Traditional gateway for African players to Europe)
    if (["Nigéria", "Etiópia", "Egito", "R.D. Congo", "África do Sul", "Quênia"].includes(country)) return "🇫🇷 Ligue 1 (FRA)";
    
    // Asia & Oceania -> J1 League (JPN) (Top AFC league)
    if (["Índia", "China", "Indonésia", "Paquistão", "Bangladesh", "Filipinas", "Austrália", "Papua Nova Guiné", "Nova Zelândia", "Fiji"].includes(country)) return "🇯🇵 J1 League (JPN)";
    
    // Eastern Europe -> Russian Premier League
    if (country === "Ucrânia") return "🇷🇺 Premier League (RUS)";
    
    return "🏴󠁧󠁢󠁥󠁮󠁧󠁿 Premier League (ING)";
}

function getLeagueOptionsWithWeights() {
    const homeLeague = getHomeLeague();
    const sumAttr = getPlayerWeightedAttributeScore() * 6;
    
    const options = leagues.map(league => {
        const isEliteLeague = [
            "🏴󠁧󠁢󠁥󠁮󠁧󠁿 Premier League (ING)",
            "🇪🇸 La Liga (ESP)",
            "🇮🇹 Serie A (ITA)",
            "🇩🇪 Bundesliga (ALE)",
            "🇫🇷 Ligue 1 (FRA)",
            "🇧🇷 Brasileirão (BRA)"
        ].includes(league.name);
        
        let weight = isEliteLeague ? 25 : 10; // Base: elite leagues are favored
        
        // Apply attribute-based reputation multipliers
        if (sumAttr >= 48) {
            weight = isEliteLeague ? 60 : 5;
        } else if (sumAttr >= 36) {
            weight = isEliteLeague ? 40 : 8;
        } else if (sumAttr <= 24) {
            weight = isEliteLeague ? 6 : 15;
        }
        
        // On the very first contract spin, if there is a home league, give it a massive boost!
        if (currentClubIndex === 0) {
            if (selectedContinent && selectedContinent.name === "África") {
                if ([
                    "🏴󠁧󠁢󠁥󠁮󠁧󠁿 Premier League (ING)",
                    "🇫🇷 Ligue 1 (FRA)",
                    "🇧🇷 Brasileirão (BRA)"
                ].includes(league.name)) {
                    weight = 120;
                }
            } else if (homeLeague && league.name === homeLeague) {
                weight = 250;
            }
        }
        
        return { ...league, weight: weight };
    });

    const currentAge = currentPlayerAge;
    if (currentAge >= 30) {
        let retirementWeight = 0;
        if (currentAge >= 42) {
            retirementWeight = 1000;
        } else {
            const ageDiff = currentAge - 30;
            const weightsByAge = [5, 12, 25, 45, 75, 120, 180, 260, 360, 480, 620, 800];
            retirementWeight = weightsByAge[ageDiff] || 1000;
        }
        
        options.push({
            name: "Aposentou",
            gradient: ["#475569", "#0f172a"],
            color: "#475569",
            weight: retirementWeight,
            isRetirement: true
        });
    }

    return options;
}

function getTeamOptionsWithWeights(rawTeams, leagueName) {
    const sumAttr = getPlayerWeightedAttributeScore() * 6;
    
    // Calculate trophy multiplier based on previous club's achievements
    let trophyMultiplier = 1.0;
    if (careerHistory.length > 0) {
        const prevRecord = careerHistory[careerHistory.length - 1];
        let prevImportantTitles = 0;
        if (prevRecord.wonLeague && prevRecord.leagueTitles > 0) prevImportantTitles += prevRecord.leagueTitles;
        if (prevRecord.wonContinental && prevRecord.continentalTitles > 0) prevImportantTitles += prevRecord.continentalTitles * 1.5;
        if (prevRecord.wonWorldClubCup && prevRecord.worldClubCupTitles > 0) prevImportantTitles += prevRecord.worldClubCupTitles * 1.5;
        if (prevRecord.wonIntercontinental && prevRecord.intercontinentalTitles > 0) prevImportantTitles += prevRecord.intercontinentalTitles * 1.0;
        
        if (prevImportantTitles > 0) {
            trophyMultiplier += prevImportantTitles * 0.25; // +25% boost per trophy
        }
    }
    
    return rawTeams.map(team => {
        let teamObj = team;
        if (typeof team === 'string') {
            teamObj = { name: team, desc: getTeamDescription(team, leagueName) };
        }
        
        const strength = getTeamStrength(teamObj.name);
        let weight = 10; // Base weight
        
        if (sumAttr >= 48) {
            // World Class player: giants covet you
            if (strength === 5) weight = 45;
            else if (strength === 4) weight = 30;
            else if (strength === 3) weight = 15;
            else if (strength === 2) weight = 5;
            else weight = 2;
        } else if (sumAttr >= 36) {
            // Very Good player: high interest from top clubs
            if (strength === 5) weight = 30;
            else if (strength === 4) weight = 25;
            else if (strength === 3) weight = 18;
            else if (strength === 2) weight = 8;
            else weight = 4;
        } else if (sumAttr <= 24) {
            // Poor player: giants ignore you, must start in lower-tier clubs
            if (strength === 5) weight = 1;
            else if (strength === 4) weight = 3;
            else if (strength === 3) weight = 8;
            else if (strength === 2) weight = 20;
            else weight = 25;
        } else {
            // Mediano/Bom player: balanced scouting
            if (strength === 5) weight = 10;
            else if (strength === 4) weight = 12;
            else if (strength === 3) weight = 15;
            else if (strength === 2) weight = 12;
            else weight = 10;
        }
        
        // Apply trophy multiplier for 3, 4, and 5 star teams to make it easier to transfer to them
        if (strength >= 3) {
            weight = Math.round(weight * trophyMultiplier);
        }
        
        return { ...teamObj, weight: weight };
    });
}

function getDomesticCupName(leagueName) {
    if (!leagueName || typeof leagueName !== 'string') return "Copa Nacional";
    if (leagueName.includes("Brasileirão")) return "Copa do Brasil";
    if (leagueName.includes("Premier League")) return "FA Cup";
    if (leagueName.includes("La Liga")) return "Copa del Rey";
    if (leagueName.includes("Serie A")) return "Coppa Italia";
    if (leagueName.includes("Bundesliga")) return "DFB-Pokal";
    if (leagueName.includes("Ligue 1")) return "Coupe de France";
    if (leagueName.includes("MLS")) return "US Open Cup";
    if (leagueName.includes("Liga Profesional")) return "Copa Argentina";
    if (leagueName.includes("Liga MX")) return "Copa MX";
    if (leagueName.includes("J1 League")) return "Copa do Imperador";
    if (leagueName.includes("Liga Dimayor")) return "Copa Colombia";
    if (leagueName.includes("Saudi Pro League")) return "Copa do Rei";
    
    // Country codes mapping for generic names
    const countryMatch = leagueName.match(/\((.*?)\)/);
    if (countryMatch) {
        const code = countryMatch[1];
        if (code === "NGA") return "Copa da Nigéria";
        if (code === "RSA") return "Nedbank Cup";
        if (code === "CAN") return "Campeonato Canadense";
        if (code === "RUS") return "Copa da Rússia";
        if (code === "UKR") return "Copa da Ucrânia";
        if (code === "AUS") return "Australia Cup";
    }
    
    return "Copa Nacional";
}

function getContinentalTournamentName(leagueName) {
    if (!leagueName || typeof leagueName !== 'string') return "Torneio Continental";
    const countryMatch = leagueName.match(/\((.*?)\)/);
    if (!countryMatch) return "Torneio Continental";
    const code = countryMatch[1];
    
    // South America (CONMEBOL)
    if (["BRA", "ARG", "COL", "PER", "VEN", "CHI"].includes(code)) {
        return "Copa Libertadores";
    }
    // Europe (UEFA)
    if (["ING", "ESP", "ITA", "ALE", "FRA", "RUS", "UKR", "POR"].includes(code)) {
        return "UEFA Champions League";
    }
    // North America (CONCACAF)
    if (["EUA", "MEX", "CAN", "GUA", "CUB"].includes(code)) {
        return "Concacaf Champions Cup";
    }
    // Africa (CAF)
    if (["NGA", "ETH", "EGY", "COD", "RSA", "KEN"].includes(code)) {
        return "CAF Champions League";
    }
    // Asia/Australia (AFC)
    if (["IND", "CHN", "IDN", "PAK", "BGD", "JPN", "PHI", "AUS"].includes(code)) {
        return "AFC Champions League";
    }
    // Oceania (OFC)
    if (["PNG", "NZL", "FJI"].includes(code)) {
        return "OFC Champions League";
    }
    
    return "Torneio Continental";
}

function getContinentalTournamentOptions() {
    if (!selectedCareerLeague || !selectedCareerTeam) return [];
    
    const countryMatch = selectedCareerLeague.match(/\((.*?)\)/);
    const code = countryMatch ? countryMatch[1] : "Generic";
    
    const averageAttr = getPlayerAverageAttribute();
    const clubStrength = getTeamStrength(selectedCareerTeam.name);
    const score = averageAttr + (clubStrength * 1.5);
    
    let options = [];
    
    // Europe (UEFA)
    if (["ING", "ESP", "ITA", "ALE", "FRA", "RUS", "UKR"].includes(code)) {
        let wChampions = 10;
        let wEuropa = 40;
        let wConference = 50;
        
        if (score >= 13) {
            wChampions = 65;
            wEuropa = 25;
            wConference = 10;
        } else if (score >= 9) {
            wChampions = 30;
            wEuropa = 50;
            wConference = 20;
        }
        
        options = [
            { name: "UEFA Champions League", color: "#1e3a8a", weight: wChampions },
            { name: "UEFA Europa League", color: "#b45309", weight: wEuropa },
            { name: "UEFA Conference League", color: "#0f766e", weight: wConference }
        ];
    }
    // South America (CONMEBOL)
    else if (["BRA", "ARG", "COL", "PER", "VEN", "CHI"].includes(code)) {
        let wLibertadores = 20;
        let wSula = 80;
        
        if (score >= 11) {
            wLibertadores = 75;
            wSula = 25;
        } else if (score >= 8) {
            wLibertadores = 45;
            wSula = 55;
        }
        
        options = [
            { name: "Copa Libertadores", color: "#1e3a8a", weight: wLibertadores },
            { name: "Copa Sul-Americana", color: "#d97706", weight: wSula }
        ];
    }
    // North America (CONCACAF)
    else if (["EUA", "MEX", "CAN", "GUA", "CUB"].includes(code)) {
        let wChampionsCup = 30;
        let wLeaguesCup = 70;
        
        if (score >= 10) {
            wChampionsCup = 75;
            wLeaguesCup = 25;
        }
        
        options = [
            { name: "Concacaf Champions Cup", color: "#1e3a8a", weight: wChampionsCup },
            { name: "Leagues Cup", color: "#0f766e", weight: wLeaguesCup }
        ];
    }
    // Asia (AFC)
    else if (["IND", "CHN", "IDN", "PAK", "BGD", "JPN", "PHI", "AUS", "SAU"].includes(code)) {
        let wAfcChampions = 30;
        let wAfcCup = 70;
        
        if (score >= 10) {
            wAfcChampions = 75;
            wAfcCup = 25;
        }
        
        options = [
            { name: "AFC Champions League", color: "#1e3a8a", weight: wAfcChampions },
            { name: "AFC Cup", color: "#b45309", weight: wAfcCup }
        ];
    }
    // Fallback/Oceania/Africa
    else {
        let mainTourney = "Torneio Continental";
        let secTourney = "Taça Continental Secundária";
        
        if (["NGA", "ETH", "EGY", "COD", "RSA", "KEN"].includes(code)) {
            mainTourney = "CAF Champions League";
            secTourney = "CAF Confederations Cup";
        } else if (["PNG", "NZL", "FJI"].includes(code)) {
            mainTourney = "OFC Champions League";
            secTourney = "OFC Presidents Cup";
        }
        
        let wMain = 30;
        let wSec = 70;
        if (score >= 10) {
            wMain = 75;
            wSec = 25;
        }
        
        options = [
            { name: mainTourney, color: "#1e3a8a", weight: wMain },
            { name: secTourney, color: "#0f766e", weight: wSec }
        ];
    }
    
    return options;
}

function getOrdinalNumber(num) {
    const ordinals = ["primeiro", "segundo", "terceiro", "quarto", "quinto", "sexto"];
    return ordinals[num - 1] || `${num}º`;
}

function getPlayerAverageAttribute() {
    const speed = parseInt(selectedSpeed.name.split("/")[0]) || 5;
    const finishing = parseInt(selectedFinishing.name.split("/")[0]) || 5;
    const dribbling = parseInt(selectedDribbling.name.split("/")[0]) || 5;
    const passing = parseInt(selectedPassing.name.split("/")[0]) || 5;
    const strength = parseInt(selectedStrength.name.split("/")[0]) || 5;
    const defending = parseInt(selectedDefending.name.split("/")[0]) || 5;
    
    return (speed + finishing + dribbling + passing + strength + defending) / 6;
}

function getPlayerWeightedAttributeScore() {
    const isDefender = selectedPosition && ["Zagueiro", "Lateral Esquerdo", "Lateral Direito"].includes(selectedPosition.name);
    const isGoleiro = selectedPosition && selectedPosition.name === "Goleiro";
    
    const speed = parseInt(selectedSpeed.name.split("/")[0]) || 5;
    const finishing = parseInt(selectedFinishing.name.split("/")[0]) || 5;
    const dribbling = parseInt(selectedDribbling.name.split("/")[0]) || 5;
    const passing = parseInt(selectedPassing.name.split("/")[0]) || 5;
    const strength = parseInt(selectedStrength.name.split("/")[0]) || 5;
    const defending = parseInt(selectedDefending.name.split("/")[0]) || 5;
    
    if (isDefender) {
        // Defenders: defense has much higher weight (40% defending, 60% others combined)
        const othersAvg = (speed + finishing + dribbling + passing + strength) / 5;
        return defending * 0.40 + othersAvg * 0.60;
    }
    
    // Default or Goalkeeper: average of all status
    return (speed + finishing + dribbling + passing + strength + defending) / 6;
}

function getPositionAttributeTiers(attributeKey) {
    if (!selectedPosition) return attributeTiers;
    const position = selectedPosition.name;
    
    let isKey = false;
    switch (attributeKey) {
        case "speed":
            isKey = ["Ponta Esquerda", "Ponta Direita", "Lateral Esquerdo", "Lateral Direito"].includes(position);
            break;
        case "finishing":
            isKey = ["Centroavante", "Ponta Esquerda", "Ponta Direita"].includes(position);
            break;
        case "dribbling":
            isKey = ["Ponta Esquerda", "Ponta Direita", "Meia-Armador"].includes(position);
            break;
        case "passing":
            isKey = ["Meio-Campo", "Meia-Armador", "Volante", "Lateral Esquerdo", "Lateral Direito"].includes(position);
            break;
        case "strength":
            isKey = ["Centroavante", "Zagueiro", "Volante", "Goleiro"].includes(position);
            break;
        case "defending":
            isKey = ["Zagueiro", "Volante", "Goleiro", "Lateral Esquerdo", "Lateral Direito"].includes(position);
            break;
    }
    
    if (!isKey) return attributeTiers;
    
    // Dynamically increase weights for higher tiers (6/10 to 10/10)
    // and reduce weights for lower tiers (1/10 to 3/10) to make high tier results much more likely
    return attributeTiers.map((tier, index) => {
        let newWeight = tier.weight;
        if (index >= 5) {
            newWeight = tier.weight * 2.5; // 2.5x chance for excellent tiers
        } else if (index < 3) {
            newWeight = tier.weight * 0.4; // 0.4x chance for bad tiers
        }
        return { ...tier, weight: newWeight };
    });
}

function getContractYearsBonus() {
    if (!selectedCareerYears) return 0;
    const years = selectedCareerYears;
    if (years <= 1) return 0;
    if (years === 2) return 5;
    if (years === 3) return 10;
    if (years === 4) return 16;
    if (years === 5) return 22;
    return 30; // 6+ years
}

function getLeagueWinChance() {
    if (!selectedCareerTeam) return 10;
    const strength = getTeamStrength(selectedCareerTeam.name);
    let baseChance = 4;
    let multiplier = 0.10;
    switch (strength) {
        case 5: baseChance = 42; multiplier = 1.0; break;
        case 4: baseChance = 26; multiplier = 0.85; break;
        case 3: baseChance = 14; multiplier = 0.50; break;
        case 2: baseChance = 8; multiplier = 0.25; break;
        default: baseChance = 3; multiplier = 0.10; break;
    }
    const avgSkill = getPlayerAverageAttribute();
    const attrBonus = (avgSkill - 1) * 2.5; // Up to +22.5% for GOAT attributes
    const longevityBonus = getContractYearsBonus(); // Up to +30% for spending 6 years
    const rawChance = baseChance + attrBonus + longevityBonus;
    return Math.max(1, Math.min(95, Math.round(rawChance * multiplier)));
}

function getCupWinChance() {
    if (!selectedCareerTeam) return 10;
    const strength = getTeamStrength(selectedCareerTeam.name);
    let baseChance = 5;
    let multiplier = 0.15;
    switch (strength) {
        case 5: baseChance = 38; multiplier = 1.0; break;
        case 4: baseChance = 25; multiplier = 0.85; break;
        case 3: baseChance = 15; multiplier = 0.55; break;
        case 2: baseChance = 8; multiplier = 0.30; break;
        default: baseChance = 4; multiplier = 0.15; break;
    }
    const avgSkill = getPlayerAverageAttribute();
    const attrBonus = (avgSkill - 1) * 2.5;
    const longevityBonus = getContractYearsBonus();
    const rawChance = baseChance + attrBonus + longevityBonus;
    return Math.max(1, Math.min(95, Math.round(rawChance * multiplier)));
}

function getContinentalWinChance() {
    if (!selectedCareerTeam) return 5;
    const strength = getTeamStrength(selectedCareerTeam.name);
    let baseChance = 1;
    let multiplier = 0.08;
    switch (strength) {
        case 5: baseChance = 24; multiplier = 1.0; break;
        case 4: baseChance = 14; multiplier = 0.80; break;
        case 3: baseChance = 8; multiplier = 0.45; break;
        case 2: baseChance = 3; multiplier = 0.20; break;
        default: baseChance = 1; multiplier = 0.08; break;
    }
    const avgSkill = getPlayerAverageAttribute();
    const attrBonus = (avgSkill - 1) * 2.2;
    const longevityBonus = getContractYearsBonus();
    const rawChance = baseChance + attrBonus + longevityBonus;
    return Math.max(1, Math.min(92, Math.round(rawChance * multiplier)));
}

function getIntercontinentalWinChance() {
    if (!selectedCareerTeam || !selectedContinentalTournament) return 0;
    
    const strength = getTeamStrength(selectedCareerTeam.name);
    let baseChance = 10;
    
    const isEuropean = selectedCareerLeague && (
        selectedCareerLeague.includes("ING") || 
        selectedCareerLeague.includes("ESP") || 
        selectedCareerLeague.includes("ITA") || 
        selectedCareerLeague.includes("ALE") || 
        selectedCareerLeague.includes("FRA") || 
        selectedCareerLeague.includes("RUS")
    );
    
    const isSouthAmerican = selectedCareerLeague && (
        selectedCareerLeague.includes("BRA") || 
        selectedCareerLeague.includes("ARG")
    );
    
    if (isEuropean) {
        switch (strength) {
            case 5: baseChance = 85; break;
            case 4: baseChance = 75; break;
            case 3: baseChance = 65; break;
            default: baseChance = 55; break;
        }
    } else if (isSouthAmerican) {
        switch (strength) {
            case 5: baseChance = 45; break;
            case 4: baseChance = 35; break;
            case 3: baseChance = 25; break;
            default: baseChance = 15; break;
        }
    } else {
        // Outros continentes (Ásia, África, América do Norte, Oceania)
        switch (strength) {
            case 5: baseChance = 15; break;
            case 4: baseChance = 10; break;
            default: baseChance = 5; break;
        }
    }
    
    // Add boost if team is good/very good
    if (strength === 5) baseChance += 10;
    else if (strength === 4) baseChance += 5;
    
    const avgSkill = getPlayerWeightedAttributeScore();
    const attrBonus = (avgSkill - 1) * 2;
    
    return Math.min(98, Math.round(baseChance + attrBonus));
}

function getIntercontinentalCountOptions(max) {
    const options = [];
    const strength = selectedCareerTeam ? getTeamStrength(selectedCareerTeam.name) : 3;
    
    for (let i = 1; i <= max; i++) {
        // If team is good (strength >= 4), weight higher numbers more!
        let weight = 1;
        if (strength === 5) {
            weight = i * 5;
        } else if (strength === 4) {
            weight = i * 2.5;
        }
        options.push({ name: `${i}x`, value: i, weight: Math.max(1, Math.round(weight)) });
    }
    return options;
}

function getWorldClubCupWinChance() {
    if (!selectedCareerTeam || !selectedContinentalTournament) return 0;
    
    const strength = getTeamStrength(selectedCareerTeam.name);
    let baseChance = 5;
    
    const isEuropean = selectedCareerLeague && (
        selectedCareerLeague.includes("ING") || 
        selectedCareerLeague.includes("ESP") || 
        selectedCareerLeague.includes("ITA") || 
        selectedCareerLeague.includes("ALE") || 
        selectedCareerLeague.includes("FRA") || 
        selectedCareerLeague.includes("RUS")
    );
    
    const isSouthAmerican = selectedCareerLeague && (
        selectedCareerLeague.includes("BRA") || 
        selectedCareerLeague.includes("ARG")
    );
    
    if (isEuropean) {
        switch (strength) {
            case 5: baseChance = 65; break;
            case 4: baseChance = 50; break;
            case 3: baseChance = 35; break;
            default: baseChance = 25; break;
        }
    } else if (isSouthAmerican) {
        switch (strength) {
            case 5: baseChance = 25; break;
            case 4: baseChance = 18; break;
            case 3: baseChance = 12; break;
            default: baseChance = 8; break;
        }
    } else {
        switch (strength) {
            case 5: baseChance = 8; break;
            case 4: baseChance = 5; break;
            default: baseChance = 2; break;
        }
    }
    
    const avgSkill = getPlayerAverageAttribute();
    const attrBonus = (avgSkill - 1) * 1.5;
    
    return Math.min(90, Math.round(baseChance + attrBonus));
}

function getContinentalWinningYears(startYear, contractYears, titlesCount) {
    const years = [];
    for (let i = 0; i < contractYears; i++) {
        years.push(startYear + i);
    }
    if (titlesCount >= contractYears) {
        return years;
    }
    const winningYears = [];
    const tempYears = [...years];
    for (let i = 0; i < titlesCount; i++) {
        const index = Math.floor(Math.random() * tempYears.length);
        winningYears.push(tempYears.splice(index, 1)[0]);
    }
    return winningYears.sort((a, b) => a - b);
}

function getCareerYearsOptions() {
    const age = typeof currentPlayerAge !== 'undefined' ? currentPlayerAge : 18;
    
    let w1 = 10, w2 = 15, w3 = 25, w4 = 20, w5 = 15;
    let w6 = 0.05, w7 = 0.02, w8 = 0.01; // w>5 years are extremely hard now
    
    const options = [
        { name: `1 ${currentLang === 'pt' ? 'ano' : 'year'}`, value: 1, weight: w1 },
        { name: `2 ${currentLang === 'pt' ? 'anos' : 'years'}`, value: 2, weight: w2 },
        { name: `3 ${currentLang === 'pt' ? 'anos' : 'years'}`, value: 3, weight: w3 },
        { name: `4 ${currentLang === 'pt' ? 'anos' : 'years'}`, value: 4, weight: w4 },
        { name: `5 ${currentLang === 'pt' ? 'anos' : 'years'}`, value: 5, weight: w5 }
    ];
    
    if (age > 30) {
        // Very hard to sign long contracts if older than 30
        options.push(
            { name: `6 ${currentLang === 'pt' ? 'anos' : 'years'}`, value: 6, weight: 0.01 },
            { name: `7 ${currentLang === 'pt' ? 'anos' : 'years'}`, value: 7, weight: 0.005 },
            { name: `8 ${currentLang === 'pt' ? 'anos' : 'years'}`, value: 8, weight: 0.002 }
        );
    } else {
        options.push(
            { name: `6 ${currentLang === 'pt' ? 'anos' : 'years'}`, value: 6, weight: w6 },
            { name: `7 ${currentLang === 'pt' ? 'anos' : 'years'}`, value: 7, weight: w7 },
            { name: `8 ${currentLang === 'pt' ? 'anos' : 'years'}`, value: 8, weight: w8 },
            { name: `9 ${currentLang === 'pt' ? 'anos' : 'years'}`, value: 9, weight: 0.005 },
            { name: `10 ${currentLang === 'pt' ? 'anos' : 'years'}`, value: 10, weight: 0.002 },
            { name: `11 ${currentLang === 'pt' ? 'anos' : 'years'}`, value: 11, weight: 0.001 },
            { name: `12 ${currentLang === 'pt' ? 'anos' : 'years'}`, value: 12, weight: 0.0005 }
        );
    }
    
    return options;
}

function getSimNaoOptions(yesWeight) {
    return [
        { name: "Sim", weight: yesWeight, color: "#143d25", value: true },
        { name: "Não", weight: 100 - yesWeight, color: "#4c141d", value: false }
    ];
}

function getNumberOptions(max) {
    // 1. Obter a força do clube ou seleção atual
    let teamStrength = 3; // Valor padrão intermediário (3 estrelas)
    
    if (currentStep === 13) {
        if (selectedCareerTeam) {
            teamStrength = getTeamStrength(selectedCareerTeam.name);
        }
    } else if (currentStep === 14) {
        if (selectedCountry) {
            teamStrength = getNationalTeamStrength(selectedCountry.name);
        }
    }
    
    // 2. Obter a média dos atributos do jogador (escala de 1 a 10)
    const avgAttr = getPlayerAverageAttribute();
    
    // 3. Normalizar os fatores entre 0.0 e 1.0
    const normAttr = (avgAttr - 1) / 9; // Atributos do jogador (0.0 a 1.0)
    const normStrength = (teamStrength - 1) / 4; // Força da equipe (0.0 a 1.0)
    
    // 4. Calcular o fator de poder (peso: 60% força da equipe, 40% atributos do jogador)
    const powerFactor = (normAttr * 0.4) + (normStrength * 0.6);
    
    // 5. Mapear o fator de poder em um decaimento (decaimento base vai de 1.3 para potência máxima a 2.4 para potência mínima)
    const decayBase = 2.4 - (1.1 * powerFactor);
    
    const options = [];
    for (let i = 1; i <= max; i++) {
        // O peso diminui exponencialmente conforme a quantidade de títulos aumenta
        const weight = Math.round(100 / Math.pow(decayBase, i - 1));
        options.push({
            name: `${i} ${i === 1 ? 'vez' : 'vezes'}`,
            value: i,
            weight: Math.max(1, weight) // Garante peso mínimo de 1
        });
    }
    return options;
}

function getRetirementReasonOptions() {
    const options = [
        { name: "Dores Crônicas 🤕", desc: "dores crônicas incessantes nos joelhos e articulações, tornando o sacrifício físico diário insuportável", color: "#4c141d", weight: 10 },
        { name: "Lesão Grave 🏥", desc: "uma grave lesão de ligamento na pré-temporada, acelerando a decisão de pendurar as chuteiras", color: "#4c2d14", weight: 10 },
        { name: "Escolha Própria 🚶‍♂️", desc: "escolha própria de sair por cima, querendo aproveitar o tempo livre com a família enquanto ainda está no auge físico", color: "#143d25", weight: 10 },
        { name: "Idade Avançada 👴", desc: "idade avançada refletindo no ritmo físico, preferindo dar espaço para os jovens talentos brilharem", color: "#142d4c", weight: 10 },
        { name: "Desejo de ser Treinador 📋", desc: "o desejo ardente de iniciar imediatamente os estudos para se tornar treinador de futebol", color: "#2d144c", weight: 10 },
        { name: "Desgaste Mental 🧠", desc: "desgaste mental acumulado com a rotina pesada de viagens, hotéis e pressões insustentáveis da torcida", color: "#14404c", weight: 10 }
    ];
    
    const currentAge = currentPlayerAge;
    if (currentAge < 35) {
        return options.filter(opt => opt.name !== "Idade Avançada 👴");
    }
    
    return options;
}

function getAttributeImprovementChance() {
    let chance = 50; // Base chance
    
    // Check current club strength
    if (selectedCareerTeam) {
        const strength = getTeamStrength(selectedCareerTeam.name);
        if (strength === 5) chance += 20;
        else if (strength === 4) chance += 15;
        else if (strength === 3) chance += 8;
    }
    
    // Count titles won in the current contract
    const currentTitles = (wonLeague ? leagueTitlesCount : 0) + 
                          (wonCup ? cupTitlesCount : 0) + 
                          (wonContinental ? continentalTitlesCount : 0) + 
                          (wonIntercontinental ? intercontinentalTitlesCount : 0) + 
                          (wonWorldClubCup ? worldClubCupTitlesCount : 0);
    
    // Increase chance by +8% per title
    chance += currentTitles * 8;
    
    return Math.max(10, Math.min(95, chance));
}

function getAttributeImprovementCountOptions() {
    return [
        { name: "1 atributo", value: 1, weight: 35 },
        { name: "2 atributos", value: 2, weight: 25 },
        { name: "3 atributos", value: 3, weight: 15 },
        { name: "4 atributos", value: 4, weight: 12 },
        { name: "5 atributos", value: 5, weight: 8 },
        { name: "6 atributos", value: 6, weight: 5 }
    ];
}

function getAttributeOptions() {
    const isGoleiro = selectedPosition && selectedPosition.name === "Goleiro";
    return [
        { name: isGoleiro ? "Tempo de Reação" : "Velocidade", color: "#4d1a3a", key: "speed" },
        { name: isGoleiro ? "Impulsão" : "Finalização", color: "#4d1a1a", key: "finishing" },
        { name: isGoleiro ? "Elasticidade" : "Drible", color: "#2d1a4d", key: "dribbling" },
        { name: "Passe", color: "#1a2d4d", key: "passing" },
        { name: "Força", color: "#4d2d1a", key: "strength" },
        { name: "Defesa", color: "#1a4d2d", key: "defending" }
    ];
}

function startCareerSubStep() {
    updateGameHUD();
    spinBtn.disabled = false;
    resetJourneyBtn.disabled = false;

    if (inSelectionTransition) {
        startSelectionTransitionSubStep();
        return;
    }

    if (currentStep === 13) {
        updateAgeDisplay();
    }

    if (currentStep === 13) {
        const clubNum = currentClubIndex + 1;
        const ordinal = getOrdinalNumber(clubNum);

        switch (currentSubStep) {
            case 0:
                appTitle.innerText = getCareerHeader(`Carreira - ${clubNum}º Clube`);
                appSubtitle.innerText = `Em qual campeonato você jogará pelo seu ${ordinal} clube?`;
                statusText.innerText = "Aguardando sorteio do campeonato...";
                break;
            case 1:
                appTitle.innerText = getCareerHeader(`Carreira - ${clubNum}º Clube`);
                appSubtitle.innerText = `Qual time você defenderá no ${selectedCareerLeague}?`;
                statusText.innerText = `Aguardando sorteio do time no ${selectedCareerLeague}...`;
                break;
            case 2:
                appTitle.innerText = getCareerHeader(selectedCareerTeam.name);
                appSubtitle.innerText = `Quantos anos você permanecerá jogando pelo ${selectedCareerTeam.name}?`;
                statusText.innerText = "Aguardando sorteio de duração do contrato...";
                break;
            case 3:
                appTitle.innerText = getCareerHeader(selectedCareerTeam.name);
                appSubtitle.innerText = `Você conquistará a Liga Nacional jogando pelo ${selectedCareerTeam.name}?`;
                statusText.innerText = "Aguardando sorteio do título da Liga...";
                break;
            case 4:
                appTitle.innerText = getCareerHeader(selectedCareerTeam.name);
                appSubtitle.innerText = `Quantas Ligas Nacionais você venceu durante seu contrato pelo ${selectedCareerTeam.name}?`;
                statusText.innerText = "Aguardando sorteio da quantidade de títulos da Liga...";
                break;
            case 5:
                appTitle.innerText = getCareerHeader(selectedCareerTeam.name);
                appSubtitle.innerText = `Você conquistará a Copa Nacional jogando pelo ${selectedCareerTeam.name}?`;
                statusText.innerText = "Aguardando sorteio da Copa Nacional...";
                break;
            case 6:
                appTitle.innerText = getCareerHeader(selectedCareerTeam.name);
                appSubtitle.innerText = `Quantas Copas Nacionais você venceu durante seu contrato pelo ${selectedCareerTeam.name}?`;
                statusText.innerText = "Aguardando sorteio da quantidade de Copas Nacionais...";
                break;
            case 7:
                appTitle.innerText = getCareerHeader(selectedCareerTeam.name);
                appSubtitle.innerText = `Você conquistará um título internacional jogando pelo ${selectedCareerTeam.name}?`;
                statusText.innerText = "Aguardando sorteio do título continental...";
                break;
            case 12:
                appTitle.innerText = getCareerHeader(selectedCareerTeam.name);
                appSubtitle.innerText = `Qual campeonato continental você disputará pelo ${selectedCareerTeam.name}?`;
                statusText.innerText = "Aguardando sorteio do torneio continental...";
                break;
            case 8:
                appTitle.innerText = getCareerHeader(selectedCareerTeam.name);
                appSubtitle.innerText = `Quantos títulos internacionais você venceu pelo ${selectedCareerTeam.name}?`;
                statusText.innerText = "Aguardando sorteio da quantidade de títulos continentais...";
                break;
            case 13:
                appTitle.innerText = getCareerHeader(selectedCareerTeam.name);
                appSubtitle.innerText = `Disputando a Copa Intercontinental pelo ${selectedCareerTeam.name}. Será campeão?`;
                statusText.innerText = "Aguardando sorteio da Copa Intercontinental...";
                break;
            case 14:
                appTitle.innerText = getCareerHeader(selectedCareerTeam.name);
                appSubtitle.innerText = `Quantas Copas Intercontinentais você conquistou?`;
                statusText.innerText = "Aguardando quantidade de títulos da Copa Intercontinental...";
                break;
            case 15:
                appTitle.innerText = getCareerHeader(selectedCareerTeam.name);
                appSubtitle.innerText = `Disputando o Mundial de Clubes da FIFA. Será campeão?`;
                statusText.innerText = "Aguardando sorteio do Mundial de Clubes...";
                break;
            case 16:
                appTitle.innerText = getCareerHeader(selectedCareerTeam.name);
                appSubtitle.innerText = `Quantos Mundiais de Clubes da FIFA você conquistou?`;
                statusText.innerText = "Aguardando quantidade de títulos do Mundial de Clubes...";
                break;
            case 9:
                appTitle.innerText = getCareerHeader(selectedCareerTeam.name);
                if (currentPlayerAge >= 27) {
                    if (currentLang === 'pt') {
                        appSubtitle.innerText = `Você teve mudança de atributos defendendo o ${selectedCareerTeam.name}?`;
                        statusText.innerText = "Aguardando sorteio de mudança de atributos...";
                    } else if (currentLang === 'es') {
                        appSubtitle.innerText = `¿Tuviste cambios de atributos defendiendo al ${selectedCareerTeam.name}?`;
                        statusText.innerText = "Esperando sorteo de cambio de atributos...";
                    } else {
                        appSubtitle.innerText = `Did you have attribute changes playing for ${selectedCareerTeam.name}?`;
                        statusText.innerText = "Waiting for attribute change draw...";
                    }
                } else {
                    if (currentLang === 'pt') {
                        appSubtitle.innerText = `Seus treinamentos diários no ${selectedCareerTeam.name} renderam evolução técnica?`;
                        statusText.innerText = "Aguardando sorteio de evolução de atributos...";
                    } else if (currentLang === 'es') {
                        appSubtitle.innerText = `¿Tus entrenamientos diarios en el ${selectedCareerTeam.name} dieron evolución técnica?`;
                        statusText.innerText = "Esperando sorteo de evolución de atributos...";
                    } else {
                        appSubtitle.innerText = `Did your daily training at ${selectedCareerTeam.name} yield technical evolution?`;
                        statusText.innerText = "Waiting for technical evolution draw...";
                    }
                }
                break;
            case 10:
                appTitle.innerText = getCareerHeader(selectedCareerTeam.name);
                appSubtitle.innerText = `Quantos atributos técnicos você conseguirá aprimorar?`;
                statusText.innerText = "Aguardando quantidade de atributos a evoluir...";
                break;
            case 11:
                appTitle.innerText = getCareerHeader(selectedCareerTeam.name);
                appSubtitle.innerText = `Evolução de Atributo! Gire a roleta para descobrir qual atributo irá aprimorar! (${remainingAttributeImprovements} restante)`;
                statusText.innerText = "Aguardando sorteio do atributo a evoluir...";
                break;

            case 22:
                appTitle.innerText = getCareerHeader(selectedCareerTeam.name);
                if (currentLang === 'pt') {
                    appSubtitle.innerText = `Quantos atributos técnicos você irá perder por conta da idade?`;
                    statusText.innerText = "Aguardando sorteio de quantidade de declínios...";
                } else {
                    appSubtitle.innerText = `How many technical attributes will you lose due to age?`;
                    statusText.innerText = "Waiting for attribute decline count draw...";
                }
                break;
            case 23:
                appTitle.innerText = getCareerHeader(selectedCareerTeam.name);
                if (currentLang === 'pt') {
                    appSubtitle.innerText = `Declínio de Atributo! Gire a roleta para descobrir qual atributo irá regredir! (${remainingAttributeDeclines} restante)`;
                    statusText.innerText = "Aguardando sorteio do atributo a regredir...";
                } else {
                    appSubtitle.innerText = `Attribute Decline! Spin the wheel to find out which attribute will regress! (${remainingAttributeDeclines} left)`;
                    statusText.innerText = "Waiting for attribute decline selection...";
                }
                break;
            case 17:
                appTitle.innerText = getCareerHeader(selectedCareerTeam.name);
                if (currentLang === 'pt') {
                    appSubtitle.innerText = `Por qual valor de contratação o ${selectedCareerTeam.name} irá te contratar?`;
                    statusText.innerText = "Aguardando sorteio do valor de contratação...";
                } else {
                    appSubtitle.innerText = `For what signing fee will ${selectedCareerTeam.name} sign you?`;
                    statusText.innerText = "Waiting for signing value draw...";
                }
                break;
            case 18:
                appTitle.innerText = getCareerHeader(selectedCareerTeam.name);
                appSubtitle.innerText = `Quantos gols você marcou defendendo o ${selectedCareerTeam.name}?`;
                statusText.innerText = "Aguardando sorteio da quantidade de gols...";
                break;
            case 19:
                appTitle.innerText = getCareerHeader(selectedCareerTeam.name);
                appSubtitle.innerText = `Quantas assistências você distribuiu defendendo o ${selectedCareerTeam.name}?`;
                statusText.innerText = "Aguardando sorteio da quantidade de assistências...";
                break;
            case 20:
                appTitle.innerText = getCareerHeader(selectedCareerTeam.name);
                appSubtitle.innerText = `Quantos jogos sem sofrer gols (Clean Sheets) você obteve pelo ${selectedCareerTeam.name}?`;
                statusText.innerText = "Aguardando sorteio da quantidade de clean sheets...";
                break;
        }
    } else if (currentStep === 14) {
        switch (currentSubStep) {
            case 0:
                appTitle.innerText = currentLang === 'pt' ? "Estatísticas da Carreira" : "Career Statistics";
                appSubtitle.innerText = currentLang === 'pt' 
                    ? "Gire a roleta para determinar quantos gols você marcou na carreira!" 
                    : "Spin the wheel to determine how many career goals you scored!";
                statusText.innerText = currentLang === 'pt' ? "Aguardando sorteio dos gols da carreira..." : "Waiting for goals draw...";
                break;
            case 1:
                appTitle.innerText = currentLang === 'pt' ? "Estatísticas da Carreira" : "Career Statistics";
                if (selectedPosition && selectedPosition.name === "Goleiro") {
                    appSubtitle.innerText = currentLang === 'pt'
                        ? "Quantos clean sheets (jogos sem sofrer gols) você acumulou?"
                        : "How many clean sheets did you accumulate?";
                    statusText.innerText = currentLang === 'pt' ? "Aguardando sorteio de clean sheets..." : "Waiting for clean sheets draw...";
                } else {
                    appSubtitle.innerText = currentLang === 'pt'
                        ? "Quantas assistências você distribuiu para seus companheiros?"
                        : "How many assists did you provide to your teammates?";
                    statusText.innerText = currentLang === 'pt' ? "Aguardando sorteio das assistências..." : "Waiting for assists draw...";
                }
                break;
            case 2:
                appTitle.innerText = currentLang === 'pt' ? "Melhor do Mundo" : "World's Best Player";
                appSubtitle.innerText = currentLang === 'pt'
                    ? "Será que você conquistou a lendária Bola de Ouro na sua carreira?"
                    : "Did you win the legendary Ballon d'Or in your career?";
                statusText.innerText = currentLang === 'pt' ? "Aguardando sorteio da Bola de Ouro..." : "Waiting for Ballon d'Or draw...";
                break;
            case 3:
                appTitle.innerText = currentLang === 'pt' ? "Melhor do Mundo" : "World's Best Player";
                appSubtitle.innerText = currentLang === 'pt'
                    ? "Quantas vezes você foi eleito o Melhor do Mundo (Bola de Ouro)?"
                    : "How many times were you named the World's Best Player (Ballon d'Or)?";
                statusText.innerText = currentLang === 'pt' ? "Aguardando quantidade de prêmios..." : "Waiting for Ballon d'Or count...";
                break;
            case 5:
                appTitle.innerText = currentLang === 'pt' ? "Melhor do Mundo" : "World's Best Player";
                appSubtitle.innerText = currentLang === 'pt'
                    ? "Qual foi a sua melhor colocação na premiação da Bola de Ouro?"
                    : "What was your best placement in the Ballon d'Or voting?";
                statusText.innerText = currentLang === 'pt' ? "Aguardando sorteio de colocação..." : "Waiting for placement draw...";
                break;
            case 4:
                appTitle.innerText = currentLang === 'pt' ? "Aposentadoria" : "Retirement";
                appSubtitle.innerText = currentLang === 'pt'
                    ? "Por qual motivo você decidiu pendurar as chuteiras e se aposentar?"
                    : "For what reason did you decide to hang up your boots and retire?";
                statusText.innerText = currentLang === 'pt' ? "Aguardando motivo da aposentadoria..." : "Waiting for retirement reason...";
                break;
        }
    }
    
    drawWheel();
}

function handleCareerSubStepResult(winner) {
    playWinSound();

    switch (currentSubStep) {
        case 0:
            if (winner.isRetirement) {
                statusText.innerText = currentLang === 'pt' ? "Você decidiu se aposentar!" : "You decided to retire!";
                queueTransition(() => {
                    transitionToStep(14); // Career statistics/retirement
                });
                break;
            }
            selectedCareerLeague = winner.name;
            statusText.innerText = `Campeonato sorteado: ${selectedCareerLeague}!`;
            queueTransition(() => { currentSubStep = 1; startCareerSubStep(); });
            break;
            
        case 1:
            selectedCareerTeam = winner;
            statusText.innerText = `Time sorteado: ${selectedCareerTeam.name}!`;
            queueTransition(() => { currentSubStep = 2; startCareerSubStep(); });
            break;
            
        case 2:
            selectedCareerYears = winner.value;
            statusText.innerText = `Tempo de contrato: ${selectedCareerYears} ${selectedCareerYears === 1 ? 'ano' : 'anos'}!`;
            queueTransition(() => { currentSubStep = 17; startCareerSubStep(); });
            break;
            
        case 17:
            selectedMarketValue = winner;
            statusText.innerText = currentLang === 'pt'
                ? `Valor de contratação: ${winner.name} (${winner.type})!`
                : `Transfer value: ${winner.name} (${winner.type})!`;
            queueTransition(() => { currentSubStep = 3; startCareerSubStep(); });
            break;
            
        case 3:
            wonLeague = winner.value;
            statusText.innerText = wonLeague ? "Você conquistou o título da liga nacional!" : "Você não foi campeão da liga.";
            if (wonLeague) {
                queueTransition(() => { currentSubStep = 4; startCareerSubStep(); });
            } else {
                leagueTitlesCount = 0;
                queueTransition(() => { currentSubStep = 5; startCareerSubStep(); });
            }
            break;
            
        case 4:
            leagueTitlesCount = winner.value;
            statusText.innerText = `Conquistou a liga nacional ${leagueTitlesCount} ${leagueTitlesCount === 1 ? 'vez' : 'vezes'}!`;
            queueTransition(() => { currentSubStep = 5; startCareerSubStep(); });
            break;
            
        case 5:
            wonCup = winner.value;
            const cupName = getDomesticCupName(selectedCareerLeague);
            statusText.innerText = wonCup ? `Você conquistou a ${cupName}!` : `Você não venceu a ${cupName}.`;
            if (wonCup) {
                queueTransition(() => { currentSubStep = 6; startCareerSubStep(); });
            } else {
                cupTitlesCount = 0;
                queueTransition(() => { currentSubStep = 7; startCareerSubStep(); });
            }
            break;
            
        case 6:
            cupTitlesCount = winner.value;
            const cupName2 = getDomesticCupName(selectedCareerLeague);
            statusText.innerText = `Conquistou a ${cupName2} ${cupTitlesCount} ${cupTitlesCount === 1 ? 'vez' : 'vezes'}!`;
            queueTransition(() => { currentSubStep = 7; startCareerSubStep(); });
            break;
            
        case 7:
            wonContinental = winner.value;
            statusText.innerText = wonContinental ? "Você conquistou um título internacional!" : "Não conquistou título internacional.";
            if (wonContinental) {
                queueTransition(() => { currentSubStep = 12; startCareerSubStep(); });
            } else {
                continentalTitlesCount = 0;
                selectedContinentalTournament = null;
                queueTransition(() => { currentSubStep = 9; startCareerSubStep(); });
            }
            break;
            
        case 12:
            selectedContinentalTournament = winner;
            statusText.innerText = `Título internacional conquistado: ${selectedContinentalTournament.name}!`;
            queueTransition(() => { currentSubStep = 8; startCareerSubStep(); });
            break;
            
        case 8:
            continentalTitlesCount = winner.value;
            const tourneyNameDecided = selectedContinentalTournament ? selectedContinentalTournament.name : "Torneio Continental";
            statusText.innerText = `Ergueu a taça da ${tourneyNameDecided} ${continentalTitlesCount} ${continentalTitlesCount === 1 ? 'vez' : 'vezes'}!`;
            
            // Determine if it is top-tier (primeira tabela)
            const topTierTournaments = [
                "UEFA Champions League", 
                "Copa Libertadores", 
                "Concacaf Champions Cup", 
                "AFC Champions League", 
                "CAF Champions League",
                "OFC Champions League"
            ];
            const isTopTier = selectedContinentalTournament && topTierTournaments.includes(selectedContinentalTournament.name);
            
            if (!isTopTier) {
                wonIntercontinental = false;
                intercontinentalTitlesCount = 0;
                wonWorldClubCup = false;
                worldClubCupTitlesCount = 0;
                queueTransition(() => { currentSubStep = 9; startCareerSubStep(); });
            } else {
                intercontinentalEligorsCount = continentalTitlesCount;
                intercontinentalEligibleCount = continentalTitlesCount;
                
                const winningYears = getContinentalWinningYears(currentCalendarYear, selectedCareerYears, continentalTitlesCount);
                winningYears.forEach(y => {
                    if (!globalTopTierWinningYears.includes(y)) {
                        globalTopTierWinningYears.push(y);
                    }
                });
                
                const contractYears = [];
                for (let i = 0; i < selectedCareerYears; i++) {
                    contractYears.push(currentCalendarYear + i);
                }
                
                const cwcYearsInContract = contractYears.filter(y => (y - 2025) % 4 === 0);
                
                let eligibleCWCs = 0;
                cwcYearsInContract.forEach(m => {
                    const hasQualified = globalTopTierWinningYears.some(w => w <= m && w >= m - 3);
                    if (hasQualified) {
                        eligibleCWCs++;
                    }
                });
                
                cwcEligibleCount = eligibleCWCs;
                
                queueTransition(() => { currentSubStep = 13; startCareerSubStep(); });
            }
            break;
            
        case 13:
            wonIntercontinental = winner.value;
            statusText.innerText = wonIntercontinental ? "Você conquistou a Copa Intercontinental!" : "Não conquistou a Copa Intercontinental.";
            if (wonIntercontinental) {
                queueTransition(() => { currentSubStep = 14; startCareerSubStep(); });
            } else {
                intercontinentalTitlesCount = 0;
                if (cwcEligibleCount > 0) {
                    queueTransition(() => { currentSubStep = 15; startCareerSubStep(); });
                } else {
                    wonWorldClubCup = false;
                    worldClubCupTitlesCount = 0;
                    queueTransition(() => { currentSubStep = 9; startCareerSubStep(); });
                }
            }
            break;
            
        case 14:
            intercontinentalTitlesCount = winner.value;
            statusText.innerText = `Campeão da Copa Intercontinental ${intercontinentalTitlesCount} ${intercontinentalTitlesCount === 1 ? 'vez' : 'vezes'}!`;
            if (cwcEligibleCount > 0) {
                queueTransition(() => { currentSubStep = 15; startCareerSubStep(); });
            } else {
                wonWorldClubCup = false;
                worldClubCupTitlesCount = 0;
                queueTransition(() => { currentSubStep = 9; startCareerSubStep(); });
            }
            break;

        case 15:
            const wonCwc = winner.win;
            if (wonCwc) {
                wonWorldClubCup = true;
                statusText.innerText = "GLÓRIA MUNDIAL! Campeão do Mundial de Clubes da FIFA! 🏆";
                if (cwcEligibleCount > 1) {
                    queueTransition(() => { currentSubStep = 16; startCareerSubStep(); });
                } else {
                    worldClubCupTitlesCount = 1;
                    queueTransition(() => { currentSubStep = 9; startCareerSubStep(); });
                }
            } else {
                wonWorldClubCup = false;
                worldClubCupTitlesCount = 0;
                if (winner.value === "vice") {
                    statusText.innerText = "Ficou no quase! Vice-campeão do Mundial de Clubes da FIFA! 🥈";
                } else {
                    statusText.innerText = `Campanha no Mundial de Clubes: ${winner.name.replace(" ❌", "")}`;
                }
                queueTransition(() => { currentSubStep = 9; startCareerSubStep(); });
            }
            break;
            
        case 16:
            worldClubCupTitlesCount = winner.value;
            statusText.innerText = `Campeão do Mundial de Clubes da FIFA ${worldClubCupTitlesCount} ${worldClubCupTitlesCount === 1 ? 'vez' : 'vezes'}!`;
            queueTransition(() => { currentSubStep = 9; startCareerSubStep(); });
            break;
            
        case 9:
            improvedAttributes = winner.value; // "gain", "none", or "decline"
            
            if (improvedAttributes === "gain") {
                statusText.innerText = currentLang === 'pt' ? "Melhorou atributos! Seus treinos renderam evolução!" : "Improved attributes! Your training paid off!";
                queueTransition(() => { currentSubStep = 10; startCareerSubStep(); });
            } else if (improvedAttributes === "decline") {
                statusText.innerText = currentLang === 'pt' ? "A idade pesa! Você perdeu atributos nesta temporada!" : "Age catches up! You lost attributes this season!";
                queueTransition(() => { currentSubStep = 22; startCareerSubStep(); });
            } else {
                statusText.innerText = currentLang === 'pt' ? "Não teve melhora nos atributos nesta temporada." : "No attribute improvement this season.";
                numImprovedAttributes = 0;
                remainingAttributeImprovements = 0;
                queueTransition(() => { currentSubStep = 18; startCareerSubStep(); });
            }
            break;
            
        case 22:
            numDeclinedAttributes = winner.value;
            remainingAttributeDeclines = numDeclinedAttributes;
            statusText.innerText = currentLang === 'pt' ? `Você regredirá em ${numDeclinedAttributes} ${numDeclinedAttributes === 1 ? 'atributo' : 'atributos'}!` : `You will lose ${numDeclinedAttributes} ${numDeclinedAttributes === 1 ? 'attribute' : 'attributes'}!`;
            queueTransition(() => { currentSubStep = 23; startCareerSubStep(); });
            break;
            
        case 23:
            const downgradeMsg = downgradePlayerAttribute(winner.key);
            remainingAttributeDeclines--;
            statusText.innerText = currentLang === 'pt' ? `Declínio: ${downgradeMsg}! Nível caiu!` : `Decline: ${downgradeMsg}! Level fell!`;
            
            if (remainingAttributeDeclines > 0) {
                queueTransition(() => { startCareerSubStep(); });
            } else {
                queueTransition(() => { currentSubStep = 18; startCareerSubStep(); });
            }
            break;
            
        case 10:
            numImprovedAttributes = winner.value;
            remainingAttributeImprovements = numImprovedAttributes;
            statusText.innerText = `Você evoluirá em ${numImprovedAttributes} ${numImprovedAttributes === 1 ? 'atributo' : 'atributos'}!`;
            queueTransition(() => { currentSubStep = 11; startCareerSubStep(); });
            break;
            
        case 11:
            if (isAttributeAtMax(winner.key)) {
                if (areAllAttributesAtMax()) {
                    statusText.innerText = `Todos os atributos já estão no máximo!`;
                    remainingAttributeImprovements = 0;
                    queueTransition(() => { currentSubStep = 18; startCareerSubStep(); });
                } else {
                    statusText.innerText = `${winner.name} já está no nível máximo! Sorteando outro atributo...`;
                    setTimeout(() => { spinWheel(); }, 2000);
                }
            } else {
                const upgradeMsg = upgradePlayerAttribute(winner.key);
                remainingAttributeImprovements--;
                statusText.innerText = `Evolução: ${upgradeMsg}! Nível subiu!`;
                
                if (remainingAttributeImprovements > 0) {
                    queueTransition(() => { startCareerSubStep(); });
                } else {
                    queueTransition(() => { currentSubStep = 18; startCareerSubStep(); });
                }
            }
            break;

        case 18:
            selectedClubGoals = winner.value;
            statusText.innerText = `Você marcou ${selectedClubGoals} ${selectedClubGoals === 1 ? 'gol' : 'gols'}!`;
            if (selectedPosition && selectedPosition.name === "Goleiro") {
                queueTransition(() => { currentSubStep = 20; startCareerSubStep(); });
            } else {
                queueTransition(() => { currentSubStep = 19; startCareerSubStep(); });
            }
            break;
            
        case 19:
            selectedClubAssists = winner.value;
            statusText.innerText = `Você distribuiu ${selectedClubAssists} ${selectedClubAssists === 1 ? 'assistência' : 'assistências'}!`;
            queueTransition(() => { finishCurrentClubDraft(); });
            break;
            
        case 20:
            selectedClubCleanSheets = winner.value;
            statusText.innerText = `Você obteve ${selectedClubCleanSheets} ${selectedClubCleanSheets === 1 ? 'clean sheet' : 'clean sheets'}!`;
            queueTransition(() => { finishCurrentClubDraft(); });
            break;
    }
    updateGameHUD();
}

function getNationalTeamStrength(countryName) {
    const elite = ["Brasil", "Argentina", "França", "Alemanha", "Espanha", "Itália", "Reino Unido"];
    const competitive = ["Nigéria", "Egito", "México", "Estados Unidos", "Colômbia", "Uruguai", "Croácia", "Portugal", "Holanda", "Bélgica", "Japão", "Ucrânia"];
    if (elite.includes(countryName)) return 5;
    if (competitive.includes(countryName)) return 3;
    return 1;
}

function getContinentalSelectionTournamentName() {
    const continent = selectedContinent;
    switch (continent) {
        case "América do Sul": return "Copa América";
        case "Europa": return "Eurocopa";
        case "América do Norte": return "Copa Ouro";
        case "África": return "Copa das Nações Africanas";
        case "Ásia": return "Copa da Ásia";
        case "Oceania": return "Copa das Nações da OFC";
        default: return "Copa Glacial das Estações";
    }
}

function getProSeasonsOptions() {
    const debutAge = (selectedAge && selectedAge.name) ? (parseInt(selectedAge.name) || 18) : 18;
    
    return proSeasons.map(opt => {
        const numSeasons = parseInt(opt.name) || 15;
        let multiplier = 1.0;
        
        if (debutAge === 16) {
            if (numSeasons >= 18) multiplier = 3.0;
            else if (numSeasons >= 15) multiplier = 1.5;
            else multiplier = 0.3;
        } else if (debutAge === 17) {
            if (numSeasons >= 17) multiplier = 2.2;
            else if (numSeasons >= 15) multiplier = 1.3;
            else multiplier = 0.5;
        } else if (debutAge === 18) {
            if (numSeasons >= 15 && numSeasons <= 18) multiplier = 1.2;
        } else if (debutAge === 19) {
            multiplier = 1.0;
        } else if (debutAge === 20) {
            if (numSeasons >= 18) multiplier = 0.4;
            else if (numSeasons >= 14) multiplier = 0.8;
            else multiplier = 1.8;
        } else if (debutAge === 21) {
            if (numSeasons >= 17) multiplier = 0.2;
            else if (numSeasons >= 14) multiplier = 0.6;
            else multiplier = 2.5;
        }
        
        return {
            ...opt,
            weight: Math.max(1, Math.round(opt.weight * multiplier))
        };
    });
}

function getNationalTeamCallUpChance() {
    const avgAttr = getPlayerAverageAttribute();
    // Base chance from attributes: 10% to 64%
    let chance = 10 + (avgAttr - 1) * 6;
    
    // Add cumulative bonuses from career history achievements
    let bonus = 0;
    careerHistory.forEach(record => {
        // --- 1. Domestic Leagues ---
        if (record.wonLeague && record.leagueTitles > 0) {
            let leagueWeight = 2; // Default Tier 4
            const leagueName = record.league || "";
            if (leagueName.includes("ING") || leagueName.includes("ESP")) {
                leagueWeight = 5; // Tier 1
            } else if (leagueName.includes("ITA") || leagueName.includes("ALE") || leagueName.includes("FRA") || leagueName.includes("BRA") || leagueName.includes("POR")) {
                leagueWeight = 4; // Tier 2 (including Portugal)
            } else if (leagueName.includes("ARG") || leagueName.includes("SAU") || leagueName.includes("RUS")) {
                leagueWeight = 3; // Tier 3
            }
            bonus += record.leagueTitles * leagueWeight;
        }

        // --- 2. Domestic Cups ---
        if (record.wonCup && record.cupTitles > 0) {
            let cupWeight = 0.5; // Default Tier 4
            const leagueName = record.league || "";
            if (leagueName.includes("ING") || leagueName.includes("ESP")) {
                cupWeight = 2.0; // Tier 1
            } else if (leagueName.includes("ITA") || leagueName.includes("ALE") || leagueName.includes("FRA") || leagueName.includes("BRA") || leagueName.includes("POR")) {
                cupWeight = 1.5; // Tier 2 (including Portugal)
            } else if (leagueName.includes("ARG") || leagueName.includes("SAU") || leagueName.includes("RUS")) {
                cupWeight = 1.0; // Tier 3
            }
            bonus += record.cupTitles * cupWeight;
        }

        // --- 3. Continental Tournaments ---
        if (record.wonContinental && record.continentalTitles > 0) {
            const tournament = record.continentalTournament || "";
            let contWeight = 4; // Default secondary
            
            if (tournament === "UEFA Champions League") {
                contWeight = 15;
            } else if (tournament === "Copa Libertadores") {
                contWeight = 12;
            } else if (["Concacaf Champions Cup", "CAF Champions League", "AFC Champions League"].includes(tournament)) {
                contWeight = 8;
            } else if (tournament === "UEFA Europa League") {
                contWeight = 7;
            } else if (["OFC Champions League", "Copa Sul-Americana"].includes(tournament)) {
                contWeight = 5;
            } else if (tournament === "UEFA Conference League") {
                contWeight = 4;
            } else if (["Leagues Cup", "AFC Cup", "CAF Confederations Cup", "OFC Presidents Cup"].includes(tournament)) {
                contWeight = 3;
            } else if (tournament.includes("Champions") || tournament.includes("Libertadores")) {
                contWeight = 8; // Generic main continental fallback
            }
            bonus += record.continentalTitles * contWeight;
        }

        // --- 4. Intercontinental & World Club Cup ---
        if (record.wonIntercontinental && record.intercontinentalTitles > 0) {
            bonus += record.intercontinentalTitles * 3;
        }
        if (record.wonWorldClubCup && record.worldClubCupTitles > 0) {
            bonus += record.worldClubCupTitles * 5;
        }
    });

    chance += bonus;
    
    // Age penalty for players 35+ (unless position OVR is very high, e.g. >= 88)
    const currentAge = currentPlayerAge;
    if (currentAge >= 35) {
        const ovr = getPlayerOVR();
        if (ovr < 88) {
            const ageDiff = currentAge - 35;
            const agePenalties = [15, 25, 40, 60, 80];
            const penalty = agePenalties[Math.min(ageDiff, agePenalties.length - 1)];
            chance -= penalty;
        }
    }
    
    // Penalty if you haven't won any club titles (for good national teams, strength >= 4)
    const countryName = (selectedCountry && selectedCountry.name) ? selectedCountry.name : "";
    const strength = getNationalTeamStrength(countryName);
    if (strength >= 4) {
        let clubTitlesCount = 0;
        careerHistory.forEach(rec => {
            if (rec.wonLeague) clubTitlesCount += rec.leagueTitles || 0;
            if (rec.wonCup) clubTitlesCount += rec.cupTitles || 0;
            if (rec.wonContinental) clubTitlesCount += rec.continentalTitles || 0;
            if (rec.wonIntercontinental) clubTitlesCount += rec.intercontinentalTitles || 0;
            if (rec.wonWorldClubCup) clubTitlesCount += rec.worldClubCupTitles || 0;
        });
        if (clubTitlesCount === 0) {
            const ovr = getPlayerOVR();
            if (ovr < 84) {
                chance *= 0.25; // 75% reduction
            }
        }
    }
    
    // Cap between 5% and 98%
    return Math.max(5, Math.min(98, Math.round(chance)));
}

function calculateBaseMarketValue(ovr) {
    if (ovr <= 45) {
        return 50000 + (ovr - 35) * 10000;
    }
    if (ovr <= 60) {
        return 150000 + (ovr - 45) * 56666;
    }
    if (ovr <= 75) {
        return 1000000 + (ovr - 60) * 933333;
    }
    if (ovr <= 85) {
        return 15000000 + (ovr - 75) * 6500000;
    }
    if (ovr <= 95) {
        return 80000000 + (ovr - 85) * 27000000;
    }
    return 350000000 + (ovr - 95) * 162500000;
}

function formatMarketValue(val) {
    if (val >= 1000000000) {
        if (currentLang === "pt") return "€1BI";
        if (currentLang === "ja") return "€10億";
        if (currentLang === "zh") return "€10亿";
        return "€1B";
    }
    if (val >= 1000000) {
        const millions = val / 1000000;
        const formattedNum = millions >= 10 ? Math.round(millions) : millions.toFixed(1).replace(".0", "");
        return `€${formattedNum}M`;
    } else {
        const thousands = val / 1000;
        return `€${Math.round(thousands)}K`;
    }
}

function getMarketValueOptions() {
    const ovr = getPlayerOVR();
    const baseValue = calculateBaseMarketValue(ovr);
    
    // Calculate current age
    const startAge = (selectedAge && selectedAge.name) ? (parseInt(selectedAge.name) || 18) : 18;
    const yearsPlayed = careerHistory.reduce((sum, r) => sum + r.years, 0);
    const currentAge = startAge + yearsPlayed;
    
    // 1. Age Multiplier (value decreases as age gets advanced)
    let ageMultiplier = 1.0;
    if (currentAge <= 20) ageMultiplier = 1.30;
    else if (currentAge <= 23) ageMultiplier = 1.20;
    else if (currentAge <= 28) ageMultiplier = 1.00;
    else if (currentAge <= 31) ageMultiplier = 0.80;
    else if (currentAge <= 34) ageMultiplier = 0.50;
    else if (currentAge <= 37) ageMultiplier = 0.20;
    else ageMultiplier = 0.05;
    
    // 2. Achievements Multiplier (count previous club achievements and international national team trophies)
    let achievementMultiplier = 1.0;
    if (careerHistory.length > 0) {
        const prevRecord = careerHistory[careerHistory.length - 1];
        if (prevRecord.wonLeague && prevRecord.leagueTitles > 0) {
            achievementMultiplier += prevRecord.leagueTitles * 0.20;
        }
        if (prevRecord.wonCup && prevRecord.cupTitles > 0) {
            achievementMultiplier += prevRecord.cupTitles * 0.10;
        }
        if (prevRecord.wonContinental && prevRecord.continentalTitles > 0) {
            const tournament = prevRecord.continentalTournament || "";
            const isTop = ["UEFA Champions League", "Copa Libertadores"].includes(tournament);
            achievementMultiplier += prevRecord.continentalTitles * (isTop ? 0.50 : 0.25);
        }
        if (prevRecord.wonWorldClubCup && prevRecord.worldClubCupTitles > 0) {
            achievementMultiplier += prevRecord.worldClubCupTitles * 0.25;
        }
        if (prevRecord.wonIntercontinental && prevRecord.intercontinentalTitles > 0) {
            achievementMultiplier += prevRecord.intercontinentalTitles * 0.20;
        }
    }
    
    // Add international national team trophies
    if (typeof ganhouCopaMundo !== 'undefined' && ganhouCopaMundo) {
        achievementMultiplier += (typeof titulosCopaMundoCount !== 'undefined' ? titulosCopaMundoCount : 0) * 0.60;
    }
    if (typeof ganhouContinentalSelecoes !== 'undefined' && ganhouContinentalSelecoes) {
        achievementMultiplier += (typeof titulosContinentalSelecoesCount !== 'undefined' ? titulosContinentalSelecoesCount : 0) * 0.40;
    }
    
    // 3. New League Exposure Multiplier
    let leagueMultiplier = 1.0;
    const leagueName = selectedCareerLeague || "";
    if (leagueName.includes("ING") || leagueName.includes("ESP")) {
        leagueMultiplier = 1.20;
    } else if (leagueName.includes("ITA") || leagueName.includes("ALE") || leagueName.includes("FRA") || leagueName.includes("BRA") || leagueName.includes("POR")) {
        leagueMultiplier = 1.08;
    }
    
    // Calculate fair market value
    let fairValue = baseValue * ageMultiplier * achievementMultiplier * leagueMultiplier;
    
    // First club debutant discount based on player overall rating (status)
    if (careerHistory.length === 0) {
        const currentOVR = getPlayerOVR();
        let debutBase = 20000;
        if (currentOVR > 35) {
            debutBase += (currentOVR - 35) * 8000; // e.g. OVR 60 maps to 20,000 + 25 * 8,000 = €220,000
        }
        fairValue = debutBase * ageMultiplier * leagueMultiplier;
    }
    
    // Generate the 5 options
    const factors = [
        { name: currentLang === 'pt' ? "Pechincha" : currentLang === 'en' ? "Bargain" : currentLang === 'es' ? "Ganga" : currentLang === 'ja' ? "バーゲン" : "廉价", mult: 0.70, weight: 15 },
        { name: currentLang === 'pt' ? "Desconto" : currentLang === 'en' ? "Discount" : currentLang === 'es' ? "Descuento" : currentLang === 'ja' ? "割引" : "打折", mult: 0.88, weight: 30 },
        { name: currentLang === 'pt' ? "Valor de Mercado" : currentLang === 'en' ? "Fair Value" : currentLang === 'es' ? "Valor de Mercado" : currentLang === 'ja' ? "市場価値" : "市场价值", mult: 1.00, weight: 45 },
        { name: currentLang === 'pt' ? "Valorizado" : currentLang === 'en' ? "Highly Valued" : currentLang === 'es' ? "Valorado" : currentLang === 'ja' ? "高評価" : "溢价", mult: 1.15, weight: 25 },
        { name: currentLang === 'pt' ? "Super Inflacionado" : currentLang === 'en' ? "Overpriced" : currentLang === 'es' ? "Super Inflado" : currentLang === 'ja' ? "高騰" : "超级通胀", mult: 1.35, weight: 10 }
    ];
    
    return factors.map(f => {
        let rawVal = fairValue * f.mult;
        if (careerHistory.length === 0) {
            // First club cap ranges from €30k to €700k depending on OVR
            const currentOVR = getPlayerOVR();
            const maxCap = Math.max(80000, Math.min(700000, 80000 + (currentOVR - 35) * 12000));
            rawVal = Math.max(20000, Math.min(maxCap, rawVal));
        } else {
            rawVal = Math.max(50000, Math.min(1000000000, rawVal));
        }
        return {
            name: formatMarketValue(rawVal),
            rawValue: rawVal,
            weight: f.weight,
            type: f.name // Localized type name
        };
    });
}

function updateAgeDisplay() {
    const ageBox = document.getElementById("box-current-age");
    if (ageBox) {
        const valueEl = ageBox.querySelector(".box-value");
        if (valueEl) {
            valueEl.innerText = getTranslatedAgeValue(`${currentPlayerAge} anos`);
        }
    }
    const mAgeBox = document.getElementById("m-box-current-age");
    if (mAgeBox) {
        mAgeBox.classList.add("completed");
        const mVal = mAgeBox.querySelector(".m-stat-val");
        if (mVal) {
            mVal.innerText = getTranslatedAgeValue(`${currentPlayerAge} anos`);
        }
    }
}

function getCareerHeader(baseTitle) {
    const yearsText = currentLang === 'pt' ? 'anos' : currentLang === 'en' ? 'years old' : currentLang === 'es' ? 'años' : currentLang === 'ja' ? '歳' : '岁';
    return `${baseTitle} (${currentPlayerAge} ${yearsText})`;
}

function getWorldCupParticipationChance() {
    const countryName = selectedCountry.name;
    const strength = getNationalTeamStrength(countryName);
    let baseChance = 15;
    if (strength === 5) baseChance = 85;
    else if (strength === 3) baseChance = 50;
    
    const avgAttr = getPlayerAverageAttribute();
    const ovrBonus = (avgAttr - 1) * 3; // Up to +27%
    
    // Relevant titles bonus
    let titleBonus = 0;
    careerHistory.forEach(record => {
        if (record.wonLeague && record.leagueTitles > 0) titleBonus += record.leagueTitles * 1.5;
        if (record.wonContinental && record.continentalTitles > 0) {
            const tournament = record.continentalTournament || "";
            if (tournament === "UEFA Champions League" || tournament === "Copa Libertadores") {
                titleBonus += record.continentalTitles * 4;
            } else {
                titleBonus += record.continentalTitles * 1.5;
            }
        }
        if (record.wonWorldClubCup && record.worldClubCupTitles > 0) titleBonus += record.worldClubCupTitles * 2;
    });
    titleBonus = Math.min(20, titleBonus); // Cap title bonus at +20%
    
    let chance = baseChance + ovrBonus + titleBonus;
    
    // Age penalty for players 35+ (unless position OVR is very high, e.g. >= 88)
    const currentAge = currentPlayerAge;
    if (currentAge >= 35) {
        const ovr = getPlayerOVR();
        if (ovr < 88) {
            const ageDiff = currentAge - 35;
            const agePenalties = [15, 25, 40, 60, 80];
            const penalty = agePenalties[Math.min(ageDiff, agePenalties.length - 1)];
            chance -= penalty;
        }
    }
    
    // Penalty if you haven't won any club titles (for good national teams, strength >= 4)
    if (strength >= 4) {
        let clubTitlesCount = 0;
        careerHistory.forEach(rec => {
            if (rec.wonLeague) clubTitlesCount += rec.leagueTitles || 0;
            if (rec.wonCup) clubTitlesCount += rec.cupTitles || 0;
            if (rec.wonContinental) clubTitlesCount += rec.continentalTitles || 0;
            if (rec.wonIntercontinental) clubTitlesCount += rec.intercontinentalTitles || 0;
            if (rec.wonWorldClubCup) clubTitlesCount += rec.worldClubCupTitles || 0;
        });
        if (clubTitlesCount === 0) {
            const ovr = getPlayerOVR();
            if (ovr < 84) {
                chance *= 0.25; // 75% reduction
            }
        }
    }
    
    return Math.max(5, Math.min(98, Math.round(chance)));
}

function getContinentalSelectionChance() {
    const countryName = selectedCountry.name;
    const strength = getNationalTeamStrength(countryName);
    let baseChance = 5; // Default/Weak
    if (strength === 5) baseChance = 45; // Strong country
    else if (strength === 3) baseChance = 20; // Medium country
    
    const avgAttr = getPlayerWeightedAttributeScore();
    const bonus = (avgAttr - 1) * 3; // Up to +27%
    
    let chance = baseChance + bonus;
    
    // Add cumulative bonuses from career history achievements
    let titleBonus = 0;
    careerHistory.forEach(record => {
        if (record.wonLeague && record.leagueTitles > 0) titleBonus += record.leagueTitles * 1.5;
        if (record.wonContinental && record.continentalTitles > 0) {
            const tournament = record.continentalTournament || "";
            if (tournament === "UEFA Champions League" || tournament === "Copa Libertadores") {
                titleBonus += record.continentalTitles * 4;
            } else {
                titleBonus += record.continentalTitles * 1.5;
            }
        }
        if (record.wonWorldClubCup && record.worldClubCupTitles > 0) titleBonus += record.worldClubCupTitles * 2;
    });
    titleBonus = Math.min(20, titleBonus); // Cap title bonus at +20%
    chance += titleBonus;
    
    // Age penalty for players 35+ (unless position OVR is very high, e.g. >= 88)
    const currentAge = currentPlayerAge;
    if (currentAge >= 35) {
        const ovr = getPlayerOVR();
        if (ovr < 88) {
            const ageDiff = currentAge - 35;
            const agePenalties = [15, 25, 40, 60, 80];
            const penalty = agePenalties[Math.min(ageDiff, agePenalties.length - 1)];
            chance -= penalty;
        }
    }
    
    // Penalty if you haven't won any club titles (for good national teams, strength >= 4)
    if (strength >= 4) {
        let clubTitlesCount = 0;
        careerHistory.forEach(rec => {
            if (rec.wonLeague) clubTitlesCount += rec.leagueTitles || 0;
            if (rec.wonCup) clubTitlesCount += rec.cupTitles || 0;
            if (rec.wonContinental) clubTitlesCount += rec.continentalTitles || 0;
            if (rec.wonIntercontinental) clubTitlesCount += rec.intercontinentalTitles || 0;
            if (rec.wonWorldClubCup) clubTitlesCount += rec.worldClubCupTitles || 0;
        });
        if (clubTitlesCount === 0) {
            const ovr = getPlayerOVR();
            if (ovr < 84) {
                chance *= 0.25; // 75% reduction
            }
        }
    }
    
    // If the country is weak (strength === 1), cap the winning chance at 12%
    if (strength === 1) {
        chance = Math.min(12, chance);
    }
    
    return Math.max(2, Math.min(95, Math.round(chance)));
}

function getSelectionContinentalOptions() {
    const ovr = getPlayerOVR();
    const countryName = (selectedCountry && selectedCountry.name) ? selectedCountry.name : "Brasil";
    const strength = getNationalTeamStrength(countryName);
    
    // Calculate performance score (0 to 100)
    const ovrScore = Math.max(0, Math.min(50, (ovr - 40) * 0.9));
    const strengthScore = (strength === 5) ? 50 : (strength === 3) ? 30 : 10;
    const totalScore = ovrScore + strengthScore;
    
    let wGroups = 40;
    let wOitavas = 25;
    let wQuartas = 18;
    let wSemifinal = 10;
    let wVice = 5;
    let wCampeao = 2;
    
    if (totalScore >= 90) {
        wGroups = 5;
        wOitavas = 12;
        wQuartas = 23;
        wSemifinal = 25;
        wVice = 18;
        wCampeao = 17;
    } else if (totalScore >= 75) {
        wGroups = 10;
        wOitavas = 18;
        wQuartas = 25;
        wSemifinal = 22;
        wVice = 14;
        wCampeao = 11;
    } else if (totalScore >= 60) {
        wGroups = 20;
        wOitavas = 22;
        wQuartas = 25;
        wSemifinal = 18;
        wVice = 10;
        wCampeao = 5;
    } else if (totalScore >= 45) {
        wGroups = 30;
        wOitavas = 25;
        wQuartas = 22;
        wSemifinal = 13;
        wVice = 7;
        wCampeao = 3;
    }
    
    return [
        { name: "Eliminado na Fase de Grupos ❌", value: "grupos", win: false, color: "#991b1b", weight: Math.max(1, Math.round(wGroups)) },
        { name: "Eliminado nas Oitavas de Final ❌", value: "oitavas", win: false, color: "#c2410c", weight: Math.max(1, Math.round(wOitavas)) },
        { name: "Eliminado nas Quartas de Final ❌", value: "quartas", win: false, color: "#ca8a04", weight: Math.max(1, Math.round(wQuartas)) },
        { name: "Eliminado na Semifinal ❌", value: "semifinal", win: false, color: "#16a34a", weight: Math.max(1, Math.round(wSemifinal)) },
        { name: "Vice-Campeão 🥈", value: "vice", win: false, color: "#2563eb", weight: Math.max(1, Math.round(wVice)) },
        { name: "Campeão 🏆", value: "campeao", win: true, color: "#d97706", weight: Math.max(0.5, wCampeao) }
    ];
}

function getClubWorldCupOptions() {
    const ovr = getPlayerOVR();
    let teamBonus = 0;
    if (selectedCareerLeague && ["Premier League", "La Liga", "Serie A", "Bundesliga"].includes(selectedCareerLeague)) {
        teamBonus = 35;
    } else if (selectedCareerLeague === "Brasileirão") {
        teamBonus = 15;
    }
    
    const score = Math.max(0, Math.min(100, (ovr - 45) * 0.9 + teamBonus));
    
    let wGroups = 45;
    let wQuartas = 30;
    let wSemifinal = 17;
    let wVice = 6;
    let wCampeao = 2;
    
    if (score >= 80) {
        wGroups = 5;
        wQuartas = 10;
        wSemifinal = 20;
        wVice = 35;
        wCampeao = 30;
    } else if (score >= 60) {
        wGroups = 12;
        wQuartas = 18;
        wSemifinal = 30;
        wVice = 25;
        wCampeao = 15;
    } else if (score >= 40) {
        wGroups = 25;
        wQuartas = 25;
        wSemifinal = 25;
        wVice = 15;
        wCampeao = 10;
    }
    
    return [
        { name: "Eliminado na Fase de Grupos ❌", value: "grupos", win: false, color: "#991b1b", weight: Math.max(1, Math.round(wGroups)) },
        { name: "Eliminado nas Quartas de Final ❌", value: "quartas", win: false, color: "#ca8a04", weight: Math.max(1, Math.round(wQuartas)) },
        { name: "Eliminado na Semifinal ❌", value: "semifinal", win: false, color: "#16a34a", weight: Math.max(1, Math.round(wSemifinal)) },
        { name: "Vice-Campeão 🥈", value: "vice", win: false, color: "#2563eb", weight: Math.max(1, Math.round(wVice)) },
        { name: "Campeão 🏆", value: "campeao", win: true, color: "#d97706", weight: Math.max(0.5, wCampeao) }
    ];
}

function getWorldCupOptions() {
    const ovr = getPlayerOVR();
    const countryName = (selectedCountry && selectedCountry.name) ? selectedCountry.name : "Brasil";
    const strength = getNationalTeamStrength(countryName);
    
    const ovrScore = Math.max(0, Math.min(50, (ovr - 40) * 0.9));
    const strengthScore = (strength === 5) ? 50 : (strength === 3) ? 25 : 5;
    const totalScore = ovrScore + strengthScore;
    
    let wGroups = 50;
    let wOitavas = 30;
    let wQuartas = 14;
    let wSemifinal = 5;
    let wVice = 1;
    let wCampeao = 0.5;
    
    if (totalScore >= 90) {
        wGroups = 10;
        wOitavas = 20;
        wQuartas = 30;
        wSemifinal = 20;
        wVice = 10;
        wCampeao = 10;
    } else if (totalScore >= 75) {
        wGroups = 15;
        wOitavas = 25;
        wQuartas = 30;
        wSemifinal = 18;
        wVice = 8;
        wCampeao = 4;
    } else if (totalScore >= 60) {
        wGroups = 25;
        wOitavas = 30;
        wQuartas = 25;
        wSemifinal = 14;
        wVice = 4;
        wCampeao = 2;
    } else if (totalScore >= 45) {
        wGroups = 35;
        wOitavas = 30;
        wQuartas = 20;
        wSemifinal = 11;
        wVice = 3;
        wCampeao = 1;
    } else if (totalScore >= 30) {
        wGroups = 50;
        wOitavas = 28;
        wQuartas = 15;
        wSemifinal = 5;
        wVice = 1.5;
        wCampeao = 0.5;
    }
    
    if (quantidadeCopasDisputadas > 1) {
        wCampeao += (quantidadeCopasDisputadas - 1) * 1.5;
    }
    
    return [
        { name: "Eliminado na Fase de Grupos ❌", value: "grupos", win: false, color: "#991b1b", weight: Math.max(1, Math.round(wGroups)) },
        { name: "Eliminado nas Oitavas de Final ❌", value: "oitavas", win: false, color: "#c2410c", weight: Math.max(1, Math.round(wOitavas)) },
        { name: "Eliminado nas Quartas de Final ❌", value: "quartas", win: false, color: "#ca8a04", weight: Math.max(1, Math.round(wQuartas)) },
        { name: "Eliminado na Semifinal ❌", value: "semifinal", win: false, color: "#16a34a", weight: Math.max(1, Math.round(wSemifinal)) },
        { name: "Vice-Campeão 🥈", value: "vice", win: false, color: "#2563eb", weight: Math.max(1, Math.round(wVice)) },
        { name: "Campeão 🏆", value: "campeao", win: true, color: "#d97706", weight: Math.max(0.5, wCampeao) }
    ];
}

function getWorldCupWinChance() {
    const countryName = selectedCountry.name;
    const strength = getNationalTeamStrength(countryName);
    let baseChance = 1;
    if (strength === 5) baseChance = 12;
    else if (strength === 3) baseChance = 5;
    
    const avgAttr = getPlayerWeightedAttributeScore();
    const bonus = (avgAttr - 1) * 1.2; // Máximo +10.8%
    
    let chance = baseChance + bonus;
    
    // Aumentar chance ligeiramente com múltiplas participações (+2% por aparição extra)
    if (quantidadeCopasDisputadas > 1) {
        chance += (quantidadeCopasDisputadas - 1) * 2;
    }
    
    // Diminuir drasticamente se não for uma seleção tradicional sul-americana ou europeia
    const strongEuroSouthAm = [
        "Brasil", "Argentina", "França", "Alemanha", "Espanha", "Itália", "Reino Unido", 
        "Colômbia", "Uruguai", "Croácia", "Portugal", "Holanda", "Bélgica", "Ucrânia"
    ];
    
    if (!strongEuroSouthAm.includes(countryName)) {
        const cap = quantidadeCopasDisputadas > 1 ? 2 : 1;
        chance = Math.min(cap, chance * 0.05);
    }
    
    return Math.max(1, Math.min(70, Math.round(chance)));
}

function getBallonDorChance() {
    const avgAttr = getPlayerWeightedAttributeScore();
    let baseChance = 1;
    if (avgAttr >= 9.0) baseChance = 75;
    else if (avgAttr >= 7.0) baseChance = 40;
    else if (avgAttr >= 5.0) baseChance = 15;
    
    // Count important/relevant titles
    let importantTitles = 0;
    careerHistory.forEach(r => {
        if (r.wonLeague && r.leagueTitles > 0) importantTitles += r.leagueTitles;
        if (r.wonContinental && r.continentalTitles > 0) importantTitles += r.continentalTitles;
        if (r.wonWorldClubCup && r.worldClubCupTitles > 0) importantTitles += r.worldClubCupTitles;
        if (r.wonIntercontinental && r.intercontinentalTitles > 0) importantTitles += r.intercontinentalTitles;
    });
    if (ganhouCopaMundo && titulosCopaMundoCount > 0) {
        importantTitles += titulosCopaMundoCount * 2; // World Cup counts double
    }
    
    // Apply penalty if very few important titles are won (highly realistic)
    let titleMultiplier = 1.0;
    if (importantTitles === 0) titleMultiplier = 0.12;
    else if (importantTitles === 1) titleMultiplier = 0.35;
    else if (importantTitles === 2) titleMultiplier = 0.60;
    else if (importantTitles === 3) titleMultiplier = 0.80;
    else if (importantTitles === 4) titleMultiplier = 0.92;
    
    let chance = baseChance * titleMultiplier;
    
    // World Cup specific bonuses (participation + win)
    if (jogouCopaMundo) {
        // Participation bonus: +3% per World Cup played, capped at +10%
        const participationBonus = Math.min(10, (quantidadeCopasDisputadas || 1) * 3);
        chance += participationBonus;
        
        // World Cup Title bonus: +15% for the first title, +10% for subsequent titles, capped at +25%
        if (ganhouCopaMundo && titulosCopaMundoCount > 0) {
            const winBonus = 15 + Math.max(0, (titulosCopaMundoCount - 1) * 10);
            chance += Math.min(25, winBonus);
        }
    }
    
    // Capped between 1% and 95% to maintain excitement
    return Math.max(1, Math.min(95, Math.round(chance)));
}

function formatOrdinal(n) {
    const s = ["th", "st", "nd", "rd"];
    const v = n % 100;
    return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

function getBallonDorPlacementOptions() {
    const bChance = getBallonDorChance();
    const target = Math.max(2, Math.min(30, Math.round(30 - ((bChance - 30) / 65) * 28)));
    
    const options = [];
    for (let k = 2; k <= 30; k++) {
        const distance = Math.abs(k - target);
        const weight = Math.max(1, Math.round(100 * Math.pow(0.82, distance)));
        options.push({
            name: `${k}º ${currentLang === 'pt' ? 'lugar' : 'place'}`,
            value: k,
            weight: weight
        });
    }
    return options;
}

function getClubGoalsOptions() {
    const position = (selectedPosition && selectedPosition.name) ? selectedPosition.name : "Meio-Campo";
    let baseGoalsPerYear = 1.2;
    
    if (position === "Centroavante") baseGoalsPerYear = 28;
    else if (position === "Ponta Esquerda" || position === "Ponta Direita" || position === "Ponta Direito") baseGoalsPerYear = 18;
    else if (position === "Meia-Armador") baseGoalsPerYear = 10;
    else if (position === "Meio-Campo") baseGoalsPerYear = 7;
    else if (position === "Lateral Esquerdo" || position === "Lateral Direito") baseGoalsPerYear = 3;
    else if (position === "Volante") baseGoalsPerYear = 2.5;
    else if (position === "Zagueiro") baseGoalsPerYear = 1.2;
    else if (position === "Goleiro") baseGoalsPerYear = 0.05;
    
    const getStatVal = (statObj) => (statObj && statObj.name) ? (parseInt(statObj.name.split("/")[0]) || 5) : 5;
    const finishing = getStatVal(selectedFinishing);
    const speed = getStatVal(selectedSpeed);
    const dribbling = getStatVal(selectedDribbling);
    const strength = getStatVal(selectedStrength);
    
    const attrMultiplier = 0.45 + 
        (finishing / 10) * 0.5 + 
        (speed / 10) * 0.2 + 
        (dribbling / 10) * 0.2 + 
        (strength / 10) * 0.15;
        
    const expectedGoals = baseGoalsPerYear * attrMultiplier * selectedCareerYears;
    
    const b1 = Math.max(0, Math.round(expectedGoals * 0.5));
    const b2 = Math.round(expectedGoals * 0.8);
    const b3 = Math.round(expectedGoals * 1.1);
    const b4 = Math.round(expectedGoals * 1.45);
    
    return [
        { name: `${b1} gols`, value: b1, weight: 15 },
        { name: `${b1}-${b2} gols`, value: Math.round((b1+b2)/2), weight: 35 },
        { name: `${b2}-${b3} gols`, value: Math.round((b2+b3)/2), weight: 30 },
        { name: `${b3}-${b4} gols`, value: Math.round((b3+b4)/2), weight: 15 },
        { name: `${b4}+ gols`, value: Math.round(b4 * 1.15), weight: 5 }
    ];
}

function getClubAssistsOptions() {
    const position = (selectedPosition && selectedPosition.name) ? selectedPosition.name : "Meio-Campo";
    let baseAssistsPerYear = 0.8;
    
    if (position === "Meia-Armador") baseAssistsPerYear = 20;
    else if (position === "Meio-Campo") baseAssistsPerYear = 12;
    else if (position === "Ponta Esquerda" || position === "Ponta Direita" || position === "Ponta Direito") baseAssistsPerYear = 14;
    else if (position === "Lateral Esquerdo" || position === "Lateral Direito") baseAssistsPerYear = 8;
    else if (position === "Volante") baseAssistsPerYear = 4;
    else if (position === "Centroavante") baseAssistsPerYear = 5;
    else if (position === "Zagueiro") baseAssistsPerYear = 1.5;
    else if (position === "Goleiro") baseAssistsPerYear = 0.1;
    
    const getStatVal = (statObj) => (statObj && statObj.name) ? (parseInt(statObj.name.split("/")[0]) || 5) : 5;
    const passing = getStatVal(selectedPassing);
    const speed = getStatVal(selectedSpeed);
    const dribbling = getStatVal(selectedDribbling);
    
    const attrMultiplier = 0.45 + 
        (passing / 10) * 0.5 + 
        (speed / 10) * 0.25 + 
        (dribbling / 10) * 0.3;
        
    const expectedAssists = baseAssistsPerYear * attrMultiplier * selectedCareerYears;
    
    const b1 = Math.max(0, Math.round(expectedAssists * 0.5));
    const b2 = Math.round(expectedAssists * 0.8);
    const b3 = Math.round(expectedAssists * 1.1);
    const b4 = Math.round(expectedAssists * 1.45);
    
    return [
        { name: `${b1} assistências`, value: b1, weight: 15 },
        { name: `${b1}-${b2} assistências`, value: Math.round((b1+b2)/2), weight: 35 },
        { name: `${b2}-${b3} assistências`, value: Math.round((b2+b3)/2), weight: 30 },
        { name: `${b3}-${b4} assistências`, value: Math.round((b3+b4)/2), weight: 15 },
        { name: `${b4}+ assistências`, value: Math.round(b4 * 1.15), weight: 5 }
    ];
}

function getClubCleanSheetsOptions() {
    let baseCSPerYear = 1.5;
    const position = (selectedPosition && selectedPosition.name) ? selectedPosition.name : "Meio-Campo";
    
    if (position === "Goleiro") baseCSPerYear = 14;
    else if (position === "Zagueiro") baseCSPerYear = 12;
    else if (position === "Volante") baseCSPerYear = 10;
    else if (position === "Lateral Esquerdo" || position === "Lateral Direito") baseCSPerYear = 9;
    else if (position === "Meio-Campo") baseCSPerYear = 5;
    else if (position === "Meia-Armador") baseCSPerYear = 3;
    else { baseCSPerYear = 1.5; }
    
    const getStatVal = (statObj) => (statObj && statObj.name) ? (parseInt(statObj.name.split("/")[0]) || 5) : 5;
    const defending = getStatVal(selectedDefending);
    const strength = getStatVal(selectedStrength);
    
    const attrMultiplier = 0.5 + 
        (defending / 10) * 0.6 + 
        (strength / 10) * 0.4;
        
    const expectedCS = baseCSPerYear * attrMultiplier * selectedCareerYears;
    
    const b1 = Math.max(0, Math.round(expectedCS * 0.5));
    const b2 = Math.round(expectedCS * 0.8);
    const b3 = Math.round(expectedCS * 1.1);
    const b4 = Math.round(expectedCS * 1.45);
    
    return [
        { name: `${b1} clean sheets`, value: b1, weight: 15 },
        { name: `${b1}-${b2} clean sheets`, value: Math.round((b1+b2)/2), weight: 35 },
        { name: `${b2}-${b3} clean sheets`, value: Math.round((b2+b3)/2), weight: 30 },
        { name: `${b3}-${b4} clean sheets`, value: Math.round((b3+b4)/2), weight: 15 },
        { name: `${b4}+ clean sheets`, value: Math.round(b4 * 1.15), weight: 5 }
    ];
}

function getGoalsOptions() {
    const position = (selectedPosition && selectedPosition.name) ? selectedPosition.name : "Meio-Campo";
    let baseGoalsPerYear = 1.2;
    
    if (position === "Centroavante") baseGoalsPerYear = 28;
    else if (position === "Ponta Esquerda" || position === "Ponta Direita" || position === "Ponta Direito") baseGoalsPerYear = 18;
    else if (position === "Meia-Armador") baseGoalsPerYear = 10;
    else if (position === "Meio-Campo") baseGoalsPerYear = 7;
    else if (position === "Lateral Esquerdo" || position === "Lateral Direito") baseGoalsPerYear = 3;
    else if (position === "Volante") baseGoalsPerYear = 2.5;
    else if (position === "Zagueiro") baseGoalsPerYear = 1.2;
    else if (position === "Goleiro") baseGoalsPerYear = 0.05;
    
    const getStatVal = (statObj) => (statObj && statObj.name) ? (parseInt(statObj.name.split("/")[0]) || 5) : 5;
    const finishing = getStatVal(selectedFinishing);
    const speed = getStatVal(selectedSpeed);
    const dribbling = getStatVal(selectedDribbling);
    const strength = getStatVal(selectedStrength);
    
    const attrMultiplier = 0.45 + 
        (finishing / 10) * 0.5 + 
        (speed / 10) * 0.2 + 
        (dribbling / 10) * 0.2 + 
        (strength / 10) * 0.15;
    
    const seasonsName = (selectedSeasons && selectedSeasons.name) ? selectedSeasons.name : "15 Temporadas";
    const seasons = parseInt(seasonsName.split(" ")[0]) || 15;
    const expectedGoals = baseGoalsPerYear * attrMultiplier * seasons;
    
    const b1 = Math.max(0, Math.round(expectedGoals * 0.5));
    const b2 = Math.round(expectedGoals * 0.8);
    const b3 = Math.round(expectedGoals * 1.1);
    const b4 = Math.round(expectedGoals * 1.45);
    
    return [
        { name: `${b1} ${currentLang === 'pt' ? 'gols' : 'goals'}`, min: b1, max: b1, weight: 15 },
        { name: `${b1}-${b2} ${currentLang === 'pt' ? 'gols' : 'goals'}`, min: b1, max: b2, weight: 35 },
        { name: `${b2}-${b3} ${currentLang === 'pt' ? 'gols' : 'goals'}`, min: b2, max: b3, weight: 30 },
        { name: `${b3}-${b4} ${currentLang === 'pt' ? 'gols' : 'goals'}`, min: b3, max: b4, weight: 15 },
        { name: `${b4}+ ${currentLang === 'pt' ? 'gols' : 'goals'}`, min: b4, max: Math.round(b4 * 1.3), weight: 5 }
    ];
}

function getAssistsOptions() {
    const position = (selectedPosition && selectedPosition.name) ? selectedPosition.name : "Meio-Campo";
    let baseAssistsPerYear = 0.8;
    
    if (position === "Meia-Armador") baseAssistsPerYear = 20;
    else if (position === "Meio-Campo") baseAssistsPerYear = 12;
    else if (position === "Ponta Esquerda" || position === "Ponta Direita" || position === "Ponta Direito") baseAssistsPerYear = 14;
    else if (position === "Lateral Esquerdo" || position === "Lateral Direito") baseAssistsPerYear = 8;
    else if (position === "Volante") baseAssistsPerYear = 4;
    else if (position === "Centroavante") baseAssistsPerYear = 5;
    else if (position === "Zagueiro") baseAssistsPerYear = 1.5;
    else if (position === "Goleiro") baseAssistsPerYear = 0.1;
    
    const getStatVal = (statObj) => (statObj && statObj.name) ? (parseInt(statObj.name.split("/")[0]) || 5) : 5;
    const passing = getStatVal(selectedPassing);
    const dribbling = getStatVal(selectedDribbling);
    const speed = getStatVal(selectedSpeed);
    
    const attrMultiplier = 0.5 + 
        (passing / 10) * 0.5 + 
        (dribbling / 10) * 0.25 + 
        (speed / 10) * 0.25;
    
    const seasonsName = (selectedSeasons && selectedSeasons.name) ? selectedSeasons.name : "15 Temporadas";
    const seasons = parseInt(seasonsName.split(" ")[0]) || 15;
    const expectedAssists = baseAssistsPerYear * attrMultiplier * seasons;
    
    const b1 = Math.max(0, Math.round(expectedAssists * 0.55));
    const b2 = Math.round(expectedAssists * 0.85);
    const b3 = Math.round(expectedAssists * 1.15);
    const b4 = Math.round(expectedAssists * 1.5);
    
    return [
        { name: `${b1} ${currentLang === 'pt' ? 'assistências' : 'assists'}`, min: b1, max: b1, weight: 15 },
        { name: `${b1}-${b2} ${currentLang === 'pt' ? 'assistências' : 'assists'}`, min: b1, max: b2, weight: 35 },
        { name: `${b2}-${b3} ${currentLang === 'pt' ? 'assistências' : 'assists'}`, min: b2, max: b3, weight: 30 },
        { name: `${b3}-${b4} ${currentLang === 'pt' ? 'assistências' : 'assists'}`, min: b3, max: b4, weight: 15 },
        { name: `${b4}+ ${currentLang === 'pt' ? 'assistências' : 'assists'}`, min: b4, max: Math.round(b4 * 1.3), weight: 5 }
    ];
}

function getCleanSheetsOptions() {
    const getStatVal = (statObj) => (statObj && statObj.name) ? (parseInt(statObj.name.split("/")[0]) || 5) : 5;
    const defendingLevel = getStatVal(selectedDefending);
    const defendingMultiplier = 0.4 + (defendingLevel / 10) * 1.6;
    const seasonsName = (selectedSeasons && selectedSeasons.name) ? selectedSeasons.name : "15 Temporadas";
    const seasons = parseInt(seasonsName.split(" ")[0]) || 15;
    const expectedCleanSheets = 9.5 * defendingMultiplier * seasons;
    
    const b1 = Math.max(0, Math.round(expectedCleanSheets * 0.45));
    const b2 = Math.round(expectedCleanSheets * 0.75);
    const b3 = Math.round(expectedCleanSheets * 0.95);
    const b4 = Math.round(expectedCleanSheets * 1.25);
    
    return [
        { name: `${b1} ${currentLang === 'pt' ? 'jogos sem sofrer gols' : 'clean sheets'}`, min: b1, max: b1, weight: 15 },
        { name: `${b1}-${b2} ${currentLang === 'pt' ? 'jogos sem sofrer gols' : 'clean sheets'}`, min: b1, max: b2, weight: 35 },
        { name: `${b2}-${b3} ${currentLang === 'pt' ? 'jogos sem sofrer gols' : 'clean sheets'}`, min: b2, max: b3, weight: 30 },
        { name: `${b3}-${b4} ${currentLang === 'pt' ? 'jogos sem sofrer gols' : 'clean sheets'}`, min: b3, max: b4, weight: 15 },
        { name: `${b4}+ ${currentLang === 'pt' ? 'jogos sem sofrer gols' : 'clean sheets'}`, min: b4, max: Math.round(b4 * 1.3), weight: 5 }
    ];
}

function getBallonDorCountOptions() {
    let importantTitlesCount = 0;
    
    // 1. World Cup titles
    if (typeof titulosCopaMundoCount !== 'undefined') {
        importantTitlesCount += titulosCopaMundoCount;
    }
    
    // 2. Champions League / Copa Libertadores titles
    careerHistory.forEach(record => {
        if (record.wonContinental && record.continentalTitles > 0) {
            const tournament = record.continentalTournament || "";
            if (tournament === "UEFA Champions League" || tournament === "Copa Libertadores") {
                importantTitlesCount += record.continentalTitles;
            }
        }
    });
    
    const maxBallonDors = Math.max(1, importantTitlesCount);
    const avgAttr = getPlayerAverageAttribute();
    const target = Math.max(1, Math.min(maxBallonDors, Math.round((avgAttr / 10) * maxBallonDors)));
    
    const options = [];
    for (let k = 1; k <= maxBallonDors; k++) {
        const distance = Math.abs(k - target);
        const weight = Math.max(1, Math.round(100 * Math.pow(0.5, distance)));
        options.push({
            name: `${k} ${k === 1 ? 'Bola de Ouro' : 'Bolas de Ouro'}`,
            value: k,
            weight: weight
        });
    }
    return options;
}

function finishStep14() {
    statusText.innerText = "História internacional finalizada! Gerando biografia final...";
    transitionToStep(15);
    showFinalJourney();
}

function isAttributeAtMax(attributeKey) {
    let currentAttrObj = null;
    switch (attributeKey) {
        case "speed": currentAttrObj = selectedSpeed; break;
        case "finishing": currentAttrObj = selectedFinishing; break;
        case "dribbling": currentAttrObj = selectedDribbling; break;
        case "passing": currentAttrObj = selectedPassing; break;
        case "strength": currentAttrObj = selectedStrength; break;
        case "defending": currentAttrObj = selectedDefending; break;
    }
    if (!currentAttrObj) return false;
    const index = attributeTiers.findIndex(t => t.name === currentAttrObj.name);
    return index >= attributeTiers.length - 1;
}

function areAllAttributesAtMax() {
    return isAttributeAtMax("speed") &&
           isAttributeAtMax("finishing") &&
           isAttributeAtMax("dribbling") &&
           isAttributeAtMax("passing") &&
           isAttributeAtMax("strength") &&
           isAttributeAtMax("defending");
}

function upgradePlayerAttribute(attributeKey) {
    let currentAttrObj = null;
    let boxId = "";
    
    switch (attributeKey) {
        case "speed":
            currentAttrObj = selectedSpeed;
            boxId = "box-speed";
            break;
        case "finishing":
            currentAttrObj = selectedFinishing;
            boxId = "box-finishing";
            break;
        case "dribbling":
            currentAttrObj = selectedDribbling;
            boxId = "box-dribbling";
            break;
        case "passing":
            currentAttrObj = selectedPassing;
            boxId = "box-passing";
            break;
        case "strength":
            currentAttrObj = selectedStrength;
            boxId = "box-strength";
            break;
        case "defending":
            currentAttrObj = selectedDefending;
            boxId = "box-defending";
            break;
    }
    
    if (currentAttrObj) {
        const currentIndex = attributeTiers.findIndex(t => t.name === currentAttrObj.name);
        const nextIndex = Math.min(attributeTiers.length - 1, currentIndex + 1);
        const nextAttrObj = attributeTiers[nextIndex];
        
        switch (attributeKey) {
            case "speed": selectedSpeed = nextAttrObj; break;
            case "finishing": selectedFinishing = nextAttrObj; break;
            case "dribbling": selectedDribbling = nextAttrObj; break;
            case "passing": selectedPassing = nextAttrObj; break;
            case "strength": selectedStrength = nextAttrObj; break;
            case "defending": selectedDefending = nextAttrObj; break;
        }
        
        // Atualiza a caixa de atributos na tela
        updateResultBox(boxId, `${nextAttrObj.name} (${nextAttrObj.rarity})`, [nextAttrObj.color, "#090618"]);
        triggerUpgradePulse(boxId);
        
        // Extrai apenas os números dos níveis (ex: "5/10 - Bom" vira "5")
        const currentLevel = currentAttrObj.name.split("/")[0];
        const nextLevel = nextAttrObj.name.split("/")[0];
        
        const attrNamesPt = {
            speed: "Velocidade",
            finishing: "Finalização",
            dribbling: "Drible",
            passing: "Passe",
            strength: "Força",
            defending: "Defesa"
        };
        const attrName = attrNamesPt[attributeKey] || attributeKey;
        const upgradeMsg = `${attrName} ${currentLevel} ➔ ${nextLevel}`;
        
        // Dispara o Toast de evolução premium na tela com a cor de raridade correspondente
        showUpgradeToast(upgradeMsg, nextAttrObj.color);
        
        return upgradeMsg;
    }
    return "";
}

function downgradePlayerAttribute(attributeKey) {
    let currentAttrObj = null;
    let boxId = "";
    
    switch (attributeKey) {
        case "speed":
            currentAttrObj = selectedSpeed;
            boxId = "box-speed";
            break;
        case "finishing":
            currentAttrObj = selectedFinishing;
            boxId = "box-finishing";
            break;
        case "dribbling":
            currentAttrObj = selectedDribbling;
            boxId = "box-dribbling";
            break;
        case "passing":
            currentAttrObj = selectedPassing;
            boxId = "box-passing";
            break;
        case "strength":
            currentAttrObj = selectedStrength;
            boxId = "box-strength";
            break;
        case "defending":
            currentAttrObj = selectedDefending;
            boxId = "box-defending";
            break;
    }
    
    if (currentAttrObj) {
        const currentIndex = attributeTiers.findIndex(t => t.name === currentAttrObj.name);
        const prevIndex = Math.max(0, currentIndex - 1);
        const prevAttrObj = attributeTiers[prevIndex];
        
        switch (attributeKey) {
            case "speed": selectedSpeed = prevAttrObj; break;
            case "finishing": selectedFinishing = prevAttrObj; break;
            case "dribbling": selectedDribbling = prevAttrObj; break;
            case "passing": selectedPassing = prevAttrObj; break;
            case "strength": selectedStrength = prevAttrObj; break;
            case "defending": selectedDefending = prevAttrObj; break;
        }
        
        // Atualiza a caixa de atributos na tela
        updateResultBox(boxId, `${prevAttrObj.name} (${prevAttrObj.rarity})`, [prevAttrObj.color, "#090618"]);
        triggerUpgradePulse(boxId);
        
        const currentLevel = currentAttrObj.name.split("/")[0];
        const prevLevel = prevAttrObj.name.split("/")[0];
        
        const attrNamesPt = {
            speed: "Velocidade",
            finishing: "Finalização",
            dribbling: "Drible",
            passing: "Passe",
            strength: "Força",
            defending: "Defesa"
        };
        const attrName = attrNamesPt[attributeKey] || attributeKey;
        const downgradeMsg = `${attrName} ${currentLevel} ➔ ${prevLevel}`;
        
        // Dispara o Toast de regressão premium na tela em vermelho
        showUpgradeToast(downgradeMsg, "#ef4444");
        
        return downgradeMsg;
    }
    return "";
}

function getAttributeChangeOptions() {
    const baseImprove = getAttributeImprovementChance();
    const age = currentPlayerAge;
    
    if (age < 27) {
        return [
            { name: currentLang === 'pt' ? "Melhorou atributos 📈" : "Improved attributes 📈", value: "gain", weight: baseImprove, color: "#10b981" },
            { name: currentLang === 'pt' ? "Não teve melhora 🤝" : "No improvement 🤝", value: "none", weight: 100 - baseImprove, color: "#475569" }
        ];
    } else {
        let declineWeight = 0;
        if (age >= 37) declineWeight = 90;
        else if (age >= 30) declineWeight = 20 + (age - 30) * 10;
        else declineWeight = 5 + (age - 27) * 5;
        
        const improvedWeight = Math.max(5, baseImprove - declineWeight / 2);
        const noChangeWeight = Math.max(5, 100 - improvedWeight - declineWeight);
        
        return [
            { name: currentLang === 'pt' ? "Melhorou atributos 📈" : "Improved attributes 📈", value: "gain", weight: improvedWeight, color: "#10b981" },
            { name: currentLang === 'pt' ? "Não teve melhora 🤝" : "No improvement 🤝", value: "none", weight: noChangeWeight, color: "#475569" },
            { name: currentLang === 'pt' ? "Perdeu atributos 📉" : "Lost attributes 📉", value: "decline", weight: declineWeight, color: "#ef4444" }
        ];
    }
}

function getAttributeDeclineCountOptions() {
    const age = currentPlayerAge;
    
    let w1 = 70.0;
    let w2 = 25.0;
    let w3 = 5.0;
    
    if (age >= 35) {
        w1 = 30.0;
        w2 = 50.0;
        w3 = 20.0;
    } else if (age >= 30) {
        w1 = 50.0;
        w2 = 40.0;
        w3 = 10.0;
    } else if (age >= 27) {
        w1 = 85.0;
        w2 = 12.0;
        w3 = 3.0;
    }
    
    return [
        { name: "1", value: 1, weight: w1, color: "#ef4444" },
        { name: "2", value: 2, weight: w2, color: "#f87171" },
        { name: "3", value: 3, weight: w3, color: "#fca5a5" }
    ];
}

function showUpgradeToast(message, color) {
    const existingToast = document.querySelector(".evolution-toast");
    if (existingToast) {
        existingToast.remove();
    }
    
    const toast = document.createElement("div");
    toast.className = "evolution-toast";
    toast.innerHTML = `
        <div class="toast-icon">⚡</div>
        <div class="toast-content">
            <div class="toast-title">Atributo Melhorou</div>
            <div class="toast-message">${message}</div>
        </div>
    `;
    
    // Aplica a cor de raridade dinamicamente na borda e no brilho (glow) do toast
    toast.style.borderColor = color;
    toast.style.boxShadow = `0 20px 50px rgba(0, 0, 0, 0.85), 0 0 25px ${color}50`;
    
    document.body.appendChild(toast);
    
    // Inicia a saída suave do toast após 3 segundos
    setTimeout(() => {
        toast.classList.add("toast-fade-out");
        setTimeout(() => {
            toast.remove();
        }, 400);
    }, 3000);
}

function triggerUpgradePulse(boxId) {
    const box = document.getElementById(boxId);
    if (box) {
        box.classList.remove("pulse-highlight");
        void box.offsetWidth; // Force reflow to restart animation
        box.classList.add("pulse-highlight");
    }
}

function finishCurrentClubDraft() {
    const record = {
        league: selectedCareerLeague,
        team: selectedCareerTeam,
        years: selectedCareerYears,
        wonLeague: wonLeague,
        leagueTitles: wonLeague ? leagueTitlesCount : 0,
        wonCup: wonCup,
        cupTitles: wonCup ? cupTitlesCount : 0,
        wonContinental: wonContinental,
        continentalTitles: wonContinental ? continentalTitlesCount : 0,
        continentalTournament: wonContinental && selectedContinentalTournament ? selectedContinentalTournament.name : null,
        wonIntercontinental: wonIntercontinental,
        intercontinentalTitles: wonIntercontinental ? intercontinentalTitlesCount : 0,
        wonWorldClubCup: wonWorldClubCup,
        worldClubCupTitles: wonWorldClubCup ? worldClubCupTitlesCount : 0,
        improvedAttributes: improvedAttributes,
        numImproved: improvedAttributes ? numImprovedAttributes : 0,
        marketValue: selectedMarketValue,
        goals: selectedClubGoals,
        assists: selectedClubAssists,
        cleanSheets: selectedClubCleanSheets,
        startAge: currentPlayerAge,
        endAge: currentPlayerAge + selectedCareerYears,
        startYear: currentCalendarYear,
        endYear: currentCalendarYear + selectedCareerYears,
        attributes: {
            speed: selectedSpeed ? { ...selectedSpeed } : null,
            finishing: selectedFinishing ? { ...selectedFinishing } : null,
            dribbling: selectedDribbling ? { ...selectedDribbling } : null,
            passing: selectedPassing ? { ...selectedPassing } : null,
            strength: selectedStrength ? { ...selectedStrength } : null,
            defending: selectedDefending ? { ...selectedDefending } : null
        },
        ovr: getPlayerOVR()
    };
    
    careerHistory.push(record);
    appendTimelineCard(record, currentClubIndex);
    
    // Find selection tournaments that occurred in the contract years BEFORE advancing
    const occurred = [];
    for (let i = 0; i < selectedCareerYears; i++) {
        const y = currentCalendarYear + i;
        if ((y - 2026) % 4 === 0) {
            occurred.push({ type: "WorldCup", year: y });
        }
        if ((y - 2028) % 4 === 0) {
            occurred.push({ type: "Continental", year: y });
        }
    }
    
    currentCalendarYear += selectedCareerYears; // Avança o ano civil da carreira!
    currentPlayerAge += selectedCareerYears; // Avança a idade do jogador!
    currentClubIndex++;
    
    if (occurred.length > 0) {
        pendingSelectionTournaments = occurred;
        inSelectionTransition = true;
        currentSelectionTournamentIndex = 0;
        currentSelectionSubStep = convocandoSelecao ? 1 : 0;
        
        statusText.innerText = currentLang === 'pt' ? "Preparando convocações internacionais da seleção..." : "Preparing national team call-ups...";
        queueTransition(() => {
            startSelectionTransitionSubStep();
        });
    } else {
        selectedCareerLeague = null;
        selectedCareerTeam = null;
        selectedCareerYears = 0;
        selectedClubGoals = 0;
        selectedClubAssists = 0;
        selectedClubCleanSheets = 0;
        wonLeague = false;
        leagueTitlesCount = 0;
        wonCup = false;
        cupTitlesCount = 0;
        wonContinental = false;
        continentalTitlesCount = 0;
        selectedContinentalTournament = null;
        wonIntercontinental = false;
        intercontinentalTitlesCount = 0;
        wonWorldClubCup = false;
        worldClubCupTitlesCount = 0;
        improvedAttributes = false;
        numImprovedAttributes = 0;
        intercontinentalEligibleCount = 0;
        cwcEligibleCount = 0;
        selectedMarketValue = null;
        
        currentSubStep = 0;
        queueTransition(() => {
            currentStep = 13;
            startCareerSubStep();
        });
    }
}

function appendTimelineCard(record, index) {
    const timelineContainer = document.getElementById("timelineContainer");
    if (!timelineContainer) return;
    
    // Remove placeholder card
    if (index === 0) {
        timelineContainer.innerHTML = "";
    }
    
    const card = document.createElement("div");
    card.className = "timeline-card";
    
    const activeLeagueName = (record && record.league) ? record.league : "";
    const activeLeagueObj = leagues.find(l => l.name === activeLeagueName) || leagues[1];
    card.style.borderColor = activeLeagueObj.color;
    
    const cupName = getDomesticCupName(activeLeagueName);
    const contName = (record && record.continentalTournament) ? record.continentalTournament : getContinentalTournamentName(activeLeagueName);
    
    // Localized terms for achievements
    const tLeague = currentLang === 'pt' ? 'Liga' : currentLang === 'en' ? 'League' : currentLang === 'es' ? 'Liga' : currentLang === 'ja' ? 'リーグ' : '联赛';
    const tInter = currentLang === 'pt' ? 'Intercontinental' : currentLang === 'en' ? 'Intercontinental' : currentLang === 'es' ? 'Intercontinental' : currentLang === 'ja' ? 'インターコンチネンタル' : '洲际杯';
    const tWorld = currentLang === 'pt' ? 'Mundial' : currentLang === 'en' ? 'World Cup' : currentLang === 'es' ? 'Mundial' : currentLang === 'ja' ? '世界一' : '世俱杯';
    const tNone = currentLang === 'pt' ? 'Nenhum título coletivo' : currentLang === 'en' ? 'No collective titles' : currentLang === 'es' ? 'Sin títulos colectivos' : currentLang === 'ja' ? '獲得タイトルなし' : '无集体荣誉';
    const tEvol = currentLang === 'pt' ? (record.numImproved === 1 ? 'evolução' : 'evoluções') : currentLang === 'en' ? (record.numImproved === 1 ? 'upgrade' : 'upgrades') : currentLang === 'es' ? (record.numImproved === 1 ? 'evolución' : 'evoluciones') : currentLang === 'ja' ? '能力向上' : '次属性提升';
    const tNoEvol = currentLang === 'pt' ? 'Sem evoluções' : currentLang === 'en' ? 'No upgrades' : currentLang === 'es' ? 'Sin evoluciones' : currentLang === 'ja' ? '能力向上なし' : '无属性提升';
    const tYear = record.years === 1 ? (currentLang === 'ja' || currentLang === 'zh' ? '年' : currentLang === 'en' ? 'year' : 'ano') : (currentLang === 'ja' || currentLang === 'zh' ? '年' : currentLang === 'en' ? 'years' : 'anos');
    
    // Translate cup name if necessary
    let translatedCupName = cupName.split(" ")[0];
    if (currentLang === "en") {
        translatedCupName = cupName.includes("Copa do") ? cupName.replace("Copa do ", "") + " Cup" : cupName.split(" ")[0];
    } else if (currentLang === "ja") {
        translatedCupName = cupName === "Copa do Brasil" ? "ブラジル杯" : "カップ戦";
    } else if (currentLang === "zh") {
        translatedCupName = cupName === "Copa do Brasil" ? "巴西杯" : "杯赛";
    }
    
    let translatedContName = translateContinentalTournamentName(contName, currentLang);
    const shortContName = translatedContName.replace("UEFA ", "").replace("Copa ", "").replace(" League", "");

    let achievements = [];
    if (record.wonLeague) achievements.push(`${record.leagueTitles}x ${tLeague}`);
    if (record.wonCup) achievements.push(`${record.cupTitles}x ${translatedCupName}`);
    if (record.wonContinental) {
        achievements.push(`${record.continentalTitles}x ${shortContName}`);
    }
    if (record.wonIntercontinental) {
        achievements.push(`${record.intercontinentalTitles}x ${tInter} 🌐`);
    }
    if (record.wonWorldClubCup) {
        achievements.push(`${record.worldClubCupTitles}x ${tWorld} 👑`);
    }
    
    const achievementText = achievements.length > 0 
        ? `🏆 ${achievements.join(", ")}` 
        : tNone;
    const achievementClass = achievements.length > 0 ? "timeline-achievement" : "timeline-achievement empty";
    
    const evolutionText = record.improvedAttributes
        ? `📈 ${record.numImproved} ${tEvol}`
        : tNoEvol;
    const evolutionClass = record.improvedAttributes ? "timeline-evolution" : "timeline-evolution empty";
    
    const transferLabel = currentLang === 'pt' ? 'Contratação' : 'Signing Value';
    const marketValueText = record.marketValue ? `💰 ${transferLabel}: ${record.marketValue.name}` : '';
    
    let timelineStatsText = "";
    if (selectedPosition && selectedPosition.name === "Goleiro") {
        timelineStatsText = `📊 Estatísticas: 🧤 ${record.cleanSheets || 0} SG ${record.goals ? ` / ⚽ ${record.goals} Gols` : ''}`;
    } else {
        timelineStatsText = `📊 Estatísticas: ⚽ ${record.goals || 0} Gols / 🪄 ${record.assists || 0} Assist.`;
    }
    
    card.innerHTML = `
        <div class="timeline-card-header">
            <span class="timeline-club-name" style="color: ${activeLeagueObj.color}">${getClubCrestEmoji(record.team.name)} ${record.team.name}</span>
            <span class="timeline-club-years">${record.years} ${tYear} (${record.startYear}-${record.endYear})</span>
        </div>
        <div class="timeline-card-body">
            <div style="font-size: 0.72rem; color: var(--color-text-secondary); margin-bottom: 2px;">${translateTerm("continents", record.league) || record.league}</div>
            ${marketValueText ? `<div style="font-size: 0.72rem; font-weight: 600; color: #4ade80; margin-bottom: 4px;">${marketValueText}</div>` : ''}
            <div style="font-size: 0.72rem; font-weight: 600; color: #f59e0b; margin-bottom: 4px;">${timelineStatsText}</div>
            <div class="${achievementClass}">${achievementText}</div>
            <div class="${evolutionClass}">${evolutionText}</div>
        </div>
    `;
    
    timelineContainer.appendChild(card);
    
    // Scroll smoothly to bottom of the active scroll container (sidebar on desktop, window on mobile)
    const sidebar = document.querySelector(".sidebar-section");
    if (sidebar && sidebar.scrollHeight > sidebar.clientHeight) {
        sidebar.scrollTo({
            top: sidebar.scrollHeight,
            behavior: 'smooth'
        });
    } else {
        window.scrollTo({
            top: document.body.scrollHeight,
            behavior: 'smooth'
        });
    }
}

function rebuildTimeline() {
    const timelineContainer = document.getElementById("timelineContainer");
    if (!timelineContainer) return;
    
    timelineContainer.innerHTML = "";
    
    if (careerHistory.length === 0) {
        timelineContainer.innerHTML = `<div class="timeline-placeholder">${translate("timelinePlaceholder")}</div>`;
        return;
    }
    
    careerHistory.forEach((record, index) => {
        appendTimelineCard(record, index);
    });
}

function resizeConfettiCanvas() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
}

function startConfetti() {
    confettiActive = true;
    confettiSpawning = true;
    resizeConfettiCanvas();
    confettiParticles = [];
    for (let i = 0; i < 140; i++) {
        confettiParticles.push(new ConfettiParticle());
    }
    animateConfetti();
    
    // Stop spawning new particles after 4 seconds to let them float down naturally
    setTimeout(() => {
        confettiSpawning = false;
    }, 4000);
}

function stopConfetti() {
    confettiActive = false;
    ctxConfetti.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
}

function animateConfetti() {
    if (!confettiActive) return;
    ctxConfetti.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    
    let activeParticles = 0;
    confettiParticles.forEach(p => {
        p.update();
        p.draw();
        if (p.y <= confettiCanvas.height) {
            activeParticles++;
        }
    });
    
    if (!confettiSpawning && activeParticles === 0) {
        confettiActive = false;
    }
    
    if (confettiActive) {
        requestAnimationFrame(animateConfetti);
    }
}

function switchTab(tabId) {
    tabBtns.forEach(b => {
        if (b.getAttribute("data-tab") === tabId) {
            b.classList.add("active");
        } else {
            b.classList.remove("active");
        }
    });
    
    tabContents.forEach(content => {
        if (content.id === tabId) {
            content.classList.remove("hidden");
        } else {
            content.classList.add("hidden");
        }
    });
}

function updateTableVisibility() {
    const speedTable = document.getElementById("speedTableSection");
    const seasonsTable = document.getElementById("seasonsTableSection");
    const placeholder = document.getElementById("no-table-placeholder");
    
    if (!placeholder) return;
    
    const speedVisible = speedTable && !speedTable.classList.contains("hidden");
    const seasonsVisible = seasonsTable && !seasonsTable.classList.contains("hidden");
    
    if (speedVisible || seasonsVisible) {
        placeholder.classList.add("hidden");
    } else {
        placeholder.classList.remove("hidden");
    }
}

function getTranslatedAttributeName(attrName, isGoleiro, lang) {
    const attrTranslations = {
        "Velocidade": { pt: "Velocidade", en: "Speed", es: "Velocidad", ja: "スピード", zh: "速度" },
        "Finalização": { pt: "Finalização", en: "Finishing", es: "Finalización", ja: "シュート精度", zh: "射门精度" },
        "Drible": { pt: "Drible", en: "Dribbling", es: "Dribble", ja: "ドリブル", zh: "盘带" },
        "Tempo de Reação": { pt: "Tempo de Reação", en: "Reaction Time", es: "Tiempo de Reacción", ja: "反応速度", zh: "反应时间" },
        "Impulsão": { pt: "Impulsão", en: "Jumping", es: "Impulso", ja: "ジャンプ力", zh: "弹跳" },
        "Elasticidade": { pt: "Elasticidade", en: "Diving", es: "Diving", ja: "ダイビング", zh: "鱼跃" }
    };
    const entry = attrTranslations[attrName];
    if (entry) {
        return entry[lang] || entry["pt"] || attrName;
    }
    return attrName;
}

function getTranslatedCountryDesc(countryName, lang) {
    if (lang === "pt") {
        const country = countryData[selectedContinent].find(c => c.name === countryName);
        return country ? country.desc : "";
    }
    // Traduções compactas de alta qualidade de descrições dos países
    const countryDescriptions = {
        "Nigéria": {
            en: "a land known for its vibrant energy, Nollywood film market, and rich culture of over 250 ethnic groups",
            es: "una tierra conocida por su energía vibrante, el mercado de Nollywood y una rica cultura de más de 250 grupos étnicos",
            ja: "活気に満ちたエネルギー、ノリウッド映画市場、そして250以上の民族グループによる豊かな文化で知られる土地",
            zh: "一个以充满活力、诺莱坞电影市场以及拥有250多个民族的丰富文化而闻名遐迩的国家"
        },
        "Etiópia": {
            en: "one of the oldest independent nations on Earth, with towering mountain landscapes and rich coffee traditions",
            es: "una de las naciones independientes más antiguas de la Tierra, con imponentes paisajes montañosos y una rica tradición cafetera",
            ja: "地球上で最も古い独立国の一つであり、そびえ立つ山の風景と豊かなコーヒーの伝統を持つ",
            zh: "地球上最古老的独立国家之一，拥有壮丽的山地景观和深厚的咖啡传统"
        },
        "Egito": {
            en: "the land of the Pharaohs, home to monumental ancient pyramids, sacred temples, and cut by the historic Nile River",
            es: "la tierra de los faraones, hogar de pirámides monumentales milenarias, templos sagrados y atravesada por el histórico río Nilo",
            ja: "ファラオの土地であり、記念碑的な古代のピラミッドや神聖な寺院があり、歴史的なナイル川が流れる",
            zh: "法老的土地，拥有宏伟的千年古金字塔、神圣的神庙，并被历史悠久的尼罗河穿过"
        },
        "R.D. Congo": {
            en: "the green heart of the continent, with the second-largest rainforest on the planet and massive wildlife diversity",
            es: "el corazón verde del continente, con la segunda selva tropical más grande del planeta y una enorme diversidad de vida silvestre",
            ja: "大陸の緑豊かな心臓部であり、地球上で2番目に大きい熱帯雨林と多様な野生生物を誇る",
            zh: "该大陆的绿色心脏，拥有地球上第二大热带雨林和极其丰富的野生动物多样性"
        },
        "África do Sul": {
            en: "the rainbow nation, home to incredible cultural diversity, surf beaches, and wildlife-rich safari reserves",
            es: "la nación del arco iris, hogar de una increíble diversidad cultural, playas de surf y reservas de safari ricas en fauna",
            ja: "レインボーネーション（虹の国）であり、信じられないほどの文化的多様性、サーフィンビーチ、野生動物のサファリ保護区がある",
            zh: "彩虹之国，拥有令人难以置信的文化多样性、冲浪海滩和野生动物丰富的野生动物保护区"
        },
        "Quênia": {
            en: "famous for safaris in the Masai Mara savanna, stunning Rift valleys, and world-dominating running athletes",
            es: "famoso por sus safaris en la sabana de Masai Mara, impresionantes valles del Rift y corredores que dominan el escenario mundial",
            ja: "マサイマラのサバンナでのサファリ、見事なリフトバレー、そして世界を席巻する陸上長距離ランナーで有名",
            zh: "以马赛马拉大草原的野生动物巡游、壮丽的裂谷以及称霸世界的长跑运动员而闻名"
        },
        "Estados Unidos": {
            en: "a globally influential power, filled with iconic metropolises, colossal national parks, and a melting pot of global cultures",
            es: "una potencia de influencia global, repleta de metrópolis icónicas, enormes parques nacionales y una mezcla de culturas de todo el mundo",
            ja: "世界的に影響力のある大国であり、象徴的な大都市、巨大な国立公園、世界中の文化が融合する地",
            zh: "一个具有全球影响力的超级大国，充满地标性的大都市、壮丽的国家公园和融合世界各地的多元文化"
        },
        "México": {
            en: "home to mysterious Mayan and Aztec ruins, sunny Caribbean beaches, and an internationally celebrated gastronomy",
            es: "hogar de misteriosas ruinas mayas y aztecas, playas caribeñas soleadas y una gastronomía celebrada internacionalmente",
            ja: "神秘的なマヤやアステカの遺跡、日当たりの良いカリブ海のビーチ、世界的に有名な美食の故郷",
            zh: "神秘的玛雅和阿兹特克遗址的所在地，拥有阳光明媚的加勒比海滩和享誉全球的国际美食"
        },
        "Canadá": {
            en: "a welcoming and peaceful nation, globally known for its snowy mountains, pine forests, and turquoise lakes",
            es: "una nación acogedora y pacífica, mundialmente conocida por sus montañas nevadas, bosques de pinos y lagos azul turquesa",
            ja: "雪山、松林、そしてターコイズブルーの湖で世界的に知られる、温かく平和な国",
            zh: "一个友好且和平的国家，因其白雪皑皑的山脉、茂密的松林和松石绿色的湖泊而闻名于世"
        },
        "Guatemala": {
            en: "the cultural epicentre of the modern Mayan world, featuring impressive active volcanoes and colorful indigenous markets",
            es: "el epicentro cultural del mundo maya moderno, caracterizado por impresionantes volcanes activos y coloridos mercados indígenas",
            ja: "現代のマヤ世界の文化の中心地であり、印象的な活火山とカラフルな先住民市場が特徴",
            zh: "现代玛雅世界的文化中心，以令人印象深刻的活火山和色彩斑斓的印第安市场为特色"
        },
        "Cuba": {
            en: "a captivating and historic Caribbean island, famous for its preserved classic cars, pulsing salsa music, and tropical beaches",
            es: "una isla caribeña cautivadora e histórica, famosa por sus autos clásicos preservados, música salsa vibrante y playas tropicales",
            ja: "クラシックカー、活気あるサルサ音楽、熱帯ビーチで有名な、魅惑的で歴史的なカリブ海の島",
            zh: "一座迷人且富有历史底蕴的加勒比海岛，以其保存完好的老爷车、动感的萨尔萨音乐和热带沙滩而闻名"
        },
        "Brasil": {
            en: "the largest and most joyful South American nation, globally famous for its exuberant carnival, Amazon Rainforest, and gorgeous beaches",
            es: "la nación sudamericana más grande y alegre, famosa mundialmente por su carnaval exuberante, la Selva Amazónica y playas hermosas",
            ja: "南米最大かつ最も陽気な国であり、華やかなカーニバル、アマゾンの熱帯雨林、美しいビーチで世界的に有名",
            zh: "南美洲最大、最热情的国家，因其狂野欢快的狂欢节、亚马逊雨林和令人惊叹的海岸风光而闻名全球"
        },
        "Colômbia": {
            en: "famous for producing the world's best mild coffee, rich Andean biodiversity, and modern cities adorned with art",
            es: "famosa por producir el mejor café suave del mundo, una rica biodiversidad andina y ciudades modernas adornadas con arte",
            ja: "世界最高の美味しいコーヒーの生産、豊かなアンデスの生物多様性、そして芸術で飾られた近代的な都市で有名",
            zh: "以生产世界上最好的温和咖啡、丰富的安第斯生物多样性以及充满艺术气息的现代城市而闻名"
        },
        "Argentina": {
            en: "the land of passionate tango, spectacular barbecues, the vast icy Patagonia, and a fervent passion for football",
            es: "la tierra del tango apasionado, los asados espectaculares, la inmensa Patagonia helada y una ferviente pasión por el fútbol",
            ja: "情熱的なタンゴ、見事なバーベキュー、広大なパタゴニアの氷河、そしてサッカーへの熱狂的な情熱の土地",
            zh: "充满激情的探戈之乡，拥有令人垂涎的烤肉、广袤冰封的巴塔哥尼亚以及对足球的狂热激情"
        },
        "Peru": {
            en: "cradle of the Inca Empire and the mysterious sacred city of Machu Picchu in the Andes heights, besides acclaimed cuisine",
            es: "cuna del Imperio Inca y la misteriosa ciudad sagrada de Machu Picchu en las alturas de los Andes, además de una aclamada gastronomía",
            ja: "インカ帝国の発祥地であり、アンデス山脈の高地にある神秘的な聖なる都市マチュピチュがあり、世界的に評価の高い美食を誇る",
            zh: "印加帝国的摇篮，拥有安第斯山脉高处神秘的圣城马丘比丘，以及享誉世界的当地美食"
        },
        "Venezuela": {
            en: "home to incredible untouched natural beauties, including Angel Falls, the highest waterfall in the world in the rainforest",
            es: "hogar de increíbles bellezas naturales vírgenes, incluido el Salto Ángel, la cascada más alta del mundo en la selva tropical",
            ja: "熱帯雨林の中にある世界で最も高い滝であるエンジェルフォールを含む、信じられないほどの未開の自然美がある地",
            zh: "拥有令人难以置信的原始自然风光，包括位于热带雨林中世界上最高的瀑布——安赫尔瀑布"
        },
        "Chile": {
            en: "a narrow and fascinating country, stretching from the arid sands of the Atacama Desert to the southern glaciers of Patagonia",
            es: "un país estrecho y fascinante, que se extiende desde las arenas áridas del desierto de Atacama hasta los glaciares del sur de la Patagonia",
            ja: "アタカマ砂漠の乾燥した砂からパタゴニアの南部の氷河まで広がる、細長く魅力的な国",
            zh: "一个狭长而迷人的国家，从阿塔卡马沙漠的荒凉沙滩一直延伸到巴塔哥尼亚的南部冰川"
        },
        "Índia": {
            en: "an unforgettable explosion of colors, deep spirituality, traditionalist festivals, aromatic spices, and the iconic Taj Mahal",
            es: "una explosión inolvidable de colores, espiritualidad profunda, festivales tradicionales, especias aromáticas y el icónico Taj Mahal",
            ja: "色、深い精神性、伝統的な祭り、芳香豊かなスパイス、そして象徴的なタージマハルの忘れられない融合",
            zh: "令人难忘的色彩风暴、深邃的精神信仰、传统节日、芳香的香料以及标志性的泰姬陵"
        },
        "China": {
            en: "one of the oldest continuous civilizations in the world, uniting the historic Great Wall with futuristic skyscrapers",
            es: "una de las civilizaciones continuas más antiguas del mundo, que une la histórica Gran Muralla con rascacielos futuristas",
            ja: "世界で最も古い連続した文明の一つであり、歴史的な万里の長城と近未来的な超高層ビルが融合する国",
            zh: "世界上最古老的连续文明之一，将历史悠久的万里长城与科幻未来的摩天大楼完美融合"
        },
        "Indonésia": {
            en: "a vast archipelago formed by more than 17,000 volcanic islands, dense rainforests, and exotic beaches of Bali",
            es: "un vasto archipiélago formado por más de 17,000 islas volcánicas, densas selvas tropicales y las exóticas playas de Bali",
            ja: "17,000以上の火山島、密集した熱帯雨林、バリのエキゾチックなビーチで構成される広大な群島",
            zh: "由17000多个火山岛屿、茂密的雨林以及巴厘岛异国情调的海滩组成的庞大群岛国家"
        },
        "Paquistão": {
            en: "land of colossal mountains of the Himalaya and K2 range, rich heritage of hospitality, and ancient fertile valleys",
            es: "tierra de montañas colosales del Himalaya y la cordillera K2, una rica herencia de hospitalidad y antiguos valles fértiles",
            ja: "ヒマラヤ山脈とK2の巨大な山々、温かいもてなしの豊かな伝統、そして古代の肥沃な谷の土地",
            zh: "拥有喜马拉雅山脉和K2峰等巍峨雪山、淳朴好客的文化传统以及古老肥沃山谷的国度"
        },
        "Bangladesh": {
            en: "a green plain cut by colossal rivers, famous for textile production and for sheltering the Bengal tiger",
            es: "una llanura verde atravesada por ríos colosales, famosa por la producción textil y por albergar al tigre de Bengala",
            ja: "巨大な川が流れる緑豊かな平野であり、繊維生産とベンガルトラの生息地として有名",
            zh: "被巨川大河纵横交错的葱郁平原，以纺织业发达以及作为孟加拉虎的栖息地而闻名"
        },
        "Japão": {
            en: "where the historical discipline of samurai and ancient Buddhist temples integrate with Tokyo's neon, anime, and high technology",
            es: "donde la disciplina histórica de los samuráis y los antiguos templos budistas se integran con el neón de Tokio, el anime y la alta tecnología",
            ja: "サムライの歴史的規律と古代の仏教寺院が、東京のネオン、アニメ、先端技術と融合する国",
            zh: "在这里，武士的历史底蕴与古老佛教寺庙同东京的霓虹魔幻、动漫以及前沿高科技完美交织"
        },
        "Filipinas": {
            en: "a paradisiacal refuge of thousands of tropical islands with hidden lagoons, ancient rice terraces, and welcoming people",
            es: "un refugio paradisíaco de miles de islas tropicales con lagunas escondidas, antiguas terrazas de arroz y gente acogedora",
            ja: "隠れたラグーン、古代の棚田、そして温かい人々がいる何千もの熱帯の島の楽園のような避難所",
            zh: "由数千个热带岛屿组成的度假天堂，拥有隐秘的泻湖、古老的梯田和热情好客的居民"
        },
        "Arábia Saudita": {
            en: "a desert nation of rich history and sacred Islamic heritage, famous for grand mosques, golden dunes, and futuristic development",
            es: "una nación desértica de rica historia y sagrado patrimonio islámico, famosa por sus grandiosas mezquitas, dunas doradas y desarrollo futurista",
            ja: "豊かな歴史と神聖なイスラムの遺産を持つ砂漠の国であり、壮大なモスク、黄金の砂丘、そして近未来的な開発で有名",
            zh: "拥有丰富历史和神圣伊斯兰文化遗产的沙漠国家，以宏伟的清真寺、金色沙丘以及充满未来感的发展而闻名"
        },
        "Rússia": {
            en: "the largest country on the planet, with outstanding contributions in literature, onion-dome architecture, and space exploration",
            es: "el país más grande del planeta, con contribuciones destacadas en literatura, arquitectura de cúpulas de cebolla y exploración espacial",
            ja: "地球上で最大の領土を持つ国であり、文学、玉ねぎ型ドームの建築、宇宙開発における顕著な貢献で知られる",
            zh: "地球上面积最大的国家，在文学、洋葱头穹顶建筑以及航天探索领域做出过杰出的贡献"
        },
        "Alemanha": {
            en: "European technological powerhouse, famous for its dense forests, fairytale medieval castles, and rich traditions",
            es: "potencia tecnológica europea, famosa por sus densos bosques, castillos medievales de cuentos de hadas y ricas tradiciones",
            ja: "ヨーロッパの技術大国であり、密集した森、おとぎ話のような中世の城、そして豊かな伝統で有名",
            zh: "欧洲的科技与工业巨头，以茂密的森林、童话般的中世古堡以及深厚的文化传统而闻名"
        },
        "Reino Unido": {
            en: "an island with history rich in royalty, imposing castles, green countryside landscapes, and massive influence on world pop music",
            es: "una isla con una historia rica en realeza, castillos imponentes, paisajes campestres verdes e influencia en la música pop mundial",
            ja: "王室の豊かな歴史、壮大な城、緑豊かな田園風景、そして世界のポップミュージックへの多大な影響力を持つ島",
            zh: "一座拥有深厚皇室历史、巍峨城堡、葱郁田园风光以及对世界流行音乐产生巨大影响的岛国"
        },
        "França": {
            en: "the capital of romance, high fashion, charming cafes in the streets of Paris, fine cuisine, and legendary museums like the Louvre",
            es: "la capital del romance, la alta moda, cafés encantadores en las calles de París, alta cocina y museos legendarios como el Louvre",
            ja: "ロマンス、オートクチュール、パリの街角の魅力的なカフェ、美食、そしてルーブルのような伝説的な美術館の都",
            zh: "浪漫、高端时尚的代名词，拥有巴黎街头迷人的咖啡馆、精致的美食以及卢浮宫等享誉世界的传奇博物馆"
        },
        "Itália": {
            en: "cradle of the Roman Empire and the artistic Renaissance, renowned for its home cuisine, Venice canals, and historic ruins",
            es: "cuna del Imperio Romano y del Renacimiento artístico, renombrada por su cocina casera, canales de Venecia e históricas ruinas",
            ja: "ローマ帝国と芸術的ルネサンスの発祥地であり、家庭的な料理、ベネチアの運河、歴史的な遺跡で有名",
            zh: "罗马帝国和艺术文艺复兴的摇篮，以家庭意式美食、威尼斯运河和波澜壮阔的历史遗迹而闻名于世"
        },
        "Espanha": {
            en: "a sunny country filled with festive energy, fantastic architecture like Gaudi's, incredible beaches, and flavorful tapas",
            es: "un país soleado repleto de energía festiva, arquitectura fantástica como la de Gaudí, playas increíbles y sabrosas tapas",
            ja: "お祭りのエネルギー、ガウディのような幻想的な建築、素晴らしいビーチ、そして風味豊かなタパスに満ちた太陽の国",
            zh: "一个阳光明媚、充满节日活力的国家，拥有高迪等大师的奇幻建筑、绝美的沙滩和美味的塔帕斯"
        },
        "Ucrânia": {
            en: "a land of vast golden agricultural plains, rich Slavic culture, ancient golden-domed cathedrals, and folklore art",
            es: "una tierra de vastas llanuras agrícolas doradas, rica cultura eslava, catedrales antiguas de cúpulas doradas y arte folclórico",
            ja: "広大な黄金の農業平野、豊かなスラブ文化、古代の黄金ドームの大聖堂、そして民俗芸術の土地",
            zh: "一片拥有广袤金色农业平原、深厚斯拉夫文化、古老金顶大教堂和丰富民间艺术的土地"
        },
        "Austrália": {
            en: "an island-continent with unique exotic wildlife, perfect surf beaches, the vast Outback desert, and coral reefs",
            es: "una isla-continente con una fauna exótica única, playas de surf perfectas, el gran desierto de Outback y arrecifes de coral",
            ja: "ユニークでエキゾチックな野生動物、完璧なサーフィンビーチ、広大なアウトバック砂漠、そしてサンゴ礁を持つ島大陸",
            zh: "一个拥有独特奇异野生动物、完美冲浪海滩、广袤内陆荒漠和珊瑚礁的孤立大陆国家"
        },
        "Papua Nova Guiné": {
            en: "one of the most linguistically diverse countries on Earth, filled with isolated tribes and densely forested mountain ranges",
            es: "uno de los países con mayor diversidad lingüística de la Tierra, repleto de tribus aisladas y cadenas montañosas densamente boscosas",
            ja: "地球上で最も言語の多様性が高い国の一つであり、孤立した部族と密集した森林に覆われた山脈がある地",
            zh: "地球上语言多样性最高的国家之一，充满与世隔绝的部落和植被茂密的崇山峻岭"
        },
        "Nova Zelândia": {
            en: "famous for breathtaking volcanic landscapes, majestic glacial fjords, traditional Maori culture, and extreme adventures",
            es: "famosa por sus impresionantes paisajes volcánicos, majestuosos fiordos glaciares, cultura tradicional maorí y aventuras extremas",
            ja: "息をのむような火山風景、壮大な氷河のフィヨルド、伝統的なマオリ文化、そしてエクストリームアドベンチャーで有名",
            zh: "以令人叹为观止的火山风光、雄伟的冰川峡湾、传统的毛利文化和极限运动而闻名"
        },
        "Fiji": {
            en: "an idyllic archipelago with colorful lush coral reefs, warm crystal-clear waters, and legendary local hospitality",
            es: "un archipiélago idílico con coloridos y exuberantes arrecifes de coral, aguas cálidas y cristalinas y una hospitalidad local de leyenda",
            ja: "カラフルで豊かなサンゴ礁、温かく透明な水、そして伝説的な地元のもてなしがある牧歌的な群島",
            zh: "一个田园诗般的群岛，拥有五彩斑斓的珊瑚礁、温暖清澈的海水和传奇般的热情民风"
        }
    };
    
    if (countryDescriptions[countryName]) {
        return countryDescriptions[countryName][lang] || countryDescriptions[countryName]["en"] || "";
    }
    return "";
}

function getTranslatedHeightDesc(heightDesc, lang) {
    if (lang === "pt") return heightDesc;
    
    const heightMappings = {
        "muito baixo e extremamente ágil": {
            en: "very short and extremely agile, low center of gravity",
            es: "muy bajo y extremadamente ágil, bajo centro de gravedad",
            ja: "非常に小柄で極めて俊敏、重心が低い",
            zh: "非常矮小且极其敏捷，重心极低"
        },
        "estatura baixa, muito veloz e dinâmico": {
            en: "short stature, very fast and dynamic on the pitch",
            es: "estatura baja, muy rápido y dinámico en el campo",
            ja: "小柄な体格、ピッチ上で非常に高速かつダイナミック",
            zh: "矮小身材，在场上速度极快且充满活力"
        },
        "estatura mediana, boa flexibilidade e equilíbrio": {
            en: "average height, good flexibility and physical balance",
            zh: "现代全能前锋的经典身材"
        },
        "estatura forte, excelente impulsão vertical": {
            en: "strong build, excellent vertical jumping power",
            es: "estatura fuerte, excelente capacidad de salto vertical",
            ja: "強靭な体格、優れた垂直跳びの跳躍力",
            zh: "强壮的体格，极佳的垂直弹跳能力"
        },
        "porte físico imponente, dominante no ar": {
            en: "imposing physical presence, highly dominant in the air",
            es: "presencia física imponente, muy dominante en el juego aéreo",
            ja: "圧倒的なフィジカルプレゼンス、空中戦で非常に支配的",
            zh: "魁梧的身材，在空中争顶时极具统治力"
        },
        "altura colossal, excelente alcance e força": {
            en: "colossal height, excellent reach, physical power and presence",
            es: "altura colosal, excelente alcance, fuerza física y presencia",
            ja: "巨大な身長、優れたリーチ、フィジカルパワーと存在感",
            zh: "巨人般的身高，极佳的防守范围、力量与球场威慑力"
        },
        "altura de gigante, muralha intransponível": {
            en: "giant height, an absolute insurmountable wall in defense",
            es: "altura de gigante, una muralla absoluta e infranqueable en defensa",
            ja: "巨人のような身長、ディフェンスにおける絶対的な難攻不落の壁",
            zh: "巨人般的身高，防线上面对对手防不胜防的铜墙铁壁"
        }
    };
    
    const cleanDesc = heightDesc.trim();
    if (heightMappings[cleanDesc]) {
        return heightMappings[cleanDesc][lang] || heightMappings[cleanDesc]["en"] || heightDesc;
    }
    return heightDesc;
}

function getTranslatedAgeDesc(ageDesc, lang) {
    if (lang === "pt") return ageDesc;
    
    const ageMappings = {
        "jovem prodígio, estreia precoce histórica": {
            en: "young prodigy, historic precocious debut",
            es: "joven prodigio, debut precoz histórico",
            ja: "若き神童、歴史的な飛び級デビュー",
            zh: "年轻神童，创造历史的超年轻首秀"
        },
        "subida rápida da base, grande promessa": {
            en: "rapid rise from youth ranks, great prospect",
            es: "rápido ascenso de la cantera, gran promesa",
            ja: "ユースからの急速な昇格、大いなる有望株",
            zh: "青训梯队快速提拔，备受瞩目的明日之星"
        },
        "idade de transição clássica, muito focado": {
            en: "classic transition age, highly focused and prepared",
            es: "edad de transición clásica, muy enfocado y preparado",
            ja: "クラシックな昇格年齢、高い集中力と準備体制",
            zh: "黄金首秀年龄，极度专注且准备充分"
        },
        "amadurecimento na base, físico muito pronto": {
            en: "matured in the academy, physically ready for the pros",
            es: "maduración en la cantera, físico muy preparado para profesionales",
            ja: "アカデミーで成熟、プロに通用するフィジカルが完成",
            zh: "在青训营磨砺成熟，身体素质已完全适应职业对抗"
        },
        "profissionalização tardia, resiliência mental": {
            en: "late professionalization, exceptional mental resilience and drive",
            es: "profesionalización tardía, resiliencia mental y empuje excepcional",
            ja: "遅咲きのプロ入り、並外れた精神的レジリエンスと情熱",
            zh: "大器晚成的职业合同，拥有非凡的坚韧意志和渴望"
        }
    };
    
    const cleanDesc = ageDesc.trim();
    if (ageMappings[cleanDesc]) {
        return ageMappings[cleanDesc][lang] || ageMappings[cleanDesc]["en"] || ageDesc;
    }
    return ageDesc;
}

function getTranslatedPositionDesc(positionName, lang) {
    if (lang === "pt") {
        const pos = footballPositions.find(p => p.name === positionName);
        return pos ? pos.desc : "";
    }
    
    const posTranslations = {
        "Goleiro": {
            en: "the guardian of the goal, the last bastion of defense, responsible for spectacular saves and organizing the backline",
            es: "el guardián de la portería, el último bastión defensivo, responsable de atajadas espectaculares y liderar la defensa",
            ja: "ゴールの守護者、最後の防衛線、驚異的なセーブと最終ラインの統率を担う",
            zh: "球门的守护神，防守的最后一道屏障，负责做出精彩扑救并指挥后防线"
        },
        "Zagueiro": {
            en: "a defensive rock, physically dominant and tactically disciplined in tackles and aerial duels, protecting the area at all costs",
            es: "un roca defensiva, físicamente dominante y tácticamente disciplinado en entradas y duelos aéreos",
            ja: "守備の要、フィジカルと戦術的に優れ、エリアを死守する",
            zh: "防守铁闸，身体对抗和战术纪律出色，不惜一切代价保护禁区"
        },
        "Lateral Esquerdo": {
            en: "the engine on the left flank, combining speed with precise crossing and defensive recovery",
            es: "el motor del carril izquierdo, combinando velocidad con centros precisos y recuperación defensiva",
            ja: "左サイドのエンジン、スピードと正確なクロスを兼ね備え、守備も堅実",
            zh: "左路发动机，兼具速度、精准传中和防守回追能力"
        },
        "Lateral Direito": {
            en: "the engine on the right flank, combining speed with precise crossing and defensive recovery",
            es: "el motor del carril derecho, combinando velocidad con centros precisos y recuperación defensiva",
            ja: "右サイドのエンジン、スピードと正確なクロスを兼ね備え、守備も堅実",
            zh: "右路发动机，兼具速度、精准传中和防守回追能力"
        },
        "Volante": {
            en: "the midfield destroyer, breaking up opposition attacks with precise tackles and organizing the build-up play",
            es: "el destructor del mediocampo, cortando ataques con entradas precisas y organizando la salida de balón",
            ja: "中盤のバランサー、正確なタックルで攻撃を断ち切り、ビルドアップを組織する",
            zh: "中场屏障，以精准抢断破坏对手进攻，并组织由守转攻"
        },
        "Meio-Campo": {
            en: "the architect of the game, controlling the tempo, distributing passes, and dictating the transition between defense and attack",
            es: "el arquitecto del juego, controlando el tempo, distribuyendo pases y dictando la transición entre defensa y ataque",
            ja: "ゲームの建築家、テンポをコントロールし、パスを配給し、攻守の切り替えを司る",
            zh: "球场指挥官，控制比赛节奏，分配传球，主导攻防转换"
        },
        "Meia-Armador": {
            en: "the creative genius, the classic number 10 who sees passes no one else can, with silky dribbles and sharp through balls",
            es: "el genio creativo, el clásico 10 que ve pases que nadie más ve, con dribles suaves y pases filtrados",
            ja: "創造性の天才、誰も見えないパスを見つけるクラシックな10番、柔らかいドリブルとスルーパスが武器",
            zh: "创造型天才，经典10号球员，拥有别人看不到的传球视野，丝滑盘带和致命直塞"
        },
        "Ponta Esquerda": {
            en: "the dynamic winger, using pace and dribbling to cut inside and shoot, constantly threatening the opposition goal",
            es: "el extremo dinámico, usando velocidad y regates para cortar al interior y disparar, amenazando constantemente",
            ja: "ダイナミックなウインガー、スピードとドリブルで内側に切れ込みシュートを狙う",
            zh: "边路尖刀，利用速度和盘带内切射门，持续威胁对手球门"
        },
        "Ponta Direito": {
            en: "the dynamic winger, using pace and dribbling to cut inside and shoot, constantly threatening the opposition goal",
            es: "el extremo dinámico, usando velocidad y regates para cortar al interior y disparar, amenazando constantemente",
            ja: "ダイナミックなウインガー、スピードとドリブルで内側に切れ込みシュートを狙う",
            zh: "边路尖刀，利用速度和盘带内切射门，持续威胁对手球门"
        },
        "Centroavante": {
            en: "the lethal finisher, the classic number 9, opportunistic in the box, physically strong, and deadly in the air and on the ground",
            es: "el finalizador letal, el clásico 9, oportunista en el área, fuerte físicamente, y letal en el aire y en el suelo",
            ja: "決定力のあるストライカー、クラシックな9番、ペナルティエリア内でチャンスに強く、フィジカルと空中戦に強い",
            zh: "致命终结者，经典9号球员，禁区内的机会主义者，身体强壮，空战和地面战都极具威胁"
        }
    };
    
    if (posTranslations[positionName]) {
        return posTranslations[positionName][lang] || posTranslations[positionName]["en"] || "";
    }
    return "";
}

function getTranslatedRetirementDesc(reasonName, reasonDesc, lang) {
    if (lang === "pt") return reasonDesc;
    
    const retirementDescriptions = {
        "Dores Crônicas 🤕": {
            en: "incessant chronic pain in the knees and joints, making the daily physical sacrifice unbearable",
            es: "dolores crónicos incesantes en las rodillas y articulaciones, haciendo que el sacrificio físico diario sea insoportable",
            ja: "膝と関節の絶え間ない慢性的な痛みのために、日々の肉体的な犠牲が耐え難いものになったため",
            zh: "双膝和关节长年累月遭受持续性的慢性疼痛折磨，让每日的身体付出变得难以忍受"
        },
        "Lesão Grave 🏥": {
            en: "a severe ligament injury in the pre-season, accelerating the decision to hang up the boots",
            es: "una grave lesión de ligamento en la pretemporada, acelerando la decisión de colgar las botas",
            ja: "プレシーズン中の深刻な靭帯の怪我により、スパイクを脱ぐ決断を早めたため",
            zh: "季前赛中不幸遭遇严重的韧带撕裂伤病，迫使你加速做出退役的决定"
        },
        "Escolha Própria 🚶‍♂️": {
            en: "a personal choice to leave at the top, wanting to enjoy free time with family while still at physical peak",
            es: "elección propia de retirarse en la cima, queriendo disfrutar del tiempo libre con la familia mientras aún está en el apogeo físico",
            ja: "肉体的な全盛期にあるうちに、家族との自由な時間を楽しみたいという自発的な決断によるもの",
            zh: "在身体机能仍处于巅峰时选择功成身退，渴望陪伴家人并享受轻松的闲暇时光"
        },
        "Idade Avançada 👴": {
            en: "advanced age reflecting on physical pace, preferring to give space for young talents to shine",
            es: "edad avanzada que se refleja en el ritmo físico, prefiriendo dar espacio para que brillen los jóvenes talentos",
            ja: "年齢が肉体的なペースに影響し始め、若い才能が輝くための道を開くことを優先したため",
            zh: "高龄开始影响球场上的竞技节奏，选择主动让位给更年轻的天才球员们"
        },
        "Desejo de ser Treinador 📋": {
            en: "a burning desire to immediately start studying to become a football manager",
            es: "el deseo ardiente de comenzar inmediatamente los estudios para convertirse en entrenador de fútbol",
            ja: "サッカー指導者になるための勉強をすぐに始めたいという熱烈な意欲によるもの",
            zh: "内心极度渴望立即开启专业学习，以尽早转型为一名职业足球教练"
        },
        "Desgaste Mental 🧠": {
            en: "accumulated mental wear with the heavy routine of travels, hotels, and unsustainable fan pressure",
            es: "desgaste mental acumulado con la pesada rutina de viajes, hoteles y presiones insostenibles de la afición",
            ja: "遠征やホテル生活の過酷なルーティン、精神的に耐え難いプレッシャーによるストレスの蓄積のため",
            zh: "常年奔波客场旅途、集训酒店以及球迷群体带来的无形压力，让你积累了严重的精神疲惫"
        }
    };
    
    if (retirementDescriptions[reasonName]) {
        return retirementDescriptions[reasonName][lang] || retirementDescriptions[reasonName]["en"] || reasonDesc;
    }
    return reasonDesc;
}

function translateContinentalTournamentName(contName, lang) {
    if (lang === "pt") return contName;
    
    const tournamentTranslations = {
        "Copa Libertadores": { en: "Copa Libertadores", es: "Copa Libertadores", ja: "コパ・リベルタドーレス", zh: "南美解放者杯" },
        "Copa Sul-Americana": { en: "Copa Sudamericana", es: "Copa Sudamericana", ja: "コパ・スダメリカーナ", zh: "南美杯" },
        "UEFA Champions League": { en: "UEFA Champions League", es: "UEFA Champions League", ja: "UEFAチャンピオンズリーグ", zh: "欧洲冠军联赛" },
        "UEFA Europa League": { en: "UEFA Europa League", es: "UEFA Europa League", ja: "UEFAヨーロッパリーグ", zh: "欧足联欧洲联赛" },
        "UEFA Conference League": { en: "UEFA Conference League", es: "UEFA Conference League", ja: "UEFAカンファレンスリーグ", zh: "欧足联欧洲协会联赛" },
        "Concacaf Champions Cup": { en: "Concacaf Champions Cup", es: "Copa de Campeones de la Concacaf", ja: "CONCACAFチャンピオンズカップ", zh: "中北美及加勒比海冠军杯" },
        "Leagues Cup": { en: "Leagues Cup", es: "Leagues Cup", ja: "リーグスカップ", zh: "联盟杯" },
        "CAF Champions League": { en: "CAF Champions League", es: "Liga de Campeones de la CAF", ja: "CAFチャンピオンズリーグ", zh: "非洲冠军联赛" },
        "AFC Champions League": { en: "AFC Champions League", es: "Liga de Campeones de la AFC", ja: "AFCチャンピオンズリーグ", zh: "亚足联冠军联赛" },
        "OFC Champions League": { en: "OFC Champions League", es: "Liga de Campeones de la OFC", ja: "OFCチャンピオンズリーグ", zh: "大洋洲冠军联赛" },
        "Copa América": { en: "Copa America", es: "Copa América", ja: "コパ・アメリカ", zh: "美洲杯" },
        "Eurocopa": { en: "UEFA Euro", es: "Eurocopa", ja: "ユーロ", zh: "欧洲杯" },
        "Copa Ouro": { en: "CONCACAF Gold Cup", es: "Copa Oro", ja: "ゴールドカップ", zh: "美金杯" },
        "Copa das Nações Africanas": { en: "Africa Cup of Nations", es: "Copa Africana de Naciones", ja: "アフリカネイションズカップ", zh: "非洲国家杯" },
        "Copa da Ásia": { en: "AFC Asian Cup", es: "Copa Asiática", ja: "アジアカップ", zh: "亚洲杯" },
        "Copa das Nações da OFC": { en: "OFC Nations Cup", es: "Copa de las Naciones de la OFC", ja: "OFCネイションズカップ", zh: "大洋洲国家杯" }
    };
    
    // Busca aproximada caso o nome contenha partes
    for (const [key, mapping] of Object.entries(tournamentTranslations)) {
        if (contName.includes(key)) {
            return mapping[lang] || mapping["en"] || contName;
        }
    }
    return contName;
}

function translateContinentalSelectionTournamentName() {
    const contName = getContinentalSelectionTournamentName();
    return translateContinentalTournamentName(contName, currentLang);
}

function initLanguageSelector() {
    // O simulador está travado em Português do Brasil (PT-BR)
}

function applyLanguage() {
    const langObj = translations[currentLang];
    if (!langObj) return;
    
    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (langObj[key]) {
            el.innerText = langObj[key];
        }
    });

    if (currentStep === 0) {
        appTitle.innerText = translate("appTitle", "Carreira");
        appSubtitle.innerText = translate("appSubtitle", "Etapa 1: Gire a roleta para descobrir em qual continente você irá nascer!");
        statusText.innerText = translate("statusTextInitial", "Aguardando giro do continente...");
    } else {
        transitionToStep(currentStep);
    }
    
    updateResultBoxLabels();
    updateDynamicStatusText();
    drawWheel();
}

function updateResultBoxLabels() {
    const boxLabelMappings = {
        "box-continent": "boxContinent",
        "box-country": "boxCountry",
        "box-height": "boxHeight",
        "box-age": "boxAge",
        "box-position": "boxPosition",
        "box-speed": "boxSpeed",
        "box-finishing": "boxFinishing",
        "box-dribbling": "boxDribbling",
        "box-passing": "boxPassing",
        "box-strength": "boxStrength",
        "box-defending": "boxDefending",
        "box-seasons": "boxSeasons",
        "box-clubs": "boxClubs"
    };
    
    for (const [id, translationKey] of Object.entries(boxLabelMappings)) {
        const box = document.getElementById(id);
        if (box) {
            const label = box.querySelector(".box-label");
            if (label) label.innerText = translate(translationKey);
            
            // Traduz o placeholder se for correspondente a Pendente
            const placeholder = box.querySelector(".box-placeholder");
            if (placeholder && placeholder.style.display !== "none") {
                placeholder.innerText = translate("boxPlaceholderPending");
            }
        }
    }
    
    // Update active completed boxes' values in real-time
    if (typeof selectedContinent !== 'undefined' && selectedContinent) updateResultBoxValueOnly("box-continent", selectedContinent);
    if (typeof selectedCountry !== 'undefined' && selectedCountry) updateResultBoxValueOnly("box-country", selectedCountry.name);
    if (typeof selectedHeight !== 'undefined' && selectedHeight) updateResultBoxValueOnly("box-height", selectedHeight.name);
    if (typeof selectedAge !== 'undefined' && selectedAge) updateResultBoxValueOnly("box-age", selectedAge.name);
    if (typeof selectedPosition !== 'undefined' && selectedPosition) updateResultBoxValueOnly("box-position", selectedPosition.name);
    if (typeof selectedSpeed !== 'undefined' && selectedSpeed) updateResultBoxValueOnly("box-speed", selectedSpeed.name);
    if (typeof selectedFinishing !== 'undefined' && selectedFinishing) updateResultBoxValueOnly("box-finishing", selectedFinishing.name);
    if (typeof selectedDribbling !== 'undefined' && selectedDribbling) updateResultBoxValueOnly("box-dribbling", selectedDribbling.name);
    if (typeof selectedPassing !== 'undefined' && selectedPassing) updateResultBoxValueOnly("box-passing", selectedPassing.name);
    if (typeof selectedStrength !== 'undefined' && selectedStrength) updateResultBoxValueOnly("box-strength", selectedStrength.name);
    if (typeof selectedDefending !== 'undefined' && selectedDefending) updateResultBoxValueOnly("box-defending", selectedDefending.name);
    if (typeof selectedSocialClass !== 'undefined' && selectedSocialClass) updateResultBoxValueOnly("box-seasons", selectedSocialClass.name);
    if (typeof selectedEvolutionModifier !== 'undefined' && selectedEvolutionModifier) updateResultBoxValueOnly("box-clubs", selectedEvolutionModifier.name);
    
    // Rebuild the timeline in real-time to translate it
    if (typeof rebuildTimeline === 'function') rebuildTimeline();
    
    // Atualiza o placeholder da linha do tempo da carreira
    const timelineContainer = document.getElementById("timelineContainer");
    if (timelineContainer && timelineContainer.querySelector(".timeline-placeholder")) {
        timelineContainer.querySelector(".timeline-placeholder").innerText = translate("timelinePlaceholder");
    }
    
    // Atualiza a tabela de referência de placeholders
    const tablePlaceholder = document.getElementById("no-table-placeholder");
    if (tablePlaceholder) {
        tablePlaceholder.innerText = translate("noTablePlaceholder");
    }
    
    // Atualiza cabeçalhos de tabelas ativas se estiverem visíveis
    const rarityTableTitle = document.querySelector("#speedTableSection .table-title");
    if (rarityTableTitle) rarityTableTitle.innerText = translate("rarityTableTitle");
    
    const seasonsTableTitle = document.querySelector("#seasonsTableSection .table-title");
    if (seasonsTableTitle) seasonsTableTitle.innerText = translate("seasonsTableTitle");
    
    // Traduz os cabeçalhos das colunas das tabelas
    document.querySelectorAll(".speed-rarity-table").forEach(table => {
        const headers = table.querySelectorAll("th");
        if (headers.length >= 2) {
            if (table.parentElement.id === "speedTableSection") {
                headers[0].innerText = translate("levelHeader");
                headers[1].innerText = translate("chanceHeader");
            } else {
                headers[0].innerText = translate("seasonsHeader");
                headers[1].innerText = translate("classificationHeader");
            }
        }
    });
}

function updateDynamicStatusText() {
    if (inSelectionTransition) {
        statusText.innerText = currentLang === 'pt' ? "Pronto para o próximo sorteio internacional!" : "Ready for next international draw!";
        return;
    }
    if (currentStep === 13) {
        statusText.innerText = currentLang === 'pt' ? "Pronto para o próximo sorteio de clubes!" : "Ready for next club draw!";
    } else if (currentStep === 14) {
        statusText.innerText = currentLang === 'pt' ? "Pronto para as estatísticas finais!" : "Ready for final statistics!";
    } else if (currentStep === 15) {
        statusText.innerText = currentLang === 'pt' ? "Fim da Jornada!" : "End of the Journey!";
    } else {
        statusText.innerText = currentLang === 'pt' ? "Pronto para o próximo giro!" : "Ready for next spin!";
    }
}

function simulateLegendaryCareer() {
    selectedContinent = "América do Sul";
    selectedCountry = { name: "Brasil" };
    selectedHeight = { name: "1.85 m - Altura Ideal", desc: "Equilíbrio perfeito entre força e agilidade." };
    selectedAge = { name: "17 anos - Prodígio", desc: "Estreia precoce indicando talento extraordinário." };
    selectedPosition = { name: "Meia-Armador" };
    
    selectedSpeed = { name: "9/10 - Classe Mundial" };
    selectedFinishing = { name: "9/10 - Classe Mundial" };
    selectedDribbling = { name: "10/10 - Rank GOAT" };
    selectedPassing = { name: "10/10 - Rank GOAT" };
    selectedStrength = { name: "8/10 - Classe Mundial" };
    selectedDefending = { name: "5/10 - Bom" };
    
    selectedSeasons = { name: "18 Temporadas" };
    selectedClubs = { name: "4 Clubes" };
    
    // Histórico de carreira fictício de superestrela
    careerHistory = [
        {
            team: { name: "Flamengo" },
            league: "América do Sul",
            years: 3,
            wonLeague: true, leagueTitles: 2,
            wonCup: true, cupTitles: 1,
            wonContinental: true, continentalTitles: 1,
            wonIntercontinental: false, intercontinentalTitles: 0,
            wonWorldClubCup: false, worldClubCupTitles: 0,
            improvedAttributes: true, numImproved: 2,
            marketValue: "€5.2M",
            startAge: 17,
            endAge: 20
        },
        {
            team: { name: "Real Madrid" },
            league: "Europa",
            years: 8,
            wonLeague: true, leagueTitles: 5,
            wonCup: true, cupTitles: 3,
            wonContinental: true, continentalTitles: 3,
            wonIntercontinental: true, intercontinentalTitles: 2,
            wonWorldClubCup: true, worldClubCupTitles: 2,
            improvedAttributes: true, numImproved: 4,
            marketValue: "€220M",
            startAge: 20,
            endAge: 28
        },
        {
            team: { name: "Milan" },
            league: "Europa",
            years: 5,
            wonLeague: true, leagueTitles: 2,
            wonCup: true, cupTitles: 1,
            wonContinental: true, continentalTitles: 1,
            wonIntercontinental: false, intercontinentalTitles: 0,
            wonWorldClubCup: false, worldClubCupTitles: 0,
            improvedAttributes: true, numImproved: 1,
            marketValue: "€115M",
            startAge: 28,
            endAge: 33
        },
        {
            team: { name: "Boca Juniors" },
            league: "América do Sul",
            years: 2,
            wonLeague: true, leagueTitles: 1,
            wonCup: true, cupTitles: 1,
            wonContinental: false, continentalTitles: 0,
            wonIntercontinental: false, intercontinentalTitles: 0,
            wonWorldClubCup: false, worldClubCupTitles: 0,
            improvedAttributes: false, numImproved: 0,
            marketValue: "€18M",
            startAge: 33,
            endAge: 35
        }
    ];
    
    convocandoSelecao = true;
    jogouCopaMundo = true;
    ganhouCopaMundo = true;
    quantidadeCopasDisputadas = 4;
    titulosCopaMundoCount = 2;
    ganhouContinentalSelecoes = true;
    titulosContinentalSelecoesCount = 2;
    ganhouBolaDeOuro = true;
    bolaDeOuroCount = 5;
    
    selectedCareerGoals = 845;
    selectedCareerAssists = 392;
    selectedCareerCleanSheets = 0;
    
    playerCardName = "TAVVU99";
    
    peakMarketValueRaw = 220000000;
    peakMarketValueFormatted = "€220M";
    
    selectedRetirementReason = { 
        name: "Escolha Própria 🚶‍♂️", 
        desc: "escolha própria de sair por cima, querendo aproveitar o tempo livre com a família enquanto ainda está no auge físico", 
        color: "#143d25" 
    };
    currentPlayerAge = 35;
    
    showFinalJourney();
}

// ==========================================
// EVENT LISTENERS & BINDINGS
// ==========================================
spinBtn.addEventListener("click", () => {
    if (currentStep === 15) {
        resultModal.classList.remove("hidden");
        return;
    }
    if (isWaitingToAdvance) {
        const advance = nextAdvanceCallback;
        isWaitingToAdvance = false;
        nextAdvanceCallback = null;
        
        spinBtn.innerHTML = "<span>GIRAR</span>";
        spinBtn.classList.remove("btn-advance");
        
        hasQueuedTransition = false; // Reseta a flag antes de executar a transição
        
        if (advance) advance();
        
        // Gira a roleta imediatamente apenas se nenhuma transição assíncrona foi agendada
        if (!hasQueuedTransition && currentStep < 15) {
            spinWheel();
        }
        return;
    }
    if (!isSpinning && currentStep < 15) {
        spinWheel();
    }
});

// Permitir clicar na roleta (canvas) para acionar o botão de Girar/Avançar
canvas.addEventListener("click", () => {
    if (!spinBtn.disabled) {
        spinBtn.click();
    }
});

resetJourneyBtn.addEventListener("click", () => {
    if (!isSpinning) {
        resetWholeJourney();
    }
});

closeModalBtn.addEventListener("click", resetWholeJourney);

const viewJourneyBtn = document.getElementById("viewJourneyBtn");
if (viewJourneyBtn) {
    viewJourneyBtn.addEventListener("click", () => {
        resultModal.classList.add("hidden");
    });
}

resultModal.addEventListener("click", (e) => {
    if (e.target === resultModal) {
        resultModal.classList.add("hidden");
    }
});

window.addEventListener("resize", () => {
    if (typeof confettiActive !== 'undefined' && confettiActive) resizeConfettiCanvas();
});

// Girar a roleta ou avançar com a barra de espaço
window.addEventListener("keydown", (e) => {
    if (e.code === "Space" || e.key === " ") {
        // Ignora se o foco estiver em campos de digitação (como o input do nome do card)
        if (document.activeElement && (document.activeElement.tagName === "INPUT" || document.activeElement.tagName === "TEXTAREA")) {
            return;
        }
        
        e.preventDefault(); // Evita a rolagem padrão da página
        
        if (!spinBtn.disabled) {
            spinBtn.click();
        }
    }
});

tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        const tabId = btn.getAttribute("data-tab");
        switchTab(tabId);
    });
});

// ==========================================
// INITIALIZATION
// ==========================================
initLanguageSelector();
applyLanguage();
document.getElementById('box-continent').classList.add('active-step');