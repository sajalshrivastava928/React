import { useState } from "react";

function ToDoAdd() {
  const [Text, setText] = useState("");
  const[saveText,setSaveText]=useState('')

  function Add() {
    setSaveText(Text)
    setText('');
  }
  return (
    <>
      <input value={Text} onChange={(e) => setText(e.target.value)} />
      <button onClick={Add}>save</button>
      <Show saveText={saveText}/>
    </>
    
  );
}
export default ToDoAdd;


function Show(props){
    return(
        <>
        <p>
          {props.saveText}
        </p>
        </>
    )
}