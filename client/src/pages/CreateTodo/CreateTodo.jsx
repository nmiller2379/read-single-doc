import Header from "../../components/Header/Header.jsx";
import Button from "../../components/Button/Button.jsx";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function CreateTodo() {
  const [title, setTitle] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
    axios
      .post("http://localhost:5000/api/v1/todos", { title })
      .then((response) => {
        console.log("Todo created:", response.data);
        const id = response.data._id;
        setTitle("");
        navigate(`/todos/${id}`);
      })
      .catch((error) => {
        console.error("There was an error creating the todo!", error);
      });
  };
  return (
    <>
      <Header text="Create a New Todo" />
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="title">Title</label>
          <input
            type="text"
            id="title"
            name="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div>
          <Button text="Create Todo" />
        </div>
      </form>
    </>
  );
}
