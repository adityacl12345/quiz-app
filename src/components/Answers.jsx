import { useMemo } from "react";

export default function Answers({ answers, answerState, selectedAnswer, onSelect }) {
    
    const shuffledAnswers = useMemo(() => {
        const shuffled = [...answers];
        shuffled.sort(() => Math.random() - 0.5);
        return shuffled;
    }, [answers]);

    return (
        <ul id="answers"> 
            {shuffledAnswers.map(answer => {
                const isSelected = selectedAnswer === answer;
                let cssClass = '';
                if(answerState == 'answered' && isSelected) {
                    cssClass = 'selected'
                }
                if((answerState == 'correct' || answerState == 'wrong') && isSelected) {
                    cssClass = answerState;
                }
                return (
                    <li key={answer} className="answer">
                        <button 
                            onClick={() => onSelect(answer)} 
                            className={cssClass}
                            disabled={answerState != ''}
                        >
                            {answer}
                        </button>
                    </li>
                );
                }
            )}
        </ul>
    );
}