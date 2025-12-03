import { useState } from "react";
import "./App.css";
import MainKeyboard from "./keyboard/MainKeyboard";
import MainGet100 from "./get100/MainGet100";

function App() {
  const [game, setGame] = useState(1);

  return (
    <div className="App">
      <div className="topButtonsWrapper" >
        <button style={{opacity:game===1 && 0.5}} onClick={() => {setGame(1)}}>WYSIWYG</button>
        <button style={{opacity:game===2 && 0.5}} onClick={() => {setGame(2)}}>GET 100</button>
      </div>
      {game===1 && <MainKeyboard />}
      <div className="mainContent">
        {game===2 && <MainGet100 />}
      </div>
    </div>
  );
}

export default App;
