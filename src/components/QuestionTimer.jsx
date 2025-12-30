import {useEffect, useState} from "react";

export default function QuestionTimer({timeout, onTimeout}) {
    const [remainingTime, setRemainingTime] = useState(timeout);
    useEffect(() => {
        const id = setTimeout(onTimeout, timeout);
        return () => clearTimeout(id);
    }, [timeout, onTimeout]);


    useEffect(() => {
        const id = setInterval(() => {
            setRemainingTime(previousRemainingTime => previousRemainingTime - 100);
        }, 100)
        return () => clearInterval(id);
    }, [])

    return (
        <progress id="question-time" value={remainingTime} max={timeout}/>
    )
}
