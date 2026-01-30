const db = require("../db");

async function syncFromSheet(row_id, data) {
  const { name, salary, department } = data;

  const sql = `
    INSERT INTO sheet_data (row_id, name, salary, department, _source)
    VALUES (?, ?, ?, ?, 'sheet')
    ON DUPLICATE KEY UPDATE
      name = VALUES(name),
      salary = VALUES(salary),
      department = VALUES(department),
      _source = 'sheet'
  `;

  await db.query(sql, [row_id, name, salary, department]);
}

module.exports = { syncFromSheet };
