
// import { useState } from "react";
// import Parent from "./Page1";
// import SimpleForm from "./form";
// import Show from "./index2";
// import Title from "./title";
// import Counter from "./counter";
// import ToDoAdd from "./index3";
// import NameAge from "./index4";
// import Paren from "./index5";
import SimpleForm from "./index7";
import Parent from "./parent";
// import Add from "./page";
// import Name from "./name";
// import Show from "./Page1";
import FormWithDelete from "./index8";

function App() {
  return (
    <div>
      {/* <Car />
      <Counter />
      <Heading1 />
      <Add/>
      <Name/> */}
      {/* <Show/> */}
      {/* <Parent/> */}
      {/* <SimpleForm/>
      <Show/>
      <Title/>
      <Counter/>
      <ToDoAdd/>
      <Show/>
      <NameAge/>
      <Paren/> */}
      <Parent/>
      <SimpleForm/>
      <FormWithDelete/>
    </div>
  );
}

// function Car({name ,age}) {
//   const hp = 218 * 1.36;
//   return (
//     <>
//       <h1>My car {name} {age}</h1>
//       <p>It has {hp} horsepower</p>
//     </>
//   );
//  }



//  function Car1({color, brand, ...rest}) {
//   return (
//     <h2>My {brand} {rest.model} is {color}!</h2>
//   );
// }
//   render(
//   <Car1 brand="Ford" model="Mustang" color="red" year={1969} />)
// const Counter = () => {
//   const [count, setCount] = useState(0);
//   return (
//     <>
//       <div>{count}</div>
//       {/* <button onClick={()=>setCount(count+1)}>Add</button> */}
//       <Button onClick={() => setCount(count + 1)} name="Add"></Button>
//     </>
//   );
// };

// const Button = (props) => {
//   return <button onClick={props.onClick}>{props.name}</button>;
// };

// function Heading1() {
//   const color = "red";
//   return (
//     <>
//       <h1>Hello world! </h1>
//       <Heading2 color={color} />
//     </>
//   );
// }
// const Heading2 = ({ color }) => {
//   return (
//     <>
//       <h1>I am h2 {color}</h1>
//     </>
//   );
// };
 export default App;
