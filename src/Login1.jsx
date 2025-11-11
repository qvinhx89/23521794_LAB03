import { useState } from 'react';

function Login1() {
  const [username, setUsername] = useState("");

  const handleChange = (event) => {
    setUsername(event.target.value);
  };

  return (
    <div>
      <h3>Controlled Input</h3>
      <label>
        Username:
        <input
          type="text"
          value={username}
          onChange={handleChange}
        />
      </label>
      <p>You are typing: {username}</p>
    </div>
  );
}

export default Login1;
