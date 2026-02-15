import { useEffect, useState } from "react";
import UserCard from "../components/UserCard";

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const start = Date.now();

    fetch("https://jsonplaceholder.typicode.com/users")
      .then((r) => r.json())
      .then((data) => {
        const left = 500 - (Date.now() - start);
        setTimeout(() => {
          setUsers(data);
          setLoading(false);
        }, left > 0 ? left : 0);
      });
  }, []);

  if (loading) return <div className="ui ui--loading">Loading...</div>;

  return (
    <div className="page">
      <h1 className="page__title">Users</h1>
      <div className="users-grid">
        {users.map((u) => (
          <UserCard key={u.id} user={u} />
        ))}
      </div>
    </div>
  );
}
