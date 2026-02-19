import React, { Component } from "react";

function Add(){
    return(
        <div>
            {/* <button onClick={()=>alert("red")}>
                alert
            </button>
            <Welcome/>
            <Counter/> */}
        </div>
    )
}

class Welcome extends Component {
  render() {
    return <h1>Hello, React!</h1>;
  }
}

class Counter extends Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 0
    };
  }

  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <>
        <h1>{this.state.count}</h1>
        <button onClick={this.increment}>Add1</button>
      </>
    );
  }
}


export default Add;