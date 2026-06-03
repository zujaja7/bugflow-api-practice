const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());
let bugs = [];

app.get("/bugs", (req, res) => {
  res.json(bugs);
});

app.post("/bugs", (req, res) => {
  const newBug = {
    id: Date.now(),
    title: req.body.title,
    description: req.body.description,
  };

  bugs.push(newBug);

  res.status(201).json(newBug);
});

app.patch("/bugs/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const bug = bugs.find((bug) => bug.id === id);

  if (!bug) {
    res.status(404).json({ message: "Bug not found" });
    return;
  }

  bug.title = req.body.title;
  bug.description = req.body.description;

  res.json(bug);
});

app.delete("/bugs/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const bugIndex = bugs.findIndex((bug) => bug.id === id);

  if (bugIndex === -1) {
    res.status(404).json({ message: "Bug not found" });
    return;
  }

  bugs.splice(bugIndex, 1);

  res.json({ message: "Bug deleted" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
