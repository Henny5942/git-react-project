
const UserCard = ({ user, users, setUsers, winers, setWiners,btnLeaves, nextUser}) => {

  const calculation = (operation) => {
    const newValue =
      operation === "plus"
        ? user.num + 1
        : operation === "minus"
        ? user.num - 1
        : operation === "mult"
        ? user.num * 2
        : operation === "division"
        ? Math.floor(user.num / 2)
        : user.num;

    let updatedUser = {
      ...user,
      num: newValue,
      steps: user.steps + 1,
      disabled: true,
    };

    if (newValue === 100) {
      updatedUser = { ...updatedUser, win: true };
      setWiners([...winers, updatedUser]);
    }

    const currentIndex = users.findIndex(u => u.id === user.id)
    const nextIndex=nextUser(user)

    const updatedUsers = users.map((u, i) => {
      if (i === currentIndex) { 
        if(i===nextIndex)
          return {...updatedUser,disabled:false}
        return updatedUser
      }
      if ( i === nextIndex ) return { ...u, disabled: false }
      return { ...u, disabled: true }
    })

    setUsers(updatedUsers)
  }

  
  return (
    <div className={`userCard ${user.disabled ? "disabledCard" : ""}`}>
      <h3 className="name">{user.name}</h3>
      <h1 className="num">{user.num}</h1>
      
      <div className="buttons">
        <button className="btnCard" onClick={() => calculation("plus")} disabled={user.disabled}>
          +1
        </button>
        <button className="btnCard" onClick={() => calculation("minus")} disabled={user.disabled}>
          -1
        </button>
        <button className="btnCard" onClick={() => calculation("mult")} disabled={user.disabled}>
          *2
        </button>
        <button className="btnCard" onClick={() => calculation("division")} disabled={user.disabled}>
          /2
        </button>
      </div>
      <div className="bottomCard">
        <span className="steps">steps: {user.steps}</span>
        <button className="btnLeave" onClick={()=>btnLeaves(user)} disabled={user.disabled}>leave</button>
      </div>
    </div>
  );
};

export default UserCard;


