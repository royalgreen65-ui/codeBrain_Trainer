const questions = [
    {
        question: 'Which of these is a programming language?',
        answers: [
            { text: 'HTML', correct: false },
            { text: 'JavaScript', correct: true },
            { text: 'CSS', correct: false },
            { text: 'JPG', correct: false }
        ]
    },
    {
        question: 'What does HTML stand for?',
        answers: [
            { text: 'Hyper Text Markup Language', correct: true },
            { text: 'High-level Text Machine Language', correct: false },
            { text: 'Hyperlink and Text Markup Language', correct: false },
            { text: 'Home Tool Markup Language', correct: false }
        ]
    },
    {
        question: 'What is 5 + 3?',
        answers: [
            { text: '7', correct: false },
            { text: '8', correct: true },
            { text: '9', correct: false },
            { text: '10', correct: false }
        ]
    },
    {
        question: 'Which symbol is used for comments in JavaScript?',
        answers: [
            { text: '#', correct: false },
            { text: '//', correct: true },
            { text: '<!-- -->', correct: false },
            { text: '/*', correct: false }
        ]
    },
    {
        question: 'What does CSS primarily do?',
        answers: [
            { text: 'Structure content', correct: false },
            { text: 'Add interactivity', correct: false },
            { text: 'Style web pages', correct: true },
            { text: 'Store data', correct: false }
        ]
    },
    {
        question: 'What is 10 - 4?',
        answers: [
            { text: '5', correct: false },
            { text: '6', correct: true },
            { text: '7', correct: false },
            { text: '8', correct: false }
        ]
    },
    {
        question: 'Which tag is used to create a hyperlink?',
        answers: [
            { text: '<link>', correct: false },
            { text: '<a>', correct: true },
            { text: '<href>', correct: false },
            { text: '<url>', correct: false }
        ]
    },
    {
        question: 'What is the result of 2 * 6?',
        answers: [
            { text: '8', correct: false },
            { text: '12', correct: true },
            { text: '14', correct: false },
            { text: '16', correct: false }
        ]
    },
    {
        question: 'What is the correct way to declare a variable in JavaScript?',
        answers: [
            { text: 'variable x;', correct: false },
            { text: 'var x;', correct: true },
            { text: 'v x;', correct: false },
            { text: 'x = var;', correct: false }
        ]
    },
    {
        question: 'What is the sum of 15 and 5?',
        answers: [
            { text: '10', correct: false },
            { text: '20', correct: true },
            { text: '25', correct: false },
            { text: '30', correct: false }
        ]
    }
];

