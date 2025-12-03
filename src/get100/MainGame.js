import UserCard from "./UserCard";
import WinerCard from "./WinerCard";
const MainGame = ({ users,setUsers,winers,setWiners,btnLeaves, nextUser}) => {
  return (
    <>
      
      {users.map((user) => {
        if(!user.win)
          return <UserCard user={user} users={users} setUsers={setUsers} winers={winers} setWiners={setWiners} btnLeaves={btnLeaves} nextUser={nextUser}/>
        return <WinerCard user={user} users={users} setUsers={setUsers} winers={winers} setWiners={setWiners}/>
      }
      )}
    </>
  );
};
export default MainGame;
