import "./App.css";
//import
// import { Title } from "./Title.jsx";
import ProductTab from "./ProductTab.jsx";
import MsgBox from "./MsgBox.jsx";

function App() {
  return (
    <>
      <MsgBox textColor="pink" userName="Shubham" />
      <MsgBox textColor="yellow" userName="Guest" />
      <ProductTab />
    </>
  );
}

export default App;
                              