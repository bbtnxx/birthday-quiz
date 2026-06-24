const confetti = new ConfettiManager();

let currentQuestion = 0;
let score = 0;
let playerName = '';
let answered = false;

const screens = {
    landing: document.getElementById('landing'),
    quiz: document.getElementById('quiz'),
    results: document.getElementById('results')
};

const elements = {
    playerName: document.getElementById('player-name'),
    startBtn: document.getElementById('start-btn'),
    questionNumber: document.getElementById('question-number'),
    scoreDisplay: document.getElementById('score-display'),
    progressFill: document.getElementById('progress-fill'),
    questionCard: document.getElementById('question-card'),
    questionText: document.getElementById('question-text'),
    options: document.getElementById('options'),
    feedback: document.getElementById('feedback'),
    feedbackIcon: document.getElementById('feedback-icon'),
    feedbackText: document.getElementById('feedback-text'),
    nextBtn: document.getElementById('next-btn'),
    resultsEmoji: document.getElementById('results-emoji'),
    resultsTitle: document.getElementById('results-title'),
    resultsScore: document.getElementById('results-score'),
    resultsMessage: document.getElementById('results-message'),
    resultsBarFill: document.getElementById('results-bar-fill'),
    restartBtn: document.getElementById('restart-btn')
};

elements.playerName.addEventListener('input', () => {
    elements.startBtn.disabled = elements.playerName.value.trim() === '';
});

elements.playerName.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && elements.playerName.value.trim()) {
        startQuiz();
    }
});

elements.startBtn.addEventListener('click', startQuiz);
elements.nextBtn.addEventListener('click', nextQuestion);
elements.restartBtn.addEventListener('click', restartQuiz);

function showScreen(name) {
    Object.values(screens).forEach(s => s.classList.remove('active'));
    screens[name].classList.add('active');
}

function startQuiz() {
    playerName = elements.playerName.value.trim();
    if (!playerName) return;

    currentQuestion = 0;
    score = 0;
    answered = false;

    showScreen('quiz');
    loadQuestion();
}

function loadQuestion() {
    answered = false;
    const q = quizQuestions[currentQuestion];
    const total = quizQuestions.length;

    elements.questionNumber.textContent = `${currentQuestion + 1}/${total}`;
    elements.scoreDisplay.textContent = `Score: ${score}`;
    elements.progressFill.style.width = `${((currentQuestion) / total) * 100}%`;

    elements.questionText.textContent = q.question;
    elements.options.innerHTML = '';
    elements.feedback.classList.add('hidden');

    const letters = ['A', 'B', 'C', 'D'];
    q.options.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerHTML = `<span class="option-letter">${letters[i]}</span><span>${opt}</span>`;
        btn.addEventListener('click', () => selectAnswer(i));
        elements.options.appendChild(btn);
    });

    elements.questionCard.style.animation = 'none';
    elements.questionCard.offsetHeight;
    elements.questionCard.style.animation = 'slideIn 0.4s ease';
}

function selectAnswer(index) {
    if (answered) return;
    answered = true;

    const q = quizQuestions[currentQuestion];
    const buttons = elements.options.querySelectorAll('.option-btn');
    const isCorrect = index === q.correct;

    buttons.forEach(btn => btn.disabled = true);

    buttons[q.correct].classList.add('correct');

    if (isCorrect) {
        score++;
        elements.scoreDisplay.textContent = `Score: ${score}`;

        const randomSuccess = successMessages[Math.floor(Math.random() * successMessages.length)];
        elements.feedbackIcon.textContent = '🎉';
        elements.feedbackText.textContent = q.successMsg || randomSuccess;
        elements.feedback.className = 'feedback success';

        confetti.burst(window.innerWidth / 2, window.innerHeight / 2, 40);
    } else {
        buttons[index].classList.add('wrong');

        const randomFail = failMessages[Math.floor(Math.random() * failMessages.length)];
        elements.feedbackIcon.textContent = '💀';
        elements.feedbackText.textContent = q.failMsg || randomFail;
        elements.feedback.className = 'feedback error';
    }

    if (currentQuestion === quizQuestions.length - 1) {
        elements.nextBtn.textContent = 'See Results';
    } else {
        elements.nextBtn.textContent = 'Next Question';
    }
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion >= quizQuestions.length) {
        showResults();
    } else {
        loadQuestion();
    }
}

function showResults() {
    showScreen('results');

    const total = quizQuestions.length;
    const pct = Math.round((score / total) * 100);

    elements.resultsScore.textContent = `${score} / ${total}`;

    let emoji, title, message, barColor;

    if (pct === 100) {
        emoji = '👑';
        title = `${playerName}, you're my soulmate!`;
        message = "Perfect score! You either know me better than I know myself, or you're secretly me from a parallel universe. Either way, you get all the cake.";
        barColor = 'linear-gradient(90deg, #10b981, #34d399)';
        confetti.bigCelebration();
    } else if (pct >= 80) {
        emoji = '🏆';
        title = `${playerName}, we're basically besties!`;
        message = "Almost perfect! You actually pay attention when I talk. That's rare and I appreciate you. Extra cake for you.";
        barColor = 'linear-gradient(90deg, #10b981, #a78bfa)';
        confetti.rain(3000);
    } else if (pct >= 60) {
        emoji = '😎';
        title = `Not bad, ${playerName}!`;
        message = "You know me decently well! We're solidly in 'real friend' territory. You've earned a normal-sized slice of cake.";
        barColor = 'linear-gradient(90deg, #3b82f6, #a78bfa)';
        confetti.burst(window.innerWidth / 2, window.innerHeight / 2, 30);
    } else if (pct >= 40) {
        emoji = '🤨';
        title = `Hmm, ${playerName}...`;
        message = "You know some things about me, but let's be honest — half of those were lucky guesses. Small slice of cake for you. Very small.";
        barColor = 'linear-gradient(90deg, #f59e0b, #ef4444)';
    } else if (pct >= 20) {
        emoji = '😬';
        title = `${playerName}, do we even know each other?`;
        message = "This is concerning. We've spent time together and THIS is what you know? I'm going to need a moment. No cake.";
        barColor = 'linear-gradient(90deg, #ef4444, #dc2626)';
    } else {
        emoji = '💀';
        title = `${playerName}... who even invited you?`;
        message = "Zero to almost zero correct. I'm not mad, I'm just... actually, no, I'm mad. You owe ME a birthday present for this performance.";
        barColor = 'linear-gradient(90deg, #6b7280, #374151)';
    }

    elements.resultsEmoji.textContent = emoji;
    elements.resultsTitle.textContent = title;
    elements.resultsMessage.textContent = message;
    elements.resultsBarFill.style.background = barColor;

    setTimeout(() => {
        elements.resultsBarFill.style.width = `${pct}%`;
    }, 300);
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    answered = false;
    showScreen('landing');
    elements.playerName.value = '';
    elements.startBtn.disabled = true;
    elements.resultsBarFill.style.width = '0%';
}
