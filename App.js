import "./App.css";
import { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col, Button, Form, ListGroup, Card } from "react-bootstrap";

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  // ✅ Load saved todos when the app starts
  useEffect(() => {
    const savedTodos = JSON.parse(localStorage.getItem("todos"));
    if (savedTodos) {
      setTodos(savedTodos);
    }
  }, []);

  // ✅ Save todos every time the list changes
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTask = () => {
    if (task.trim() === "") return;
    setTodos([...todos, task]);
    setTask("");
  };

  const deleteTask = (index) => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  };

  const appStyle = {
    backgroundColor: darkMode ? "#121212" : "#f8f9fa",
    color: darkMode ? "#f8f9fa" : "#212529",
    minHeight: "100vh",
    transition: "all 0.3s ease",
  };

  return (
    <div style={appStyle}>
      <Container className="pt-5">
        <Row className="justify-content-center">
          <Col md={6}>
            <Card
              className={`shadow-lg p-4 ${
                darkMode ? "bg-dark text-light" : "bg-light text-dark"
              }`}
            >
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h2 className="text-primary">📝 React Todo App</h2>
                <Button
                  variant={darkMode ? "light" : "dark"}
                  onClick={() => setDarkMode(!darkMode)}
                >
                  {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
                </Button>
              </div>

              <Form
                onSubmit={(e) => {
                  e.preventDefault();
                  addTask();
                }}
              >
                <Form.Group className="d-flex">
                  <Form.Control
                    type="text"
                    placeholder="Enter your task..."
                    value={task}
                    onChange={(e) => setTask(e.target.value)}
                    className={darkMode ? "bg-secondary text-light" : ""}
                  />
                  <Button variant="primary" className="ms-2" onClick={addTask}>
                    Add
                  </Button>
                </Form.Group>
              </Form>

              <ListGroup className="mt-4">
                {todos.length === 0 ? (
                  <p className="text-center text-muted mt-3">
                    No tasks yet 😴
                  </p>
                ) : (
                  todos.map((todo, index) => (
                    <ListGroup.Item
                      key={index}
                      className={`d-flex justify-content-between align-items-center ${
                        darkMode ? "bg-secondary text-light" : ""
                      }`}
                    >
                      {todo}
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => deleteTask(index)}
                      >
                        ❌ Delete
                      </Button>
                    </ListGroup.Item>
                  ))
                )}
              </ListGroup>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default App;
