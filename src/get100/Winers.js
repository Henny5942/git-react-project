const Winers = ({winers}) => {
  return (<>
        <h3>Wins</h3>
        {winers.map(winer=><div>{winer.name}: {winer.steps} steps</div>)}
    </>)
}

export default Winers