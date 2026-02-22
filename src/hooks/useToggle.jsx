import { useState } from "react";

function useToggle(){

    const [isTrue, setIsTrue] = useState(true);
    const [isFalse, setIsFalse] = useState(false);



    return {setIsTrue, setIsFalse}
}