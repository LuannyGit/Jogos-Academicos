const CARTAS = [
    {
        id: 'bengal',
        img: 'img/img-gatos/Gato-bengal.jpg',
        titulo: 'Gato bengal',
        curiosidade: 'O bengal surgiu do cruzamento de gatos domésticos com o gato-leopardo-asiático. Por isso tem manchas em roseta, como as de um leopardo, e muitos adoram água.'
    },
    {
        id: 'vira-lata',
        img: 'img/img-gatos/Gatos-vira-latas.jpg',
        titulo: 'Gato vira-lata (SRD)',
        curiosidade: 'Os gatos “vira-latas”, chamados de SRD (sem raça definida), são a maioria dos gatos domésticos do mundo. Suas cores e padrões variam tanto porque carregam genes de muitas linhagens. Os tricolores, por exemplo, são quase sempre fêmeas, porque a cor depende de duas cópias do cromossomo X.'
    },
    {
        id: 'britanico-golden',
        img: 'img/img-gatos/Golden-British-longhair-cat.jpeg',
        titulo: 'Britânico golden de pelo longo',
        curiosidade: 'Acredita-se que o gene do pelo longo chegou à raça britânica por cruzamentos com gatos persas, feitos depois da Segunda Guerra Mundial para recuperar a população de britânicos. O resultado são gatos de rosto redondo e pelagem macia e volumosa.'
    },
    {
        id: 'laperm',
        img: 'img/img-gatos/LaPerm.png',
        titulo: 'LaPerm',
        curiosidade: 'A raça nasceu de um acaso: em 1982, numa fazenda do Oregon (EUA), uma gata deu à luz um filhote sem pelos que depois ganhou cachos, por uma mutação genética espontânea. O nome vem de “permanente”, o penteado ondulado.'
    },
    {
        id: 'maine-coon',
        img: 'img/img-gatos/Maine-coon.jpg',
        titulo: 'Maine Coon',
        curiosidade: 'É uma das maiores raças de gato doméstico: os machos podem passar de 8 kg. Em vez de miar alto, muitos soltam trinados e gorjeios.'
    },
    {
        id: 'munchkin',
        img: 'img/img-gatos/Munchkin.jpg',
        titulo: 'Munchkin',
        curiosidade: 'As pernas curtas do munchkin vêm de uma mutação genética dominante. Mesmo assim, ele costuma ser ágil e brincalhão, mas a raça é polêmica: algumas associações de criadores não a reconhecem por causa de preocupações com a saúde dos gatos.'
    },
    {
        id: 'scottish-fold',
        img: 'img/img-gatos/Scottish-fold.jpg',
        titulo: 'Scottish Fold',
        curiosidade: 'Todos os filhotes scottish fold nascem com as orelhas retas. A dobrinha aparece por volta da 3ª ou 4ª semana de vida, por causa de uma mutação genética.'
    },

    // ----- Plantas -----
    {
        id: 'fraxinela',
        img: 'img/img-plantas/Dictamnus_albus.jpg',
        titulo: 'Fraxinela',
        curiosidade: 'A fraxinela (Dictamnus albus) libera óleos voláteis que, em dias muito quentes e parados, podem se inflamar num clarão rápido, sem queimar a planta. Por isso, em inglês, ela é chamada de “burning bush” (arbusto em chamas).'
    },
    {
        id: 'drosera',
        img: 'img/img-plantas/Drosera.jpg',
        titulo: 'Drósera',
        curiosidade: 'As gotinhas brilhantes nas pontas dos pelos da drósera são uma cola natural que prende insetos. Depois, os pelos se curvam devagar sobre a presa, e a planta a digere para obter nutrientes que o solo pobre não oferece.'
    },
    {
        id: 'ginkgo',
        img: 'img/img-plantas/Ginkgo-biloba.jpg',
        titulo: 'Ginkgo biloba',
        curiosidade: 'É chamado de “fóssil vivo”: sua linhagem existe há mais de 200 milhões de anos, e ele é a única espécie que sobrevive do seu grupo. Suas folhas em forma de leque ficam douradas no outono.'
    },
    {
        id: 'girassol',
        img: 'img/img-plantas/Girassoljpg.jpg',
        titulo: 'Girassol',
        curiosidade: 'Quando jovens, os girassóis acompanham o sol ao longo do dia, virando de leste a oeste. Depois de adultos, eles param e ficam voltados para o leste.'
    },
    {
        id: 'curare',
        img: 'img/img-plantas/Planta_de_Curare.jpg',
        titulo: 'Planta de curare',
        curiosidade: 'O curare é um veneno extraído de plantas da Amazônia, usado há séculos por povos indígenas em dardos de caça. Ele bloqueia o sinal entre os nervos e os músculos, e uma substância derivada dele já foi usada em cirurgias para relaxar a musculatura dos pacientes.'
    },
    {
        id: 'stevia',
        img: 'img/img-plantas/Stevia.jpg',
        titulo: 'Stevia',
        curiosidade: 'Os povos guaranis, da região entre o Brasil e o Paraguai, já usavam a estévia para adoçar bebidas muito antes de ela virar adoçante de mercado. Seus compostos doces chegam a ser de 200 a 300 vezes mais doces que o açúcar.'
    },
    {
        id: 'margarida',
        img: 'img/img-plantas/margarida-branca.jpg',
        foco: '30% 50%',
        titulo: 'Margarida',
        curiosidade: 'O que parece uma única flor é, na verdade, um conjunto de dezenas de flores minúsculas: cada “pétala” branca é uma flor, e o miolo amarelo é formado por muitas outras, bem pequenas, agrupadas no centro.'
    }
];

const NIVEIS = {
    facil: { pares: 6, tempo: 50, colunas: 4 },
    medio: { pares: 8, tempo: 55, colunas: 4 },
    dificil: { pares: 10, tempo: 70, colunas: 4 }
};

const DURACAO_CURIOSIDADE = 5;