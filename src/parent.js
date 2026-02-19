import { useEffect, useState } from "react";
import Child from "./child";

export default function Parent(){
    const [count ,setCount] = useState(0);
  function  handleClick (){
    setCount((prevState)=>prevState +1);
    
    
  }
 useEffect(() => {
  // side effect code
  console.log(count);
},[count]);

    return(
        <>
        {/* <p>{count}</p> */}
      
        <Child Count ={count}/>
          <button  onClick={handleClick}>Add</button>
        </>
    )
}