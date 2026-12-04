import "./App.css";
import Title from "./Title";
import Description from "./Description";
function App() {
  return (
    <div>
      <h1>This is my app component</h1>
      <p>inside app component we have :</p>
      <Title />
      <Description />
      <Title />
      <Description />
    </div>
  );
}

export default App;
