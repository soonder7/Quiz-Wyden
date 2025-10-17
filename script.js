const questions = [
    {
        question: "Qual tag é usada para criar um parágrafo?",
        answers: [
            { id: 1, text: "<p>", correct: true },
            { id: 2, text: "<h1>", correct: false },
            { id: 3, text: "<b>", correct: false },
            { id: 4, text: "<div>", correct: false },
            { id: 5, text: "<span>", correct: false }
        ]
    },
    {
        question: "O que significa a sigla HTML?",
        answers: [
            { id: 1, text: "Hyper Text Markup Language", correct: true },
            { id: 2, text: "High Text Machine Language", correct: false },
            { id: 3, text: "Hyperlinks and Text Markup Language", correct: false },
            { id: 4, text: "Home Tool Markup Language", correct: false },
            { id: 5, text: "Hyper Transfer Markup Language", correct: false }
        ]
    },
    {
        question: "Qual propriedade CSS é usada para alterar a cor do texto?",
        answers: [
            { id: 1, text: "color", correct: true },
            { id: 2, text: "text-color", correct: false },
            { id: 3, text: "font-color", correct: false },
            { id: 4, text: "text-style", correct: false },
            { id: 5, text: "background-color", correct: false }
        ]
    },
    {
        question: "Como você declara uma variável em JavaScript?",
        answers: [
            { id: 1, text: "let nome = 'João'", correct: true },
            { id: 2, text: "variable nome = 'João'", correct: false },
            { id: 3, text: "var: nome = 'João'", correct: false },
            { id: 4, text: "dim nome = 'João'", correct: false },
            { id: 5, text: "string nome = 'João'", correct: false }
        ]
    },
    {
        question: "Qual tag HTML é usada para criar um link?",
        answers: [
            { id: 1, text: "<a>", correct: true },
            { id: 2, text: "<link>", correct: false },
            { id: 3, text: "<href>", correct: false },
            { id: 4, text: "<url>", correct: false },
            { id: 5, text: "<nav>", correct: false }
        ]
    },
    {
        question: "Qual propriedade CSS define o espaçamento interno de um elemento?",
        answers: [
            { id: 1, text: "padding", correct: true },
            { id: 2, text: "margin", correct: false },
            { id: 3, text: "spacing", correct: false },
            { id: 4, text: "border", correct: false },
            { id: 5, text: "gap", correct: false }
        ]
    },
    {
        question: "Qual método JavaScript é usado para exibir uma mensagem de alerta?",
        answers: [
            { id: 1, text: "alert()", correct: true },
            { id: 2, text: "message()", correct: false },
            { id: 3, text: "prompt()", correct: false },
            { id: 4, text: "display()", correct: false },
            { id: 5, text: "show()", correct: false }
        ]
    },
    {
        question: "Qual tag é usada para inserir uma imagem?",
        answers: [
            { id: 1, text: "<img>", correct: true },
            { id: 2, text: "<image>", correct: false },
            { id: 3, text: "<pic>", correct: false },
            { id: 4, text: "<src>", correct: false },
            { id: 5, text: "<photo>", correct: false }
        ]
    },
    {
        question: "Como você cria um comentário em CSS?",
        answers: [
            { id: 1, text: "/* comentário */", correct: true },
            { id: 2, text: "// comentário", correct: false },
            { id: 3, text: "<!-- comentário -->", correct: false },
            { id: 4, text: "# comentário", correct: false },
            { id: 5, text: "-- comentário", correct: false }
        ]
    },
    {
        question: "Qual operador JavaScript é usado para comparação estrita (valor e tipo)?",
        answers: [
            { id: 1, text: "===", correct: true },
            { id: 2, text: "==", correct: false },
            { id: 3, text: "=", correct: false },
            { id: 4, text: "!=", correct: false },
            { id: 5, text: "!==", correct: false }
        ]
    },
    {
        question: "Qual é a tag correta para o maior título em HTML?",
        answers: [
            { id: 1, text: "<h1>", correct: true },
            { id: 2, text: "<heading>", correct: false },
            { id: 3, text: "<h6>", correct: false },
            { id: 4, text: "<title>", correct: false },
            { id: 5, text: "<header>", correct: false }
        ]
    },
    {
        question: "Qual propriedade CSS é usada para alterar a fonte do texto?",
        answers: [
            { id: 1, text: "font-family", correct: true },
            { id: 2, text: "text-font", correct: false },
            { id: 3, text: "font-style", correct: false },
            { id: 4, text: "typeface", correct: false },
            { id: 5, text: "font-type", correct: false }
        ]
    },
    {
        question: "Como você seleciona um elemento com id 'teste' em JavaScript?",
        answers: [
            { id: 1, text: "document.getElementById('teste')", correct: true },
            { id: 2, text: "document.getElement('teste')", correct: false },
            { id: 3, text: "document.querySelector('#teste')", correct: false },
            { id: 4, text: "document.selectById('teste')", correct: false },
            { id: 5, text: "document.findId('teste')", correct: false }
        ]
    },
    {
        question: "Qual tag HTML define uma lista não ordenada?",
        answers: [
            { id: 1, text: "<ul>", correct: true },
            { id: 2, text: "<ol>", correct: false },
            { id: 3, text: "<list>", correct: false },
            { id: 4, text: "<li>", correct: false },
            { id: 5, text: "<dl>", correct: false }
        ]
    },
    {
        question: "Qual evento JavaScript é disparado quando um botão é clicado?",
        answers: [
            { id: 1, text: "onclick", correct: true },
            { id: 2, text: "onpress", correct: false },
            { id: 3, text: "onbutton", correct: false },
            { id: 4, text: "ontouch", correct: false },
            { id: 5, text: "onhover", correct: false }
        ]
    }
];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;
let userName = "";

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("proxima-btn");
const counterEl = document.getElementById("counter");

