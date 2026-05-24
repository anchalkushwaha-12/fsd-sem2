import "./App.css";
import Props from "./assets/components/Props";

function App() {
  return (
    <div className="main-box">
      <h1>Student Results</h1>
      <div className="container">
        <Props name="Anchal kushwaha" course="Computer Science" marks="98" />
        <Props name="Ankita Sharma" course="Computer Science" marks="92" />
        <Props name="Anshika" course="Computer Science" marks="98" />
      </div>
    </div>
  );
}

export default App;