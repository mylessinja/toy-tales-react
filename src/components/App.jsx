import { useEffect, useState } from "react";
import ToyCard from "./ToyCard";
import ToyForm from "./ToyForm";

function App() {
  const [toys, setToys] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/toys")
      .then(res => res.json())
      .then(data => setToys(data));
  }, []);

  function handleAddToy(toy) {
    fetch("http://localhost:3000/toys", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...toy, likes: 0 })
    })
      .then(res => res.json())
      .then(newToy => setToys([...toys, newToy]));
  }

  function handleLike(toy) {
    fetch(`http://localhost:3000/toys/${toy.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ likes: toy.likes + 1 })
    })
      .then(res => res.json())
      .then(updatedToy => {
        setToys(toys.map(t => t.id === updatedToy.id ? updatedToy : t));
      });
  }

  function handleDelete(id) {
    fetch(`http://localhost:3000/toys/${id}`, {
      method: "DELETE"
    }).then(() => {
      setToys(toys.filter(toy => toy.id !== id));
    });
  }

  return (
    <div>
      <h1>🐶 Toy Tales</h1>

      <ToyForm onAddToy={handleAddToy} />

      <div className="toy-container">
        {toys.map(toy => (
          <ToyCard
            key={toy.id}
            toy={toy}
            onLike={handleLike}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
}

export default App;