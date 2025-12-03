import { useState } from "react";

const AddUsers = ({ addUser ,valueName, setValueName}) => {
  const [name, setName] = useState("");
  return (
    <div style={{ marginTop: "50px" }}>
      <div className="addUserContainer">
        Enter the user name <br />
        <input
          onChange={(e) => {
            setName(e.target.value);
            setValueName(e.target.value)
          }}
          type="text"
          placeholder="Enter your name"
          value={valueName}
        />
        <button
          onClick={() => {
            if(valueName!=""){
            addUser(name)
            setValueName("")
            }
          }}
        >
          Add User
        </button>
      </div>
    </div>
  );
};
export default AddUsers;
