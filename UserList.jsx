import React from "react";

const UserList = ({ users }) => {
  return (
    <div>
      <h3>Showing products: {users.length}</h3>

      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <strong>{user.name}</strong> - {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;
