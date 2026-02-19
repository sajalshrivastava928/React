//import { render } from "@testing-library/react";
import React from "react";
import { useState } from "react";
function Son(props) {
  return (
    <div style={{background: 'lightgreen'}}>
      {/* <h2>Son</h2>
      <div>{props.children}</div> */}
    </div>
  );
}

function Daughter(props) {
  return (
    <div style={{background: 'lightblue'}}>
      {/* <h2>Daughter</h2>
      <div>{props.children}</div> */}
    </div>
  );
}

export default function Parent() {
  return (
    <div>
      {/* <h1>My two Children</h1>
      <Son>
        <p>
          This was written in the Parent component,
          but displayed as a part of the Son component
        </p>
      </Son>
      <Daughter>
        <p>
          This was written in the Parent component,
          but displayed as a part of the Daughter component
        </p>
      </Daughter>
      <ClickExample></ClickExample>
      <ChangeExample/> */}
      <ClickExample/>
      <ChangeExample/>
      <SubmitExample/>
      <HoverExample/>
      <KeyExample/>
      <MyCar/>
      <MyCars/>
    </div>
  );
}

function ClickExample() {
  const handleClick = () => {
    alert("Button clicked");
  };

  return <button onClick={handleClick}>Click</button>;
}

function ChangeExample() {
  const [text, setText] = useState("");

  return (
    <div>
        <input
      type="text"
      onChange={(e) => setText(e.target.value)}
      value={text}
    />
    <p>{text}</p>
    </div>
  
  );
}

function SubmitExample() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form submitted");
  };

  return (
    <form onSubmit={handleSubmit}>
      <button type="submit">Submit</button>
    </form>
  );
}

function HoverExample() {
  return (
    <div
      onMouseEnter={() => console.log("Mouse entered")}
      onMouseLeave={() => console.log("Mouse left")}
    >
      Hover me
    </div>
  );
}

function KeyExample() {
  const handleKey = (e) => {
    if (e.key === "Enter") {
      alert("Enter pressed");
    }
  };

  return <input onKeyDown={handleKey} />;
}

<input
  onFocus={() => console.log("Focused")}
  onBlur={() => console.log("Blurred")}
/>

function MyCar() {
  const cars = [
    {id: 1001, brand: 'Ford'},
    {id: 1002, brand: 'BMW'},
    {id: 1003, brand: 'Audi'}
  ];
  return (
    <>
      <h1>My Cars:</h1>
      <ul>
        {cars.map((car) => <li key={car.id}>I am a { car.brand }</li>)}
      </ul>
    </>
  );
}

function MyCars() {
  const cars = ['Ford', 'BMW', 'Audi'];
  return (
    <>
      <h1>My Cars:</h1>
      <ul>
        {cars.map((car, index) => <li key={index}>I am a { car }</li>)}
      </ul>
    </>
  );
}


