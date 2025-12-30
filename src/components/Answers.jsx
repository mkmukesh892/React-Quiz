import {useRef} from "react";

export default function Answers({answers, selectedAnswer, answerState, onSelectAnswer}) {
    const shuffleAnswers = useRef(null);
    if(!shuffleAnswers.current) {
        shuffleAnswers.current = [...answers];
        shuffleAnswers.current.sort(() => Math.random() - 0.5);
    }
    return (
        <ul id='answers'>
            {shuffleAnswers.current.map((answer, index) => {
                    const isSelected = selectedAnswer === answer;
                    let cssClass = '';
                    if(answerState === 'answered' && isSelected){
                        cssClass = 'selected';
                    }

                    if((answerState === 'wrong' || answerState === 'correct') && isSelected){
                        cssClass = answerState;
                    }
                    return ( <li key={index} className='answer'>
                        <button className={cssClass}
                                onClick={()=> onSelectAnswer(answer)}
                                disabled={answerState !== ''}
                        >{answer}</button>
                    </li>)
                }

            )}
        </ul>
    )

}
