import { useState } from "react"
import ShowKeyboard from "./ShowKeyboard"
import KeyboerdKeys from "./KeyboardKeys"

const MainKeyboard= ()=>{

    const [letters,setLetters] =useState([])
    const [undo,setUndo]= useState([])


    return <div className="keyboard-container">
        <div className="topBar">
            <h1>Keyboard</h1>
        </div>
        <div className="gameArea">
            <ShowKeyboard letters={letters} />
            <KeyboerdKeys letters={letters} setLetters={setLetters} undo={undo} setUndo={setUndo} />
        </div>
    </div>
}

export default MainKeyboard