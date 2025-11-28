// Caches references to DOM elements to avoid repeated lookups.
const domElements = {
    questionContainer: document.getElementById('question-container'),
    question: document.getElementById('question'),
    answerButtons: document.getElementById('answer-buttons'),
    startButton: document.getElementById('start-btn'),
    nextButton: document.getElementById('next-btn'),
    scoreContainer: document.getElementById('score-container'),
    scoreDisplay: document.getElementById('right-answers'),
    difficultySelection: document.querySelector('.difficulty-selection'),
    easyRadio: document.getElementById('easy'),
    hardRadio: document.getElementById('hard'),
    restartButton: document.getElementById('restart-btn'), // Added restart button
    awardDisplay: document.getElementById('award-display')
};

// Holds the state of the quiz.
let state = {
    shuffledQuestions: [],
    currentQuestionIndex: 0,
    score: 0,
    currentQuestionSet: [], // Added to hold either easy or hard questions
    isHardMode: false // New: Track difficulty mode
};

// --- Event Listeners ---

domElements.startButton.addEventListener('click', startGame);
domElements.nextButton.addEventListener('click', () => {
    state.currentQuestionIndex++;
    setNextQuestion();
});
domElements.restartButton.addEventListener('click', restartGame); // Event listener for restart button

// --- Core Functions ---

/**
 * Starts the quiz.
 * Hides the start button, shuffles the questions, resets the state,
 * and shows the first question.
 */
function startGame() {
    domElements.startButton.classList.add('hide');
    domElements.difficultySelection.classList.add('hide'); // Hide difficulty selection
    domElements.questionContainer.classList.remove('hide');
    domElements.startButton.innerText = "Start"; // Reset start button text
    domElements.scoreContainer.classList.remove('hide'); // Show score container
    domElements.restartButton.classList.add('hide'); // Hide restart button on start

    // Determine which question set to use
    if (domElements.hardRadio.checked) {
        state.currentQuestionSet = hardQuestions;
        state.isHardMode = true;
    } else {
        state.currentQuestionSet = questions;
        state.isHardMode = false;
    }
    
    state.shuffledQuestions = state.currentQuestionSet.sort(() => Math.random() - 0.5);
    state.currentQuestionIndex = 0;
    state.score = 0;
    updateScoreDisplay();
    domElements.awardDisplay.classList.add('hide'); // Hide award display on start
    domElements.awardDisplay.innerText = ''; // Clear any previous award

    setNextQuestion();
}

/**
 * Restarts the quiz, showing the difficulty selection and start button.
 */
function restartGame() {
    clearStatusClass(document.body);
    domElements.questionContainer.classList.add('hide');
    domElements.nextButton.classList.add('hide');
    domElements.startButton.classList.remove('hide');
    domElements.startButton.innerText = "Start";
    domElements.difficultySelection.classList.remove('hide'); // Show difficulty selection
    domElements.scoreContainer.classList.add('hide'); // Hide score container
    domElements.awardDisplay.classList.add('hide'); // Hide award display
    domElements.awardDisplay.innerText = ''; // Clear any previous award
    domElements.restartButton.classList.add('hide'); // Hide restart button
    state.score = 0;
    updateScoreDisplay();
    // Clear answer buttons from previous quiz
    while (domElements.answerButtons.firstChild) {
        domElements.answerButtons.removeChild(domElements.answerButtons.firstChild);
    }
}


/**
 * Sets up the next question.
 * Resets the state of the answer buttons and shows the new question.
 */
function setNextQuestion() {
    resetState();
    showQuestion(state.shuffledQuestions[state.currentQuestionIndex]);
}

// List of keywords to highlight
const keywordsToHighlight = [
    'JavaScript', 'Python', 'React', 'Django', 'HTML', 'CSS', 'API', 'webpack',
    'useState', 'useEffect', 'hoisting', 'closure', 'recursion', 'event delegation',
    'Virtual DOM', 'localStorage', 'primitive data type', 'asynchronous programming',
    'Big O notation', 'callback function', 'polyfill', '4', '3', '7', '8', '2', '22',
    '12', '56', 'null', 'object', 'undefined', 'boolean', 'string', 'number', 'script',
    'style', 'css', 'link', 'program', 'function', 'variable', 'operator', 'value',
    'this', 'scope', 'main thread', 'sequential', 'sequential', 'loop', 'DOM', 'element',
    'module bundler', 'testing framework', 'package manager', 'time complexity',
    'binary search tree', 'O(n)', 'O(log n)', 'O(n log n)', 'O(1)', 'bug', 'error', 'bug',
    'browser', 'server', 'application'
];

/**
 * Helper function to highlight keywords in a given text.
 * @param {string} text - The original text.
 * @returns {string} - The text with keywords wrapped in highlight spans.
 */
function highlightKeywords(text) {
    let highlightedText = text;
    keywordsToHighlight.forEach(keyword => {
        // Use a regular expression with word boundaries to match whole words
        const regex = new RegExp(`\\b${keyword}\\b`, 'gi'); // Corrected: escaped backslashes
        highlightedText = highlightedText.replace(regex, `<span class="highlight">${keyword}</span>`);
    });
    return highlightedText;
}

