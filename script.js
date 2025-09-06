const questions = [
    {
        question: "Що потрібно зробити при повітряній тривозі?",
        options: [
            "Вийти на балкон подивитися",
            "Залишитися вдома",
            "Йти в укриття",
            "Зателефонувати друзям"
        ],
        answer: 2
    },
    {
        question: "Що повинно бути в тривожній валізі?",
        options: [
            "Документи, вода, аптечка",
            "Іграшки та книги",
            "Косметика",
            "Колекційні речі"
        ],
        answer: 0
    },
    {
        question: "Що заборонено публікувати під час обстрілів?",
        options: [
            "Старі фото без геолокації",
            "Меми без адрес",
            "Точні місця прильотів",
            "Слова підтримки"
        ],
        answer: 2
    },
    {
        question: "Що робити в першу чергу при сильній кровотечі з кінцівки?",
        options: [
            "Накласти джгут вище рани",
            "Дати потерпілому воду",
            "Почекати приїзду швидкої",
            "Зняти взуття"
        ],
        answer: 0
    },
    {
        question: "Як правильно перевірити свідомість постраждалого?",
        options: [
            "Струсити за плечі та голосно звернутися",
            "Одразу дати ліки",
            "Полити водою",
            "Зробити штучне дихання"
        ],
        answer: 0
    },
    {
        question: "Коли можна знімати турнікет після накладання?",
        options: [
            "Одразу після зупинки кровотечі",
            "Лише в медзакладі або за наказом медиків",
            "Через 10 хвилин",
            "Коли потерпілий попросить"
        ],
        answer: 1
    },
    {
        question: "Який найбезпечніший спосіб евакуації пораненого з-під обстрілу?",
        options: [
            "Повзком, використовуючи укриття",
            "Бігти у повний зріст",
            "Стоячи й підтримуючи потерпілого",
            "Чекати поки обстріл закінчиться, навіть якщо кровотеча сильна"
        ],
        answer: 0
    },
    {
        question: "Що робити, якщо у постраждалого підозра на перелом?",
        options: [
            "Знерухомити кінцівку (шина/імпровізована фіксація)",
            "Спробувати вправити кістку",
            "Продовжити рухатися без допомоги",
            "Дати більше води"
        ],
        answer: 0
    }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const resultEl = document.getElementById("result");

function loadQuestion() {
    const q = questions[currentQuestion];
    questionEl.textContent = q.question;
    optionsEl.innerHTML = "";

    q.options.forEach((opt, i) => {
        const btn = document.createElement("button");
        btn.textContent = opt;
        btn.classList.add("option");
        btn.onclick = () => selectAnswer(btn, i);
        optionsEl.appendChild(btn);
    });
    nextBtn.disabled = true;
}

function selectAnswer(button, index) {
    const q = questions[currentQuestion];
    const buttons = document.querySelectorAll(".option");

    buttons.forEach(b => b.disabled = true);

    if (index === q.answer) {
        button.classList.add("correct");
        score++;
    } else {
        button.classList.add("wrong");
        buttons[q.answer].classList.add("correct");
    }
    nextBtn.disabled = false;
}

nextBtn.onclick = () => {
    currentQuestion++;
    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
};

function showResult() {
    document.getElementById("quiz-container").classList.add("hidden");
    resultEl.classList.remove("hidden");
    resultEl.innerHTML = `<h2>Ваш результат: ${score} з ${questions.length}</h2>`;
}

loadQuestion();