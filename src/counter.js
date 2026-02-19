import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  const [text ,setText] =useState('')
   const [saveText ,setSaveText] =useState('')

  function handleAdd() {
    setCount(count + 1);
  }
  function handleMinus(){
    setCount(count - 1);
  }

  function handleReset(){
    setCount(0);
  }

  function handleSave(){
    setSaveText(text)
    //setText('')
  }

  return (
    <>
      <div>{count}</div>
      <button onClick={handleAdd}>Add</button>
      <button onClick={handleMinus}>Minus</button>
      <button onClick={handleReset}>Reset</button>
      <input value={text} onChange={(e)=> setText(e.target.value)}/>
      <button onClick={handleSave}>Save</button>
      <p>{saveText}</p>
    </>
  );
}
export default Counter;
