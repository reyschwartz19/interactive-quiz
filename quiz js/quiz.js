const questions = [
    {
        question: "What is the capital of Canada?",
        options: ["Toronto", "Vancouver", "Ottawa", "Montreal"],
        answer: "Ottawa"
    },
    {
        question: "Which gas do plants absorb during photosynthesis?",
        options: ["Carbon dioxide", "Oxygen", "Nitrogen", "Hydrogen"],
        answer: "Carbon dioxide"
    },
    {
        question: "What is the hardest natural substance on Earth?",
        options: ["Gold", "Diamond", "Iron", "Quartz"],
        answer: "Diamond"
    },
    {
        question: "Who developed the theory of general relativity?",
        options: ["Isaac Newton", "Albert Einstein", "Nikola Tesla", "Galileo Galilei"],
        answer: "Albert Einstein"
    },
    {
        question: "Which continent is the largest by land area?",
        options: ["North America", "Africa", "Asia", "Europe"],
        answer: "Asia"
    },
    {
        question: "What is the main ingredient in traditional Japanese miso soup?",
        options: ["Rice", "Seaweed", "Fermented soybean paste", "Fish"],
        answer: "Fermented soybean paste"
    },
    {
        question: "How many players are there in a standard soccer team (on the field)?",
        options: ["9", "11", "13", "15"],
        answer: "11"
    },
    {
        question: "What is the chemical symbol for gold?",
        options: ["Ag", "Fe", "Au", "Pb"],
        answer: "Au"
    },
    {
        question: "Which programming language is primarily used for developing Android apps?",
        options: ["Python", "Java", "C++", "Swift"],
        answer: "Java"
    },
    {
        question: "What is the longest bone in the human body?",
        options: ["Tibia", "Humerus", "Femur", "Radius"],
        answer: "Femur"
    }
];
const questionElement = document.querySelector('.question'); 
const answerButtons = document.querySelector('.answer-buttons');  
const nextButton = document.querySelector('.next-button');
const progressBar = document.querySelector('.progress-bar')
const valuation = document.querySelector('.valution');

let currentQuestionIndex = 0;
let selectedAnswer = null;
let correctAnswer = null;
let Score = 0;
function startQuiz(){
    currentQuestionIndex = 0;
    Score = 0;
    nextButton.innerHTML = 'Next';
    progressBar.style.display = 'none';
    valuation.style.display = 'none';
    showQuestion();
}
function showQuestion(){
    resetQuestions()
    let questionNumber = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNumber + '.' + questions[currentQuestionIndex].question;
    questions[currentQuestionIndex].options.forEach(option => {
        const button = document.createElement('button');
        button.innerHTML = option;
        button.classList.add('btn');
        answerButtons.appendChild(button);
        correctAnswer = questions[currentQuestionIndex].answer;
        button.addEventListener('click',selectAnswer);
    });

   nextButton.addEventListener('click',nextQuestion);

   console.log('qi='+currentQuestionIndex);
console.log('sa='+ selectAnswer);
console.log('ca='+correctAnswer);
console.log('s='+Score);
}
function resetQuestions(){
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
    nextButton.style.display = 'none';
}
function selectAnswer(e){
    
     selectedAnswer = e.target;
    const buttons = answerButtons.querySelectorAll('.btn')
    buttons.forEach(button => {
        if (button !== selectedAnswer) {
            button.classList.remove("selected");
        }
    });
    selectedAnswer.classList.add('selected');
    
    
    nextButton.style.display = 'block';
}
function nextQuestion(){
     if(selectedAnswer.innerHTML === correctAnswer ){
        Score ++;
     }
     currentQuestionIndex ++;
    if(currentQuestionIndex < questions.length){
     showQuestion();
    }else{
        showResult();
    }
 }
 function showResult(){
   
        questionElement.removeChild(questionElement.firstChild);
        while(answerButtons.firstChild){
            answerButtons.removeChild(answerButtons.firstChild);
        }
    
    const total = document.querySelector('#total')
   
    progressBar.style.display = 'block';
    valuation.style.display = 'block';
    var circle = document.querySelector('circle');
    const passPercentage =  (Score/10)*100;
    circle.style.strokeDashoffset = 472;
    circle.getBoundingClientRect();
    circle.style.strokeDashoffset = 472-472*(passPercentage/100);
    circle.style.transition = 'stroke-dashoffset 2s ease';
    const displayPercent = document.querySelector('#number');
    let counter = 0;
    setInterval(()=>{
        if(counter == passPercentage){
            clearInterval();
        }else{
            counter += 1;
            displayPercent.innerHTML = counter + '%';
        }
    },20);
    
    total.innerHTML = Score + '/10'
    nextButton.innerHTML = 'Restart';
    nextButton.style.display = 'block';
    nextButton.addEventListener('click',startQuiz);
 }
 
 startQuiz();
