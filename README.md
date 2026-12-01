# Prompt Quizzer – Web Dev I Lab Assignment 4

## Overview
Prompt Quizzer is a JavaScript quiz game that runs entirely in the browser Developer Tools Console. It asks questions using `prompt()`, gives immediate feedback using `alert()`, and displays the participant's final score.

## Features
- Five predefined questions stored in the `quizQuestions` array.
- A `runQuiz()` function containing the quiz logic.
- A `for` loop to display each question one by one.
- User input collected with `prompt()`.
- Input normalized using `toLowerCase()` and `trim()`.
- Conditional answer checking.
- Score tracking and a final score display.
- Handles the Cancel button without causing an error.

## Files
- `quiz.js` – JavaScript source code.
- `README.md` – Project description and instructions.

## How to Run
1. Open Google Chrome, Microsoft Edge, or another modern browser.
2. Open any webpage.
3. Open Developer Tools using `F12` or `Ctrl + Shift + J` on Windows/Linux.
4. Select the **Console** tab.
5. Copy the complete contents of `quiz.js` and paste them into the Console.
6. Press `Enter`.
7. Answer each question and read the feedback alerts.
8. View your final score in the last alert.

## Concepts Used
- Arrays and objects
- Functions
- `for` loop
- `if-else` statements
- `prompt()` and `alert()`
- String methods: `toLowerCase()` and `trim()`
- Variables and score counter

## Expected Result
The quiz displays five questions in sequence. After each response, an alert reports whether the answer is correct. At the end, an alert displays the score out of 5.

## Assignment Requirements
- [x] `quizQuestions` array containing question and answer objects
- [x] `runQuiz()` function
- [x] Score initialized to zero
- [x] `for` loop
- [x] `prompt()` for input
- [x] `toLowerCase()` and `trim()` for input normalization
- [x] Conditional answer checking
- [x] Immediate feedback with `alert()`
- [x] Final score display
- [x] Minimum of five questions

## Note
This assignment uses JavaScript browser dialogs and the browser console. It does not require HTML, CSS, or DOM manipulation.
