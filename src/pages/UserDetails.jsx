import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

export default function UserDetails() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const start = Date.now();

    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((r) => r.json())
      .then((data) => {
        const left = 500 - (Date.now() - start);
        setTimeout(() => {
          setUser(data);
          setLoading(false);
        }, left > 0 ? left : 0);
      });
  }, [id]);

  if (loading) return <div className="ui ui--loading">Loading...</div>;

  return (
    <div className="page">
      <div className="page__header page__header--row">
        <h1 className="page__title">User Details</h1>
        <Link className="back-link" to="/users">← Назад</Link>
      </div>

      <div className="details">
        <div className="details__card">
          <div className="details__row">
            <span className="details__label">id</span>
            <span className="details__value">{user.id}</span>
          </div>
          <div className="details__row">
            <span className="details__label">name</span>
            <span className="details__value">{user.name}</span>
          </div>
          <div className="details__row">
            <span className="details__label">username</span>
            <span className="details__value">{user.username}</span>
          </div>
          <div className="details__row">
            <span className="details__label">email</span>
            <span className="details__value">{user.email}</span>
          </div>
          <div className="details__row">
            <span className="details__label">phone</span>
            <span className="details__value">{user.phone}</span>
          </div>
          <div className="details__row">
            <span className="details__label">website</span>
            <span className="details__value">{user.website}</span>
          </div>
          <div className="details__row">
            <span className="details__label">company.name</span>
            <span className="details__value">{user.company.name}</span>
          </div>
          <div className="details__row">
            <span className="details__label">address.city</span>
            <span className="details__value">{user.address.city}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
