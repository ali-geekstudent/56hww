import React from "react";
import { useParams } from "react-router-dom";

const users = {
  1: { name: "Иван", email: "ivan@mail.com" },
  2: { name: "Анна", email: "anna@mail.com" },
  3: { name: "Сергей", email: "sergey@mail.com" },
};

function User() {
  const { id } = useParams();
  const user = users[id];

  if (!user) {
    return <p>Пользователь не найден</p>;
  }

  return (
    <div>
      <h2>Пользователь #{id}</h2>
      <p>Имя: {user.name}</p>
      <p>Email: {user.email}</p>
    </div>
  );
}

export default User;
