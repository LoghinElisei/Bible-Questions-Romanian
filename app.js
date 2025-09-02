const questions = [
    {
        question: "Cate animale din fiecare specie a luat Noe pe arca?",
        options: ["3", "2", "1", "7"],
        correctAnswer: 1 ,
        
    },
    {
        question: "Unde s-a nascut Domnul Isus?",
        options: ["Nazareet", "Ierusalim", "Betleem", "Egipt"],
        correctAnswer: 2
    },
    {
        question: "Ce inseamna Emanuel ?",
        options: ["Dumnezeu a fost cu noi", "Mantuitor", "Salvator", "Dumnezeu este cu noi"],
        correctAnswer: 3
    },
    {
        question: "In cat timp a creeat Dumnezeu pamantul si toate vietuitoarele ?",
        options: ["7", "6", "3", " 5"],
        correctAnswer: 1

    },
    {
        question: "A fost Petru insurat ?",
        options: ["Da", "Nu", "Nu se stie", "Posibil"],
        correctAnswer: 0
    },
    {
        question: "Cine l-a vandut pe Domnul Isus?",
        options: ["Petru", "Ioan", "Iuda", "Pavel"],
        correctAnswer: 2 
    },
    {
        question: "Cine s-a lepadat de 3 ori de Hristos ?",
        options: ["Iacov", "Maria", "Iuda", "Petru"],
        correctAnswer: 3
    },
    {
        question: "Cate legi au fost scrise pe tablele legii?",
        options: ["5", "7", "10", "9"],
        correctAnswer: 2
    },
    {
        question: "La ce varsta s-a botezat Domnul Isus ?",
        options: ["30", "15", "45", "2"],
        correctAnswer: 0
    },
    {
        question: "Cine a zis : \"Eu sunt calea , adevarul si viata ?\"",
        options: ["Pavel", "Petru", "Ioan", "Domnul Isus"],
        correctAnswer: 3
    },
    // Add more questions here
];

let currentQuestionIndex = 0;
let score = 0;

function loadQuestion() {
    const questionData = questions[currentQuestionIndex];
    document.getElementById('question').textContent = questionData.question;

    document.getElementById('question-number').textContent = `Intrebarea ${currentQuestionIndex + 1} / 10`;

    const optionsContainer = document.getElementById('options');
    optionsContainer.innerHTML = ''; // Clear previous options

    questionData.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.textContent = option;
        button.classList.add('option');
        button.addEventListener('click', () => selectAnswer(index));
        optionsContainer.appendChild(button);
    });

    document.getElementById('feedback').textContent = '';
    document.getElementById('next-btn').style.display = 'none';

    const questionImage = document.getElementById('question-image');
    if (questionData.image) {
        questionImage.src = questionData.image;
        questionImage.style.display = 'block';
    } else {
        questionImage.style.display = 'none';
    }
}

function selectAnswer(selectedIndex) {
    const questionData = questions[currentQuestionIndex];
    const isCorrect = selectedIndex === questionData.correctAnswer;
    const feedback = document.getElementById('feedback');

    if (isCorrect) {
        feedback.textContent = 'Corect!';
        feedback.style.color = 'green';
        score++;
    } else {
        feedback.textContent = `Incorect! Răspunsul corect este ${questionData.options[questionData.correctAnswer]}.`;
        feedback.style.color = 'red';
    }

    document.querySelectorAll('.option').forEach( (btn,index) => {
        btn.disabled = true;  //for prevent further clicks
        
        /*if (btn.textContent === questionData.options[questionData.correctAnswer]) {
            btn.style.backgroundColor = '#28a745'; // Highlight correct answer
        }
        */
        if (index === questionData.correctAnswer) {
            btn.style.backgroundColor = '#28a745'; // Green
        }

        // Highlight the selected incorrect answer in red
        if (index === selectedIndex && !isCorrect) {
            btn.style.backgroundColor = '#dc3545'; // Red
        }
    });

    document.getElementById('next-btn').style.display = 'inline-block';
}

document.getElementById('next-btn').addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        showResults();
    }
});

function showResults() {
    if(score > 4)
    document.getElementById('question').textContent = `Felicitari !  Ai scorul : ${score} din ${questions.length}.`;
    else
    {
        document.getElementById('question').textContent = `Se poate si mai bine de atât !  Ai scorul : ${score} din ${questions.length}.`;
    }
    document.getElementById('options').innerHTML = '';
    document.getElementById('feedback').textContent = '';
    document.getElementById('next-btn').style.display = 'none';
}

loadQuestion(); // Load the first question

