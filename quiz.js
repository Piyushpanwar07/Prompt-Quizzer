const quizQuestions = [
    {
        question: "What is the capital of France?",
        answer: "paris"
    },
    {
        question: "Which planet is known as the Red Planet?",
        answer: "mars"
    },
    {
        question: "What is 5 + 7?",
        answer: "12"
    },
    {
        question: "Who is known as the Father of Computers?",
        answer: "charles babbage"
    },
    {
        question: "Which language is used to add interactivity to web pages?",
        answer: "javascript"
    }
];

function runQuiz() {
    let score = 0;

    for (let i = 0; i < quizQuestions.length; i++) {
        const userInput = prompt(
            `Question ${i + 1} of ${quizQuestions.length}\n\n${quizQuestions[i].question}`
        );

        const userAnswer = userInput === null
            ? ""
            : userInput.toLowerCase().trim();

        const correctAnswer = quizQuestions[i].answer.toLowerCase().trim();

        if (userAnswer === correctAnswer) {
            score++;
            alert("Correct! Well done.");
        } else {
            alert(
                `Incorrect!\nThe correct answer is: ${quizQuestions[i].answer}`
            );
        }
    }

    let resultMessage = `Quiz Over!\nYour final score is ${score} out of ${quizQuestions.length}.`;

    if (score === quizQuestions.length) {
        resultMessage += "\nExcellent work! You got every answer correct.";
    } else if (score >= Math.ceil(quizQuestions.length / 2)) {
        resultMessage += "\nGood effort! Keep practising.";
    } else {
        resultMessage += "\nKeep learning and try again!";
    }

    alert(resultMessage);
}

runQuiz();
