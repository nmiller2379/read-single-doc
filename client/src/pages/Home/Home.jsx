import React from "react";
import Header from "../../components/Header/Header.jsx";
import Button from "../../components/Button/Button.jsx";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div>
      <Header text="Welcome to the Home page" />
      <p>In this app you can create todos and then see your most recent todo</p>
      <Button text="Create a Todo" onClick={() => navigate("/create-todo")} />
    </div>
  );
}
