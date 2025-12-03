
const ShowUser = ({users}) => {
  return (<>
    <h3>Users</h3>
    {users.map(user=><div>{user.name}    {user.num}</div>)}
    </>
  )
}

export default ShowUser