import { use, useState } from "react";
import AddUsers from "./AddUsers";
import MainGame from "./MainGame";
import Winers from "./Winers";
import ShowUser from "./ShowUser";

const MainGet100 = () => {
  const [status, setStatus] = useState(0)
  const [users, setUsers] = useState([])
  const [disabled, setDisabled] = useState(true)
  const [winers,setWiners]=useState([])
  const [valueName,setValueName]=useState("")

  const addUser = (name) => {
    const obj = {
      id: users.length + 1,
      name,
      steps: 0,
      num: Math.floor(Math.random() * 100),
      disabled: disabled,
      win: false,
    };
    setUsers([...users, obj]);
  };

 


  const nextUser=(user)=>{
    if (users.length === 0) return null;
    const currentIndex = users.findIndex(u => u.id === user.id)
    let nextIndex = currentIndex

    for (let i = 0; i < users.length; i++) {
      nextIndex = (nextIndex + 1) % users.length
      if (!users[nextIndex].win){
        return nextIndex
      }
    }
    return null
  }
  
   const btnLeaves=(user)=>{
      const filterUsers=users.filter(u=>u.id!==user.id)
      if(filterUsers.length===0){
        setUsers(filterUsers)
        return
      }
      const currentIndex=users.findIndex(u=>u.id===user.id)
      let nextIndex = -1
      for (let i = 1; i <= users.length; i++) {
        const index = (currentIndex + i) % users.length //חיפוש האיבר הבאה במערך הישן 
        const next = filterUsers.findIndex(u => u.id === users[index].id)//חיפוש האיבר הבאה במערך החדש 
        if (next !== -1 && !filterUsers[next].win) {
          nextIndex = next;
          break;
        }
      }

      const updatedUsers = filterUsers.map((u, i) => {
      if(i===nextIndex)
        return{...u,disabled:false}
      return {...u,disabled:true}
      });

      setUsers(updatedUsers)
    }


  const startGameClick = () => {
    setStatus(2);
    const usersMap = users.map((user) => {
      if (user.id === 1) {
        return { ...user, disabled: false };
      } else return user;
    });
    setUsers(usersMap)
  }
    const newGame= () =>{
      setStatus(0)
      setUsers([])
      setWiners([])
    }

  return (
    <>
      <div className="topBar">
        <h1>Get to 100</h1>
        <div className="menuButtons">
          {<button onClick={() => setStatus(1)} disabled={status!==0}>Add users</button>}
          {<button onClick={() => startGameClick()} disabled={!(users.length>=1 && status===1)}>Start game</button>}
          <button onClick={()=> newGame()} disabled={status!==2}>New game</button>
        </div>
      </div>
      {status === 1 && <AddUsers addUser={addUser} valueName={valueName} setValueName={setValueName}/>}
      
      <div className="gameContainer">
        <div className="usersList">
          {users.length>0 && <ShowUser users={users} />}
          {winers.length>0 && <Winers winers={winers}/>}
        </div>
        <div className="gameArea">
          {status === 2 && <MainGame users={users}  setUsers={setUsers} winers={winers} setWiners={setWiners} btnLeaves={btnLeaves} nextUser={nextUser}/>}
        </div>
      </div>
    </>
  );
};
export default MainGet100;
