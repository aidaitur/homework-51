import './App.css'
import Number from './components/Number/Number'
import { useState } from 'react'


const App = () => {


    const [numbers, setNumbers] = useState<number[]>([5, 11, 16, 23, 32]);

    const generateRandomNumbers = () => {

        const newNumbers: number[] = [];

        while (newNumbers.length < 5) {

            const rand = Math.floor(Math.random() * 32) + 5;

            let duplicate = false;

            for (let i = 0; i < newNumbers.length; i++) {
                if (newNumbers[i] === rand) {
                    duplicate = true;
                    break;
                }
            }

            if (duplicate === false) {
                newNumbers.push(rand);
            }
        }

        newNumbers.sort((a, b) => a - b);

        setNumbers(newNumbers);
    };
    return (
        <>
            <button className={"btn-num"} type={"button"} onClick={generateRandomNumbers}>New numbers</button>
            <div className={"line"}>
                {numbers.map((num, index) => (
                    <Number key={index} number={num} />
                ))}
            </div>

        </>
    )
};

export default App;