const express = require('express');
const cors = require('cors');
const db = require('./database');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// GET - Obtener todas las películas
app.get('/api/movies', (req, res) => {
  db.all('SELECT * FROM movies', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// GET - Obtener una película por ID
app.get('/api/movies/:id', (req, res) => {
  db.get('SELECT * FROM movies WHERE id = ?', [req.params.id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(404).json({ message: 'Película no encontrada' });
    res.json(row);
  });
});

// POST - Crear una nueva película
app.post('/api/movies', (req, res) => {
  const { title, director, year, genre, rating } = req.body;

  if (!title) {
    return res.status(400).json({ error: 'El título es obligatorio' });
  }

  const sql = `INSERT INTO movies (title, director, year, genre, rating) VALUES (?, ?, ?, ?, ?)`;
  db.run(sql, [title, director, year, genre, rating], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ id: this.lastID, title, director, year, genre, rating });
  });
});

// PUT - Actualizar una película existente
app.put('/api/movies/:id', (req, res) => {
  const { title, director, year, genre, rating } = req.body;

  const sql = `
    UPDATE movies 
    SET title = ?, director = ?, year = ?, genre = ?, rating = ?
    WHERE id = ?
  `;
  db.run(sql, [title, director, year, genre, rating, req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0) return res.status(404).json({ message: 'Película no encontrada' });
    res.json({ message: 'Película actualizada correctamente' });
  });
});

// DELETE - Eliminar una película
app.delete('/api/movies/:id', (req, res) => {
  db.run('DELETE FROM movies WHERE id = ?', [req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0) return res.status(404).json({ message: 'Película no encontrada' });
    res.json({ message: 'Película eliminada correctamente' });
  });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
