import quizCompleteImg from "../assets/quiz-complete.png";
import QUESTIONS from '../questions.js';
export default function Summary({userAnswers}) {
    const skippedAnswers = userAnswers.filter(answer => answer === null);
    const correctAnswers = userAnswers.filter((answer, index) => answer === QUESTIONS[index].answers[0]);
    const skippedAnswerShare = Math.round(
        (skippedAnswers.length / userAnswers.length) * 100
    );
    const correctAnswerShare = Math.round(
        (correctAnswers.length / userAnswers.length) * 100
    );
    const incorrectAnswerShare = 100 - correctAnswerShare - skippedAnswerShare;
    return (
        <div id="summary">
            <img src={quizCompleteImg} alt="Quiz Tropy" />
            <h2> Quiz Completed !</h2>
            <div id="summary-stats">
                <p>
                    <span className='number'>{skippedAnswerShare}%</span>
                    <span className='text'>skipped</span>
                </p>
                <p>
                    <span className='number'>{correctAnswerShare}%</span>
                    <span className={'text'}>answered correctly</span>
                </p>
                <p>
                    <span className='number'>{incorrectAnswerShare}%</span>
                    <span className={'text'}>answered incorrectly</span>
                </p>
            </div>
            <ol>
                {userAnswers.map((answer, index) => {
                    let cssClasses = 'user-answer';
                    if(answer === null){
                        cssClasses += ' skipped';
                    }else if(answer === QUESTIONS[index].answers[0]){
                        cssClasses += ' correct';
                    }else{
                        cssClasses += ' wrong';
                    }
                    return (
                        <li key={QUESTIONS[index].text}>
                            <h3>{index + 1 }</h3>
                            <p className='question'>{QUESTIONS[index].text}</p>
                            <p className={cssClasses}>{answer}</p>
                        </li>
                    )
                })}

            </ol>
        </div>
    );
}
