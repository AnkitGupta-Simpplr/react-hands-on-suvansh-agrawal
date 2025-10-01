import React, { useState, useEffect } from "react";
import Pagination from "./Pagination";

interface User {
  name: {
    first: string;
    last: string;
  };
  email: string;
  picture: {
    thumbnail: string;
  };
}

export const PaginationApp: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [currentPage] = useState<number>(0);
  const itemsPerPage = 5;

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      // TODO: API logic goes here
      const data = { results: [] };
      setUsers([...users, ...data.results]);
      setLoading(false);
    };

    fetchUsers();
  }, [currentPage]);

  return (
    <div className="App">
      <h1>Pagination</h1>
      <ul className="user-list">
        {users.map((user, index) => (
          <li key={index} className="user-item">
            <img
              src={user.picture.thumbnail}
              alt="User"
              className="user-avatar"
            />
            <div className="user-info">
              <p className="user-name">{`${user.name.first} ${user.name.last}`}</p>
              <p className="user-email">{user.email}</p>
            </div>
          </li>
        ))}
      </ul>
      {loading && <div className="loading">loading...</div>}
      {!loading && (
        <Pagination
          totalItems={0} // Replace with your number assuming these are all the items in data base
          itemsPerPage={itemsPerPage}
          currentPage={currentPage}
          onPageChange={() => undefined}
        />
      )}
    </div>
  );
};
