const SingleLetter=({singleLetter})=>{
    return <span style={{color: singleLetter.color,fontFamily:singleLetter.font,fontSize:singleLetter.size, fontWeight:singleLetter.bolded,textDecoration: singleLetter.underline}}>
        {singleLetter.letter}
    </span>
}
export default SingleLetter


