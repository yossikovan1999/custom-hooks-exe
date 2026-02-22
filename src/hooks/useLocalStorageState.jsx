import { useState } from "react";

function useLocalStorageState(key, defaultValue) {
    
    const [value, setValue] = useState(defaultValue);
     
    function remove(){
        localStorage.removeItem(key);
    }



    return {value, setValue, remove}
}

export default useLocalStorageState;
