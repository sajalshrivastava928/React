// export default function Show() {
//   let car = "Honda";
//   let model = "VS6";
//   let year = 2023;
//   return (
//     <div>
//       <Model1 Car={car} Model={model} Year={year} />
//     </div>
//   );
// }
// function Model1(props) {
//   return (
//     <>
//       <div>{props.Car}</div>
//       <div>{props.Model}</div>
//       <div>{props.Year}</div>
//     </>
//   );

import { useState } from "react";

// }
export default function Show() {
  const [counter, setcounter] = useState(0);
  function handleAdd() {
    setcounter((c) => c + 1);
  }
  function handleReset() {
    setcounter(0);
  }

  return (
    <>
    <Count Counter={counter}  />

      <button onClick={handleAdd}>Add</button>
      <button onClick={handleReset}>reset</button>
    </>
  );
}

function Count(props){

    return(
       <>
       <p>
        {props.Counter}
       </p>
       </>
    )
}