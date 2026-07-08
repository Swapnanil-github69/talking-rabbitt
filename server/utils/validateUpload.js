function validateFile(file) {
  if (!file) {
    throw new Error('No file uploaded');
  }
  const allowed = ['.csv', '.xls', '.xlsx'];
  const lower = file.originalname.toLowerCase();
  const valid = allowed.some((ext) => lower.endsWith(ext));
  if (!valid) {
    throw new Error('Unsupported file type. Only CSV, XLS, and XLSX are allowed.');
  }
  if (file.size > 50 * 1024 * 1024) {
    throw new Error('File is too large. Maximum size is 50MB.');
  }
}

module.exports = { validateFile };
