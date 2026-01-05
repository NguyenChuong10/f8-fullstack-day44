import { useState } from "react";

function Counter() {
    const [count , setCount] = useState(0);

    const handleClick = () => {
        setCount(count+1);
    }

    return(
        <div className="w-20 h-20 bg-sky-100">
            <h2>Count is {count}</h2>
            <button className="w-10 h-10 bg-amber-50" onClick={handleClick}>Click</button>
        </div>
    );
}
export default Counter;