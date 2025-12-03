const WinerCard = ({user,users,setUsers,winers,setWiners}) => {
  return (
    <div className="winer">
      <h3 className="name">{user.name}</h3>
      <h1 className="num">{user.num}</h1>
      <span id="star" >★</span><br/>
      <div className="bottomCard">
        <span className="steps">steps: {user.steps}</span>
        <button className="btnLeave" onClick={()=>{
          setUsers(users.filter(u=>u.id!==user.id))
          setWiners(winers.filter(w=>w.id!==user.id))
          }}>leave</button>
      </div>
    </div>
  )
}

export default WinerCard