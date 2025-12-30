import {useCallback, useState} from "react";
import QUESTIONS from '../questions.js';
import Question from "./Question.jsx";
import Summary from "./Summary.jsx";

export default function Quiz() {
    const [userAnswers, setUserAnswers] = useState([]);
    const activeQuestionIndex = userAnswers.length;
    const quizIsCompleted = activeQuestionIndex === QUESTIONS.length;

   const handleSelectedAnswer = useCallback(
       function handleSelectedAnswer(answer) {
           setUserAnswers(prevState => [...prevState, answer]);
       },
       []
   );

    const handleSkipAnswer = useCallback(
        ()=> handleSelectedAnswer(null),
        [handleSelectedAnswer],
    );

    if(quizIsCompleted) {
        return (
            <Summary userAnswers={userAnswers} />
        )
    }

    return (
        <div id={'quiz'}>
        <Question
        Index={activeQuestionIndex}
        key={activeQuestionIndex}
        onSkipAnswer={handleSkipAnswer}
        onSelectAnswer={handleSelectedAnswer}
        />
        </div>
        );
}
