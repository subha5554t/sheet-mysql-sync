function handleEdit(e) {
  const sheet = e.source.getActiveSheet();
  const row = e.range.getRow();

  // Ignore header row
  if (row === 1) return;

  const values = sheet.getRange(row, 1, 1, 4).getValues()[0];

  // Generate UUID if missing
  if (!values[0]) {
    values[0] = Utilities.getUuid();
    sheet.getRange(row, 1).setValue(values[0]);
  }

  const payload = {
    row_id: values[0],
    data: {
      name: values[1],
      salary: values[2],
      department: values[3]
    }
  };

  UrlFetchApp.fetch(
    "https://phoniatric-superbelievably-courtney.ngrok-free.dev/sync/from-sheet",
    {
      method: "post",
      contentType: "application/json",
      payload: JSON.stringify(payload)
    }
  );
}
