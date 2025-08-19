import { useState } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [user, setUser] = useState("");

  const handleChange = () => {
    setUsers([...users, user]);
    setUser("");
  };

  return (
    <>
      <h1>Hello</h1>
      <br />
      <h2>Total Users : {users.length}</h2>
      <h2>Last User : {users[users.length - 1]}</h2>
      <h2>Unique User : {[...new Set(users)].length}</h2>
      <br />
      <br />
      <input
        value={user}
        onChange={(e) => setUser(e.target.value)}
        type="text"
        placeholder="enter name"
      />
      <br />
      <br />
      <button onClick={handleChange}>Add User</button>
      <br />
      <br />
      <ul>
        {users &&
          users.map((user, index) => {
            return <li key={index}>{user}</li>;
          })}
      </ul>
    </>
  );
}

export default App;
