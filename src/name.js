import React from "react";

function Name(){
    return(
        <>
        <button onClick={()=>alert("sajal shrivastava")}>
            click
        </button>
        <Car/>
        </>
    )
}

class Car extends React.Component {
  constructor(props) {
    super(props);
  this.state = {brand: "Ford"};
  }
  render() {
    return (
      <div>
        <h1>Myy Car</h1>
        <h2>{this.state.brand}</h2>
      </div>
    );
  }
}



export default Name;