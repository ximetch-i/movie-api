# Movie API

API REST sencilla de una plataforma de películas, construida con **Node.js**, **Express** y **SQLite3**.

## Tecnologías

- Node.js
- Express
- SQLite3

## Instalación

```bash
git clone <URL-de-tu-repo>
cd movie-api
npm install
```

## Uso

```bash
npm start
```

El servidor corre en `http://localhost:3000`.

## Endpoints

| Método | Endpoint          | Descripción                  |
|--------|-------------------|-------------------------------|
| GET    | /api/movies       | Listar todas las películas    |
| GET    | /api/movies/:id   | Obtener una película por ID   |
| POST   | /api/movies       | Crear una nueva película      |
| PUT    | /api/movies/:id   | Actualizar una película       |
| DELETE | /api/movies/:id   | Eliminar una película         |

## Ejemplo de body (POST / PUT)

```json
{
  "title": "Interstellar",
  "director": "Christopher Nolan",
  "year": 2014,
  "genre": "Ciencia ficción",
  "rating": 8.7
}
```

## Notas

- La base de datos `movies.db` se crea automáticamente al iniciar el servidor.
- Puedes probar los endpoints con Postman, Thunder Client o `curl`.
