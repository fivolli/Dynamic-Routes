import { Link } from "react-router-dom";

export default function UserCard({ user }) {
  return (
    <div className="user-card">
      <div className="user-card__content">
        <h2 className="user-card__name">{user.name}</h2>

        <div className="user-card__row">
          <span className="user-card__label">Username:</span>
          <span className="user-card__value">{user.username}</span>
        </div>

        <div className="user-card__row">
          <span className="user-card__label">Email:</span>
          <span className="user-card__value">{user.email}</span>
        </div>

        <div className="user-card__row">
          <span className="user-card__label">Phone:</span>
          <span className="user-card__value">{user.phone}</span>
        </div>
      </div>

      <Link className="user-card__btn" to={`/users/${user.id}`}>
        Подробнее →
      </Link>
    </div>
  );
}
