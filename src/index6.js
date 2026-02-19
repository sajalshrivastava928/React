import { useEffect, useState } from "react";

// function Parent() {
//   let Car = { Name: "Alto", Model: "VS6", Year: "2026", Colour: "Red" };
//   return (
//     <>
//       <h1>I am Parent</h1>
//       <Child car={Car}/>
//     </>
//   );
// }

// function Child(props) {
//   return (
//     <>
//       <h1>I am Child</h1>
//       <p>{props.car.Name}</p>
//     </>
//   );
// }




function Parent() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    console.log("useEffect running");

    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        setUsers(data);
      });
  }, []);

  return (
    <>
      <h2>User List</h2>

      {users.map((user) => (
        <p key={user.id}>{user.name}</p>
      ))}
    </>
  );
}

export default Parent;