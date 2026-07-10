import { useState, useEffect } from 'react';

const Timer = () => {
    const [time, setTime] = useState(0);
    const [isRunning, setIsRunning] = useState(true);
    useEffect(() => {
        if (!isRunning) {
            return;
        }

        const timerId = setInterval(() => {
            setTime((prevTime) => prevTime + 1);
        }, 1000);

        return () => {
            clearInterval(timerId);
        };
    }, [isRunning]);
        
    return (
        <div>
        <h2>Timer</h2>
        <p>経過時間: {time}秒</p>
        <button onClick={() => setIsRunning(false)}>
        ストップ
        </button>
        </div>
    );
};

export default Timer;