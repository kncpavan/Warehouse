const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const db = new sqlite3.Database("warehouse.db");

db.serialize(() => {
  db.run(
    "CREATE TABLE IF NOT EXISTS warehouse_capacity (size TEXT PRIMARY KEY, total_capacity INTEGER, used_capacity INTEGER)"
  );

  db.run(
    "CREATE TABLE IF NOT EXISTS packages (id INTEGER PRIMARY KEY AUTOINCREMENT, size TEXT)"
  );

  db.get("SELECT COUNT(*) as count FROM warehouse_capacity", (err, row) => {
    if (row.count === 0) {
      db.run("INSERT INTO warehouse_capacity VALUES ('Small', 100, 0)");
      db.run("INSERT INTO warehouse_capacity VALUES ('Medium', 50, 0)");
      db.run("INSERT INTO warehouse_capacity VALUES ('Large', 20, 0)");
    }
  });
});

app.post("/packages", (req, res) => {
  const { size } = req.body;

  db.get(
    "SELECT * FROM warehouse_capacity WHERE size = ?",
    [size],
    (err, row) => {
      if (!row) {
        return res.json({ message: "Invalid size" });
      }

      if (row.used_capacity >= row.total_capacity) {
        return res.json({ message: "No space available" });
      }

      db.run("INSERT INTO packages (size) VALUES (?)", [size]);

      db.run(
        "UPDATE warehouse_capacity SET used_capacity = used_capacity + 1 WHERE size = ?",
        [size]
      );

      res.json({ message: "Package added" });
    }
  );
});

app.delete("/packages/:id", (req, res) => {
  const id = req.params.id;

  db.get("SELECT * FROM packages WHERE id = ?", [id], (err, row) => {
    if (!row) {
      return res.json({ message: "Package not found" });
    }

    db.run("DELETE FROM packages WHERE id = ?", [id]);

    db.run(
      "UPDATE warehouse_capacity SET used_capacity = used_capacity - 1 WHERE size = ?",
      [row.size]
    );

    res.json({ message: "Package removed" });
  });
});

app.get("/capacity", (req, res) => {
  db.all("SELECT * FROM warehouse_capacity", (err, rows) => {
    res.json(rows);
  });
});

app.get("/packages", (req, res) => {
  db.all("SELECT * FROM packages", (err, rows) => {
    res.json(rows);
  });
});

app.listen(5000);