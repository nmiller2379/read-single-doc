import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import CreateTodo from "./pages/CreateTodo/CreateTodo";
import ReadTodo from "./pages/ReadTodo/ReadTodo";
import Home from "./pages/Home/Home";

export default function App() {
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create-todo" element={<CreateTodo />} />
          <Route path="/todos/:id" element={<ReadTodo />} />
        </Routes>
      </Router>
    </div>
  );
}