/**
 * Displays a question and its answers.
 * Creates a button for each answer and attaches a click listener.
 * @param {object} question - The question object to display.
 */
function showQuestion(question) {
    domElements.question.innerHTML = highlightKeywords(question.question); // Use innerHTML and highlight
    question.answers.forEach(answer => {
        const button = document.createElement('button');
        button.innerText = answer.text;
        button.classList.add('btn');
        if (answer.correct) {
            button.dataset.correct = true;
        }
        button.addEventListener('click', selectAnswer);
        domElements.answerButtons.appendChild(button);
    });
}

/**
 * Handles the user's answer selection.
 * @param {Event} e - The click event from the answer button.
 */
function selectAnswer(e) {
    const selectedButton = e.target;
    const isCorrect = selectedButton.dataset.correct === 'true';

    // Update score if correct
    if (isCorrect) {
        state.score++;
        updateScoreDisplay();
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
        });
    } else {
        // Apply wrong answer effect
        domElements.questionContainer.classList.add('wrong-answer-effect');
        setTimeout(() => {
            domElements.questionContainer.classList.remove('wrong-answer-effect');
        }, 300); // Duration of the shake animation
    }
    
    // Visually indicate the correct/wrong answers
    setStatusToAnswers(isCorrect);

    // Disable all buttons after an answer is selected
    Array.from(domElements.answerButtons.children).forEach(button => {
        button.removeEventListener('click', selectAnswer);
        button.disabled = true;
    });

    // Check if there are more questions or if the quiz is over
    if (state.shuffledQuestions.length > state.currentQuestionIndex + 1) {
        domElements.nextButton.classList.remove('hide');
    } else {
        // End of the quiz
        domElements.questionContainer.classList.add('hide'); // Hide question container
        domElements.nextButton.classList.add('hide'); // Ensure next button is hidden
        domElements.startButton.innerText = "Start";
        domElements.startButton.classList.add('hide'); // Hide start button at end
        domElements.restartButton.classList.remove('hide'); // Show restart button at the end
        domElements.scoreContainer.classList.remove('hide'); // Ensure score is visible at end
        displayFinalAward(); // Display the award
    }
}


// --- Helper Functions ---

/**
 * Resets the UI for the next question.
 * Clears old answer buttons and hides the next button.
 */
function resetState() {
    clearStatusClass(document.body);
    domElements.nextButton.classList.add('hide');
    while (domElements.answerButtons.firstChild) {
        domElements.answerButtons.removeChild(domElements.answerButtons.firstChild);
    }
}

/**
 * Sets the visual status (correct/wrong) on the answer buttons and body.
 * @param {boolean} isCorrect - Whether the selected answer was correct.
 */
function setStatusToAnswers(isCorrect) {
    setStatusClass(document.body, isCorrect);
    Array.from(domElements.answerButtons.children).forEach(button => {
        setStatusClass(button, button.dataset.correct === 'true');
    });
}

/**
 * Applies a 'correct' or 'wrong' class to an element.
 * @param {HTMLElement} element - The element to apply the class to.
 * @param {boolean} correct - Whether to apply the 'correct' or 'wrong' class.
 */
function setStatusClass(element, correct) {
    clearStatusClass(element);
    element.classList.add(correct ? 'correct' : 'wrong');
}

/**
 * Removes 'correct' and 'wrong' classes from an element.
 * @param {HTMLElement} element - The element to clear the classes from.
 */
function clearStatusClass(element) {
    element.classList.remove('correct');
    element.classList.remove('wrong');
}

/**
 * Updates the score display on the page.
 */
function updateScoreDisplay() {
    domElements.scoreDisplay.innerText = state.score;
}

/**
 * Displays a final award based on score and difficulty.
 */
function displayFinalAward() {
    let awardMessage = '';
    const totalQuestions = state.shuffledQuestions.length;
    const percentage = (state.score / totalQuestions) * 100;

    if (state.isHardMode) {
        if (percentage === 100) {
            awardMessage = '🤯 Perfect Hard Mode! You are a genius! 🧠';
        } else if (percentage >= 75) {
            awardMessage = '👍 Excellent on Hard Mode! Keep it up! 💪';
        } else if (percentage >= 50) {
            awardMessage = '👌 Good effort on Hard Mode! You\'re getting there! 🚀';
        } else {
            awardMessage = '🐢 Hard Mode was tough! Try again! 📚';
        }
    } else {
        // Easy Mode
        if (percentage === 100) {
            awardMessage = '⭐ Perfect Easy Mode! You nailed it! 🎉';
        } else if (percentage >= 75) {
            awardMessage = '😊 Great job on Easy Mode! Well done! 🌟';
        } else if (percentage >= 50) {
            awardMessage = '🙂 Good work on Easy Mode! Practice makes perfect! 💡';
        } else {
            awardMessage = '😅 Easy Mode could use some practice! Keep learning! 📖';
        }
    }

    domElements.awardDisplay.innerText = `Final Score: ${state.score}/${totalQuestions} - ${awardMessage}`;
    domElements.awardDisplay.classList.remove('hide');
}
