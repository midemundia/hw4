import express from 'express';
import fetch from 'node-fetch';
const facts = (await import('facts-generator')).default;
const app = express();
app.set("view engine", "ejs");
app.use(express.static("public"));

app.get("/", async (req, res) => {
    let url = `https://opentdb.com/api.php?amount=1&category=18&difficulty=medium`;
    let response = await fetch(url);
    let data = await response.json();
    let question = data.results[0].question;
    let correctAnswer = data.results[0].correct_answer;
    let incorrectAnswers = data.results[0].incorrect_answers;
    const fetchFact = facts.getFact();
    res.render("index", { 
        question: question, 
        correctAnswer: correctAnswer,
        incorrectAnswers: incorrectAnswers,
        fact: fetchFact.fact,
        "currentPage": "home" 
    })
});

app.get('/parallelism', (req, res) => {
    res.render('parallelism', { "currentPage": "parallelism" });
});

app.get('/rtos', (req, res) => {
    res.render('rtos', { "currentPage": "rtos" });
});

app.get('/risc_cisc', (req, res) => {
    res.render('risc_cisc', { "currentPage": "risc_cisc" });
});

app.get('/encryption', (req, res) => {
    res.render('encryption', { "currentPage": "encryption" });
});

app.listen(3000, () => {
   console.log('server started');
});
