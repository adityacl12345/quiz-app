import { useEffect, useState } from "react";

export default function QuestionTimer({timeout, onTimeout, mode}) {
    const [remTime, setRemTime] = useState(timeout);

    useEffect(() => {
        const timer = setTimeout(onTimeout, timeout);

        return () => {
            clearTimeout(timer);
        };
    }, [timeout, onTimeout])

    useEffect(() => {
        const interval = setInterval(() => {
            setRemTime(prevRemTime => prevRemTime - 100);
        }, 100);

        return () => {
            clearInterval(interval);
        };
    }, []);

    return (
        <progress id="question-time" max={timeout} value={remTime} className={mode}></progress>
    );
}