function startQuiz() {
    const input = document.getElementById("username");
    userName = input.value.trim();
    
    if (userName === "") {
        alert("Por favor, digite seu nome!");
        return;
    }

    document.getElementById("user-input").style.display = "none";
    document.getElementById("quiz").classList.add("active");
    showQuestion();
}

function showQuestion() {
    const q = questions[currentQuestion];
    questionEl.textContent = q.question;
    counterEl.textContent = `Pergunta ${currentQuestion + 1} de ${questions.length}`;

    answersEl.innerHTML = "";
    nextBtn.style.display = "none";
    selectedAnswer = null;

    q.answers.forEach(answer => {
        const btn = document.createElement("button");
        btn.textContent = answer.text;
        btn.classList.add("botao");

        btn.onclick = () => {
            selectedAnswer = answer;
            const allButtons = answersEl.querySelectorAll("button");
            allButtons.forEach(b => b.classList.remove("selected"));
            btn.classList.add("selected");
            nextBtn.style.display = "block";
        }

        answersEl.appendChild(btn);
    });
}

nextBtn.onclick = () => {
    if (selectedAnswer && selectedAnswer.correct) {
        score++;
    }

    currentQuestion++;
    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById("quiz").classList.remove("active");
    document.getElementById("result-container").classList.add("active");

    const total = questions.length;
    const erros = total - score;
    const percentual = ((score / total) * 100).toFixed(1);

    document.getElementById("result-username").textContent = userName;
    document.getElementById("acertos").textContent = score;
    document.getElementById("erros").textContent = erros;
    document.getElementById("percentual").textContent = percentual + "%";

    const messageEl = document.getElementById("performance-message");
    if (percentual >= 80) {
        messageEl.textContent = "Excelente!";
        messageEl.className = "performance-message excelente";
    } else if (percentual >= 50) {
        messageEl.textContent = "Bom desempenho";
        messageEl.className = "performance-message bom";
    } else {
        messageEl.textContent = "Precisa melhorar";
        messageEl.className = "performance-message melhorar";
    }

    createChart(score, erros);
}

function createChart(acertos, erros) {
    const ctx = document.getElementById('resultChart').getContext('2d');
    new Chart(ctx, {
        type: 'pie',
        data: {
            labels: ['Acertos', 'Erros'],
            datasets: [{
                data: [acertos, erros],
                backgroundColor: ['#4caf50', '#f44336']
            }]
        },
        options: {
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    document.getElementById("result-container").classList.remove("active");
    document.getElementById("quiz").classList.add("active");
    const chartContainer = document.getElementById("resultChart").getContext('2d');
    chartContainer.clearRect(0, 0, chartContainer.canvas.width, chartContainer.canvas.height);
    showQuestion();
}
