const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
  {
    enunciado:"Uma grande produtora de filmes descobre que pode gerar roteiros, trilhas sonoras e cenas inteiras usando IA por uma fração do custo tradicional. Como o setor deveria seguir?",
    alternativas: [
            {
                texto: "usando a IA livremente para baratear produções e democratizar o cinema para criadores sem orçamento",
                afirmacao: "afirmação"
            },
            {
                texto: "Proteger a expressão humana, criando selos e cotas obrigatórias que valorizem e financiem obras feitas exclusivamente por artistas humanos",
                afirmacao: "afirmação"
            }
        ]
  },
  {
    enunciado:"Com a descoberta desta tecnologia, chamada Inteligência Artificial (IA). Você é a pessoa responsável pelo departamento de inovação de um grande estúdio de cinema. Na semana passada, sua equipe apresentou um projeto, uma inteligência artificial capaz de escrever roteiros envolventes, compor trilhas sonoras emocionantes e gerar cenas fotorrealistas em questão de horas — tudo por 1% do custo de uma produção tradicional.",
    alternativas: [
            {
                texto: "Aprovar a produção 100% com IA. Você lança o primeiro blockbuster totalmente sintético, apostando na redução de custos, na velocidade e na democratização de novas histórias.",
                afirmacao: "afirmação"
            },
            {
                texto: "Rejeitar o uso criativo da IA. Você decide usar a tecnologia apenas para tarefas técnicas (como edição e limpeza de áudio), mantendo roteiristas, atores e músicos humanos no controle total da obra.",
                afirmacao: "afirmação"
            }
        ]
    },
    {
        enunciado: "Como cada pessoa agora assiste a filmes e interage com personagens hiper-realistas feitos sob medida para seus desejos mais profundos, milhões de usuários passam 14 horas por dia conectados, abandonando empregos, estudos e relacionamentos reais. O 'vício em realidade sintética' vira uma crise de saúde pública. O que você faz diante dessa crise social?",
        alternativas: [
            {
                texto: "Implementar travas de segurança e bem-estar. Você aceita limitar o tempo de uso diário da plataforma, proíbe a criação de personagens que simulem afeto romântico e destina parte dos lucros bilionários do estúdio para programas de saúde mental e requalificação profissional.",
                afirmacao: "afirmação"
            },
            {
                texto: "Defender a liberdade total do usuário. Você argumenta que o entretenimento não é responsável pelas escolhas individuais das pessoas, recusa qualquer limite no algoritmo e lança óculos de imersão total para tornar a experiência ainda mais realista.",
                afirmacao: "afirmação"
            }
        ]
    },
    {
        enunciado: "Assim que saiu da escola você se depara com uma nova tecnologia, um chat que consegue responder todas as dúvidas que uma pessoa pode ter, ele também gera imagens e áudios hiper-realistas. Qual o primeiro pensamento?",
        alternativas: [
            {
                texto: "Isso é assustador!",
                afirmacao: "afirmação"
            },
            {
                texto: "Isso é maravilhoso!",
                afirmacao: "afirmação"
            }
        ]
    },
    {
        enunciado: "Assim que saiu da escola você se depara com uma nova tecnologia, um chat que consegue responder todas as dúvidas que uma pessoa pode ter, ele também gera imagens e áudios hiper-realistas. Qual o primeiro pensamento?",
        alternativas: [
            {
                texto: "Isso é assustador!",
                afirmacao: "afirmação"
            },
            {
                texto: "Isso é maravilhoso!",
                afirmacao: "afirmação"
            }
        ]
    },
];

let atual = 0;
let perguntaAtual;

function mostraPergunta() {
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
}

mostraPergunta()
