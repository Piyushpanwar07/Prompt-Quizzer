
const quizQuestions = [
    {
        question: "Which is the largest ocean in the world?",
        answer: "pacific ocean"
    },
    {
        question: "What is the chemical symbol of Gold?",
        answer: "au"
    },
    {
        question: "Who invented the World Wide Web?",
        answer: "tim berners-lee"
    },
    {
        question: "Which country is known as the Land of the Rising Sun?",
        answer: "japan"
    },
    {
        question: "What is the square root of 144?",
        answer: "12"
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
