import QuestionTimer from "./QuestionTimer.jsx";
import Answers from "./Answers.jsx";
import QUESTIONS from '../questions.js';
import {useState} from "react";
export default function Question({ Index, onSkipAnswer, onSelectAnswer }) {
    const [answer, setAnswer] = useState({
        selectedAnswer: '',
        isCorrect: null
    });
    let timer = 10000;
    if(answer.selectedAnswer) {
        timer = 1000;
    }
    else if(answer.isCorrect !== null) {
       timer = 2000;
    }
    function handleSelectedAnswer(answer) {
        setAnswer({
            selectedAnswer: answer,
            isCorrect: null
        });

        setTimeout(()=>{
            setAnswer({
                selectedAnswer: answer,
                isCorrect: answer === QUESTIONS[Index].answers[0]
            });

            setTimeout(()=>{
                onSelectAnswer(answer);
            }, 2000);
        }, 1000);
    }
    let answeredState = '';
    if(answer.selectedAnswer && answer.isCorrect !==null){
        answeredState = answer.isCorrect? 'correct' : 'wrong';
    }else if(answer.selectedAnswer){
        answeredState = 'answered';
    }
    return (
        <div id='questions'>
            <QuestionTimer
                           key = {timer}
                           timeout={timer}
                           onTimeout={answer.selectedAnswer === '' ?onSkipAnswer : null} />
            <h2>{QUESTIONS[Index].text}</h2>
            <Answers
                     answers={QUESTIONS[Index].answers}
                     selectedAnswer={answer.selectedAnswer}
                     answerState={answeredState}
                     onSelectAnswer={handleSelectedAnswer}
            />
        </div>
    );
}
