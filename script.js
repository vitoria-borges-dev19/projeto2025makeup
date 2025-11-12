// --- SCRIPT DO MINI JOGO ---
const questions = [
  {
    question: "Qual é o seu look favorito para o dia a dia?",
    answers: {
      natural: "Rosto limpo e hidratado",
      glam: "Base, cílios e iluminador",
      artistico: "Cores e delineados criativos"
    }
  },
  {
    question: "Como você se sente ao usar batom vermelho?",
    answers: {
      glam: "Poderosa!",
      natural: "Um pouco demais pra mim",
      romantico: "Amo, mas só em ocasiões especiais"
    }
  },
  {
    question: "Qual é o seu estilo de roupa favorito?",
    answers: {
      natural: "Casual e confortável",
      glam: "Chique e moderno",
      romantico: "Suave e delicado"
    }
  }
];

let current = 0;
let scores = { natural: 0, glam: 0, romantico: 0, artistico: 0 };

function showQuestion() {
  const q = questions[current];
  const quizDiv = document.getElementById('quiz');
  quizDiv.innerHTML = `
    <div class="question">${q.question}</div>
    ${Object.entries(q.answers).map(([style, text]) => `
      <button class="quiz-btn" onclick="selectAnswer('${style}')">${text}</button>
    `).join('')}
  `;
}

function selectAnswer(style) {
  scores[style]++;
  nextQuestion();
}

function nextQuestion() {
  if (current < questions.length - 1) {
    current++;
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  const resultKey = Object.keys(scores).reduce((a, b) => scores[a] > scores[b] ? a : b);
  const resultText = {
    natural: "🌿 Seu estilo é Natural! Você prefere beleza leve e autêntica.",
    glam: "💄 Seu estilo é Glam! Você ama brilho, poder e destaque.",
    romantico: "🌸 Seu estilo é Romântico! Delicadeza e harmonia são sua marca.",
    artistico: "🎨 Seu estilo é Artístico! Você adora ousar e criar visuais únicos."
  };
  document.getElementById('quiz').innerHTML = "";
  document.getElementById('result').innerText = resultText[resultKey];
}

// Inicia o quiz assim que a página carrega
document.addEventListener("DOMContentLoaded", showQuestion);
