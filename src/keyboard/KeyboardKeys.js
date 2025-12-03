import { useState } from "react";
import keys from "./keys";
const KeyboardKeys = (props) => {
  const [color, setColor] = useState("black");
  const [backColor, setbackColor] = useState("white");
  const [font, setfont] = useState("Arial");
  const [size, setSize] = useState(26);
  const [bolded,setBolded]= useState("none")
  const [underline,setUnderline]= useState("none")
  const [language, setLanguage] = useState("english");
  const addLetter = (letter) => {
    const obj = {
      color: color,
      letter: letter,
      backColor: backColor,
      font: font,
      size: size,
      bolded:bolded,
      underline:underline
    };
    props.setUndo([...props.undo, props.letters])
    props.setLetters([...props.letters, obj])

    if (language === "shift") setLanguage("english")
  };
  return (
    <div className="keyboard-container">
      <div className="keyboard-top-controls" style={{ marginTop: "50px" }}>

        <button className="topButtons" style={{backgroundColor: bolded=== "bold" && "rgb(36, 120, 165)",color: bolded=== "bold" && "white"}}
         onClick={()=>setBolded(bolded==="none"?"bold":"none")}>B</button>

         <button className="topButtons underline" style={{backgroundColor: underline=== "underline" && "rgb(36, 120, 165)",color: underline==="underline" && "white"}}
         onClick={()=>setUnderline(underline==="none"?"underline":"none")}>U</button>

        <button className="topButtons"
        onClick={() => {
        const newLetters = props.letters.map(obj => ({
        ...obj,
        letter: obj.letter.toUpperCase()
        }))
        props.setUndo([...props.undo, props.letters]);
        props.setLetters(newLetters);
        }}>A+
        </button>

        <button className="topButtons"
        onClick={() => {
        const newLetters = props.letters.map(obj => ({
        ...obj,
        letter: obj.letter.toLowerCase()
        }))
        props.setUndo([...props.undo, props.letters]);
        props.setLetters(newLetters);
        }}>A-
        </button>

        <select value={size} onChange={(e) => setSize(Number(e.target.value))}>
          <option value={12}>12</option>
          <option value={18}>18</option>
          <option value={26}>26</option>
          <option value={36}>36</option>
        </select>
        <select value={font} onChange={(e) => setfont(e.target.value)}>
          <option value="Arial">Arial</option>
          <option value="Courier New">Courier New</option>
          <option value="Signika Negative">Signika Negative</option>
          <option value="Tahoma">Tahoma</option>
          <option value="Segoe UI">Segoe UI</option>
        </select>
        <label for="keyColor">color </label>
        <input id="keyColor" type="color" onChange={(e) => {
            setColor(e.target.value);
          }} 
        />
      </div>
        <div className="keyboard-layout">
          <div className="keyboard-left-keys">
              <button className="big-btn" onClick={() => {
              if (props.undo.length > 0) {
                props.setLetters(props.undo[props.undo.length - 1]);
                props.setUndo((prev) => prev.slice(0, -1));
              }
              }} > back </button>
              <button className="big-btn" style={{backgroundColor: language=== "uppercase" && "rgb(36, 120, 165)",color: language==="uppercase" && "white"}}
              onClick={() => {setLanguage(language==="uppercase"?"english":"uppercase")}}> cap </button>
              <button className="big-btn" onClick={() => { setLanguage("shift") }}> shift </button>
          </div>
          <div className="keyboard-keys">
            {keys.map((obj) => {
              return (
                <button className="keyboard-key" style={{ margin: "7px" }} onClick={() => {
                    addLetter(obj[language]);
                  }}
                > {obj[language]} 
                </button>
              );
            })}
            
          </div>
            <div className="keyboard-right-keys">
            <button className="big-btn" onClick={() => {
              props.setUndo([...props.undo, props.letters]);
              props.setLetters((prev) => prev.slice(0, -1));
            }}> delete </button>
            <button className="big-btn" onClick={()=>addLetter(<br></br>)}>enter</button>
            <button className="big-btn" onClick={() => { setLanguage("shift") }}> shift </button>
          </div>
        </div>
        


        <div className="keyboard-bottom-row">
          
          <button className="big-btn" style={{backgroundColor: language=== "hebrew" && "rgb(36, 120, 165)",color: language==="hebrew" && "white"}} 
          onClick={() => {setLanguage(language==="hebrew"?"english":"hebrew")}}>hebrew</button>
          <button className="space-btn" onClick={() => {addLetter(" ") }} > spacebar </button>
          <button className="big-btn" style={{backgroundColor: language=== "symbol" && "rgb(36, 120, 165)" ,color: language==="symbol" && "white"}} 
          onClick={() => { setLanguage(language==="symbol"?"english":"symbol") }} > symbol </button>
          <button className="big-btn" onClick={() => {
              props.setUndo([...props.undo, props.letters]);
              props.setLetters([]);
            }}
          > clear </button>
          
        </div>
        
        

        
        
        
      
    </div>
  )
}
export default KeyboardKeys
