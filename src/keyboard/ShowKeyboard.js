import SingleLetter from "./SingleLetter"
const ShowKeyboard=({letters})=>{
    return <div className="text-output">
        {letters.map(singleLetter=> <SingleLetter singleLetter={singleLetter}/>)}
    </div>
}
export default ShowKeyboard