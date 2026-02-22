import { useState } from "react";

function useCounter(){

    const [value, setValue] = useState(0);
    
    function inc(){
        setValue(()=>value + 1)
    }

    function dec(){
        setValue(()=>value - 1)
    }
    
    function reset(){
        setValue(()=>0);
    }
    
    return {value, inc, dec, reset};
}

export default useCounter;