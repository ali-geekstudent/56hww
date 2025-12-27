import React from "react";
import { useSearchParams } from "react-router-dom";

const users = ["Иван", "Анна", "Сергей", "Мария"];

function About() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("search") || "";

  const filteredUsers = users.filter((name) =>
    name.toLowerCase().includes(query.toLowerCase())
  );

  const handleChange = (e) => {
    setSearchParams({ search: e.target.value });
  };

  return (
    <div>
      <h2>About</h2>

      <input
        type="text"
        placeholder="Поиск по имени"
        value={query}
        onChange={handleChange}
      />

      <ul>
        {filteredUsers.map((user) => (
          <li key={user}>{user}</li>
        ))}
      </ul>
    </div>
  );
}

export default About;
