const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// 🔹 CONEXIÓN A MYSQL - CAMBIA si tu contraseña es diferente
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',          // tu usuario de MySQL
    password: '',          // si tienes contraseña, escríbela aquí; si no, déjalo vacío
    database: 'sistema_demeritos'
});

db.connect(err => {
    if (err) {
        console.error('❌ Error conectando a MySQL:', err);
        return;
    }
    console.log('✅ Conectado a MySQL');
});

// ---------- ENDPOINTS ----------
app.get('/api/estudiantes', (req, res) => {
    const sql = `
        SELECT e.*, COALESCE(SUM(t.puntos), 0) AS total_puntos
        FROM estudiantes e
        LEFT JOIN transacciones t ON e.id = t.estudiante_id
        GROUP BY e.id
        ORDER BY e.code, e.name
    `;
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

app.get('/api/estudiantes/:id/transacciones', (req, res) => {
    const id = req.params.id;
    const sql = 'SELECT * FROM transacciones WHERE estudiante_id = ? ORDER BY id DESC';
    db.query(sql, [id], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

app.post('/api/estudiantes', (req, res) => {
    const { name, code, specialtyCode, specialtyName, year, section, nie } = req.body;
    const sql = `
        INSERT INTO estudiantes (name, code, specialtyCode, specialtyName, year, section, nie)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `;
    db.query(sql, [name, code, specialtyCode, specialtyName, year, section, nie], (err, result) => {
        if (err) {
            console.error('❌ Error al insertar:', err);
            if (err.code === 'ER_DUP_ENTRY') {
                return res.status(400).json({ error: 'El NIE ya está registrado' });
            }
            return res.status(500).json({ error: err.message });
        }
        console.log('✅ Alumno insertado con ID:', result.insertId);
        res.status(201).json({ id: result.insertId, ...req.body });
    });
});

app.post('/api/estudiantes/:id/demerito', (req, res) => {
    const id = req.params.id;
    const { causa, fecha } = req.body;
    const sql = 'INSERT INTO transacciones (estudiante_id, tipo, causa_motivo, fecha, puntos) VALUES (?, "demerit", ?, ?, 1)';
    db.query(sql, [id, causa, fecha], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ success: true, transactionId: result.insertId });
    });
});

app.post('/api/estudiantes/:id/redimir', (req, res) => {
    const id = req.params.id;
    const { motivo, fecha } = req.body;
    const checkSql = 'SELECT COALESCE(SUM(puntos), 0) AS total FROM transacciones WHERE estudiante_id = ?';
    db.query(checkSql, [id], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        if (rows[0].total <= 0) {
            return res.status(400).json({ error: 'No hay deméritos para redimir' });
        }
        const sql = 'INSERT INTO transacciones (estudiante_id, tipo, causa_motivo, fecha, puntos) VALUES (?, "redemption", ?, ?, -1)';
        db.query(sql, [id, `Redención: ${motivo}`, fecha], (err2, result) => {
            if (err2) return res.status(500).json({ error: err2.message });
            res.json({ success: true, transactionId: result.insertId });
        });
    });
});

app.delete('/api/transacciones/:id', (req, res) => {
    const id = req.params.id;
    db.query('DELETE FROM transacciones WHERE id = ?', [id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ success: true });
    });
});

app.delete('/api/estudiantes/:id', (req, res) => {
    const id = req.params.id;
    const checkSql = 'SELECT COALESCE(SUM(puntos), 0) AS total FROM transacciones WHERE estudiante_id = ?';
    db.query(checkSql, [id], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        if (rows[0].total > 0) {
            return res.status(400).json({ error: 'No se puede eliminar, tiene deméritos' });
        }
        db.query('DELETE FROM estudiantes WHERE id = ?', [id], (err2) => {
            if (err2) return res.status(500).json({ error: err2.message });
            res.json({ success: true });
        });
    });
});

app.get('/api/estudiantes/buscar/:nie', (req, res) => {
    const nie = req.params.nie;
    const sql = `
        SELECT e.*, COALESCE(SUM(t.puntos), 0) AS total_puntos
        FROM estudiantes e
        LEFT JOIN transacciones t ON e.id = t.estudiante_id
        WHERE e.nie = ?
        GROUP BY e.id
    `;
    db.query(sql, [nie], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        if (results.length === 0) return res.status(404).json({ error: 'No encontrado' });
        res.json(results[0]);
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});

group.students.forEach(student => {
  const total = student.total_puntos || 0;
  const isSelected = (currentSelectedStudentId === student.id);
  html += `
    <div class="student-card ${isSelected ? 'selected' : ''}" data-id="${student.id}">
      <div class="student-info">
        <h4>${escapeHtml(student.name)} <span style="font-size:0.6rem; background:#e9ecef; padding:2px 8px; border-radius:20px;">#${student.id}</span></h4>
        ...
      </div>
    </div>
  `;
});