const hardQuestions = [
    {
        question: 'What is the purpose of the "this" keyword in JavaScript?',
        answers: [
            { text: 'Refers to the current function.', correct: false },
            { text: 'Refers to the object from which the function was called.', correct: true },
            { text: 'Refers to the global object.', correct: false },
            { text: 'Refers to the previous element in the DOM.', correct: false }
        ]
    },
    {
        question: 'What is a closure in JavaScript?',
        answers: [
            { text: 'A way to close a function to prevent further execution.', correct: false },
            { text: 'A function having access to its outer function scope even after the outer function has finished executing.', correct: true },
            { text: 'A special type of loop.', correct: false },
            { text: 'A method for garbage collection.', correct: false }
        ]
    },
    {
        question: 'What is asynchronous programming?',
        answers: [
            { text: 'Executing code sequentially.', correct: false },
            { text: 'Executing code at the same time.', correct: false },
            { text: 'Executing code that doesn\'t block the main thread and runs independently.', correct: true },
            { text: 'Executing code in a single thread.', correct: false }
        ]
    },
    {
        question: 'Which of these is NOT a primitive data type in JavaScript?',
        answers: [
            { text: 'String', correct: false },
            { text: 'Number', correct: false },
            { text: 'Boolean', correct: false },
            { text: 'Object', correct: true }
        ]
    },
    {
        question: 'What is recursion?',
        answers: [
            { text: 'A function that calls itself.', correct: true },
            { text: 'A function that calls another function.', correct: false },
            { text: 'A function that never ends.', correct: false },
            { text: 'A function that returns a value.', correct: false }
        ]
    },
    {
        question: 'What is event delegation?',
        answers: [
            { text: 'Assigning a single event listener to a parent element that listens for events on its descendants.', correct: true },
            { text: 'Delegating events to the browser.', correct: false },
            { text: 'A way to stop event propagation.', correct: false },
            { text: 'Attaching multiple event listeners to the same element.', correct: false }
        ]
    },
    {
        question: 'What is the purpose of "webpack"?',
        answers: [
            { text: 'A JavaScript debugger.', correct: false },
            { text: 'A module bundler for JavaScript applications.', correct: true },
            { text: 'A testing framework.', correct: false },
            { text: 'A package manager.', correct: false }
        ]
    },
    {
        question: 'What is the time complexity of searching an element in a balanced binary search tree?',
        answers: [
            { text: 'O(n)', correct: false },
            { text: 'O(log n)', correct: true },
            { text: 'O(n log n)', correct: false },
            { text: 'O(1)', correct: false }
        ]
    },
    {
        question: 'What is a "polyfill" in web development?',
        answers: [
            { text: 'A tool for optimizing images.', correct: false },
            { text: 'A piece of code (or plugin) that provides a modern functionality on older browsers that do not natively support it.', correct: true },
            { text: 'A type of CSS framework.', correct: false },
            { text: 'A method for validating web forms.', correct: false }
        ]
    },
    {
        question: 'What is the output of `typeof null` in JavaScript?',
        answers: [
            { text: '"null"', correct: false },
            { text: '"object"', correct: true },
            { text: '"undefined"', correct: false },
            { text: '"number"', correct: false }
        ]
    },
    {
        question: 'What is the purpose of `useState` in React?',
        answers: [
            { text: 'To perform side effects.', correct: false },
            { text: 'To manage state in functional components.', correct: true },
            { text: 'To access the DOM.', correct: false },
            { text: 'To optimize component rendering.', correct: false }
        ]
    },
    {
        question: 'What is the difference between `==` and `===` in JavaScript?',
        answers: [
            { text: 'Both compare value and type.', correct: false },
            { text: '`==` compares value only, `===` compares value and type.', correct: true },
            { text: '`==` compares type only, `===` compares value and type.', correct: false },
            { text: 'They are identical.', correct: false }
        ]
    },
    {
        question: 'What is a "hoisting" in JavaScript?',
        answers: [
            { text: 'A method for lifting elements in CSS.', correct: false },
            { text: 'The mechanism where variables and function declarations are moved to the top of their scope before code execution.', correct: true },
            { text: 'A type of error handling.', correct: false },
            { text: 'A way to optimize JavaScript code.', correct: false }
        ]
    },
    {
        question: 'What is the result of `2 + "2"` in JavaScript?',
        answers: [
            { text: '4', correct: false },
            { text: '"4"', correct: false },
            { text: '"22"', correct: true },
            { text: 'Error', correct: false }
        ]
    },
    {
        question: 'What is the purpose of `useEffect` in React?',
        answers: [
            { text: 'To declare state variables.', correct: false },
            { text: 'To handle user input.', correct: false },
            { text: 'To perform side effects in functional components.', correct: true },
            { text: 'To optimize rendering performance.', correct: false }
        ]
    },
    {
        question: 'What is a "pure function" in programming?',
        answers: [
            { text: 'A function that has no side effects and always returns the same output for the same input.', correct: true },
            { text: 'A function that only uses primitive data types.', correct: false },
            { text: 'A function that does not use global variables.', correct: false },
            { text: 'A function that always returns true.', correct: false }
        ]
    },
    {
        question: 'What is Big O notation used for?',
        answers: [
            { text: 'To denote large numbers.', correct: false },
            { text: 'To describe the performance or complexity of an algorithm.', correct: true },
            { text: 'To represent hexadecimal values.', correct: false },
            { text: 'To measure file sizes.', correct: false }
        ]
    },
    {
        question: 'What is a "callback function" in JavaScript?',
        answers: [
            { text: 'A function that calls itself repeatedly.', correct: false },
            { text: 'A function passed into another function as an argument, which is then invoked inside the outer function to complete some kind of routine or action.', correct: true },
            { text: 'A function that stops the execution of code.', correct: false },
            { text: 'A function that returns a boolean value.', correct: false }
        ]
    },
    {
        question: 'What is the purpose of `localStorage` in web browsers?',
        answers: [
            { text: 'To store data temporarily for the current session.', correct: false },
            { text: 'To store data with no expiration date (persistent).', correct: true },
            { text: 'To store session-specific cookies.', correct: false },
            { text: 'To send data to a server.', correct: false }
        ]
    },
    {
        question: 'What is the virtual DOM in React?',
        answers: [
            { text: 'A direct manipulation of the browser\'s DOM.', correct: false },
            { text: 'A lightweight copy of the actual DOM, kept in memory.', correct: true },
            { text: 'A server-side rendering technique.', correct: false },
            { text: 'A way to create animated elements.', correct: false }
        ]
    }
]