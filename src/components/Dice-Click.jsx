import { useState } from "react";
import "../css/Dice-Click.css";
import CountAttempts from "./Attempts";

function DiceClick() {
    const [count, setCount] = useState(0)
    const [attempts, setAttempts] = useState(0)
    const [Win, setWin] = useState(false)

    const Amount = () => {
        let rendomly = Math.floor(Math.random() * 6) + 1;
        setCount(rendomly)
        // count + 1 does not recorde 
        setAttempts((prev) => prev + 1)
       
        if (rendomly === 6) {
            setWin(true)
        }
    }

    return(
        <div>  
            { Win ?
                (
                    <> 
                        <br>
                        </br>
                        <br>
                        </br>
                        <br>
                        </br>
                        <br>
                        </br>
                        <br>
                        </br>
                        <br>
                        </br>
                        <br>
                        </br>
                        <br>
                        </br>
                        <CountAttempts Recorde={attempts} />
                        <h3>Finished the rolling</h3> 
                        <p>Finally got 6</p>
                    </>
                ) : (
                    <div className="content">
                        <label className="dice">{count}</label>
                        <button onClick={Amount}>Roll</button>  
                    </div> 
                )  
            }      
        </div>
    )
}

export default DiceClick;