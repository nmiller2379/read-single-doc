import { useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../components/Header/Header.jsx";
import Button from "../../components/Button/Button.jsx";

export default function ReadTodo() {
  const { id } = useParams();
  const [todo, setTodo] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/v1/todos/${id}`)
      .then((response) => {
        setTodo(response.data);
      })
      .catch((error) => {
        console.error("There was an error fetching the todo!", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  const navigate = useNavigate();

  return (
    <div>
      <Header text="Your most recent todo" />
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div>
          <h2>{todo.title}</h2>
        </div>
      )}
      <Button
        text="Create another todo"
        onClick={() => navigate("/create-todo")}
      />
    </div>
  );
}
