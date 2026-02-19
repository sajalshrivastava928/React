import { useEffect, useState ,useRef} from "react";

export default function Title() {
  const [count, setCount] = useState(0);
  function show() {
    setCount((count) => count + 1);
    alert("Hello");
  }
  useEffect(() => {
    console.log("Component mounted");
  });
  return (
    <>
      <h1> hello</h1>
      <p>{count}</p>
      <button onClick={show}>click me</button>
      <InputFocus/>
      <Component1/>
      <Component2/>
      <Component3/>
      <App/>
    </>
  );
}


function InputFocus() {
  const inputRef = useRef();

  return (
    <>
      <input ref={inputRef} />
      <button onClick={() => inputRef.current.focus()}>
        Focus
      </button>
    </>
  );
}


function Component1() {
  const [user, setUser] = useState("Linus");

  return (
    <>
      <h1>{`Hello ${user}!`}</h1>
      <Component2 user={user} />
    </>
  );
}

function Component2({ user }) {
  return (
    <>
      <h1>Component 2</h1>
      <Component3 user={user} />
    </>
  );
}

function Component3({ user }) {
  return (
    <>
      <h1>Component 3</h1>
      <h2>{`Hello ${user} again!`}</h2>
    </>
  );
}

function App() {
  const [inputValue, setInputValue] = useState("");
  const count = useRef(0);

  useEffect(() => {
    count.current = count.current + 1;
  });

  return (
    <>
      <p>Type in the input field:</p>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <h1>Render Count: {count.current}</h1>
    </>
  );
}