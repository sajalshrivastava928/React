function NameAge(){
    return(
    <>
    <h1>Parent Component</h1>
    <Child name='sajal' age={26}/>
    </>
    );
}
export default NameAge;

function Child(props){
    return(
        <>
    <h1>Child Component</h1>
    <p> name: {props.name}</p>
    <p> Age: {props.age}</p>
    </>
    );
}