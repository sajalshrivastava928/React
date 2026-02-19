import { useEffect, useState } from "react";

export default function Paren() {
  const [message, setMessage] = useState("");

  function getDataFromChild(data) {
    setMessage(data);
  }

  return (
    <>
      <h1>Parent</h1>
      <Child sendData={getDataFromChild} />
      <p>Message from child: {message}</p>
      <Toggle/>
      <DisableBtn/>
      <Warning/>
      <Loader/>
      <User/>
    </>
  );
}

function Child({ sendData }) {
  return (
    <button onClick={() => sendData("Hello from Child")}>Send to Parent</button>
  );
}

function Toggle() {
  const [isOn, setIsOn] = useState(false);

  return (
    <>
      <button onClick={() => setIsOn(!isOn)}>
        {isOn ? "ON" : "OFF"}
      </button>
    </>
  );
}

function DisableBtn() {
  const [text, setText] = useState("");

  return (
    <>
      <input onChange={(e) => setText(e.target.value)} />
      <button disabled={!text}>Submit</button>
    </>
  );
}

function Warning() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count === 5) {
      alert("Reached 5!");
    }
  }, [count]);

  return (
    <button onClick={() => setCount(count + 1)}>
      {count}
    </button>
  );
}

function Loader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return <h2>{loading ? "Loading..." : "Data Loaded"}</h2>;
}

function User() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");

  return (
    <>
      <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
      <input placeholder="Age" onChange={(e) => setAge(e.target.value)} />
      <p>{name} - {age}</p>
    </>
  );
}
