import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  const goToUser = () => {
    navigate("/user/2");
  };

  return (
    <div>
      <h2>Home</h2>
      <button onClick={goToUser}>
        Перейти к пользователю с id = 2
      </button>
    </div>
  );
}

export default Home;
