import { useState } from "react";
import Counter from "./Counter";


function Reset() {
    const [reset , setReset] = useState(0);

    const handleReset = () => {
        setReset(reset => reset + 1 )
    }

    return(
        <>
            <Counter key={reset}/>
            <button className="w-10 h-10 bg-amber-50" onClick={handleReset}>reset</button>
        </>
    );

}

export default Reset;