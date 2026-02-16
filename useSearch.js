import { useState, useEffect } from "react";

const useSearch = (users, searchTerm) => {
  const [filteredUsers, setFilteredUsers] = useState([]);

  useEffect(() => {
    const result = users.filter((user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredUsers(result);
  }, [users, searchTerm]);

  return filteredUsers;
};

export default useSearch;
