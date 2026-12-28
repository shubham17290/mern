import "./App.css";
//import
import Title from "./Title.jsx";

function Description() {
  return <h1>I am the Description</h1>;
}

function App() {
  return (
    <div>
      <h1>This is my app component !</h1>
      <br />
      <p>Inside app component we have this !</p>
      <Title />
      <br />
      <Description />
      <br />
      <Title />
      <br />
      <Description />
    </div>
  );
}

export default App;
