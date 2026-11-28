import { useState } from "react";
import "../css/Count-Rotation.css";

function Rotation() {
    const [count, setCount] = useState(0)

    const Amount = () => {
        let rendomly = Math.floor(Math.random() * 6) + 1;
        setCount(rendomly)
    }

    return(
        <div className="dice-function">
            <div className="content">
                <label>{count}</label>
                <button onClick={Amount}>Roll</button>
            </div>
        </div>
    )
}

export default Rotation;