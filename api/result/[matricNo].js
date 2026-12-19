const path = require('path');
const xlsx = require('xlsx');

let cachedRows;

function loadRows() {
  if (cachedRows) return cachedRows;

  const workbookPath = path.join(process.cwd(), 'data', 'results.xlsx');
  const workbook = xlsx.readFile(workbookPath);
  const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
  cachedRows = xlsx.utils.sheet_to_json(firstSheet, { defval: '' });
  return cachedRows;
}

module.exports = (req, res) => {
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  res.setHeader('X-Content-Type-Options', 'nosniff');

  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const matricNo = String(req.query.matricNo || '').trim();
  if (!matricNo) {
    return res.status(400).json({ message: 'Please provide a matriculation number.' });
  }

  try {
    const rows = loadRows();
    const student = rows.find((row) =>
      String(row['Matric No'] ?? '').trim() === matricNo
    );

    if (!student) {
      return res.status(404).json({ message: 'Matric No not found!' });
    }

    // Return only the fields displayed by the existing frontend.
    return res.status(200).json({
      'Matric No': student['Matric No'] ?? '',
      Name: student.Name ?? '',
      'CA/40': student['CA/40'] ?? '',
      'Q1/30': student['Q1/30'] ?? '',
      'Q2/30': student['Q2/30'] ?? '',
      'Q3/30': student['Q3/30'] ?? '',
      'Total/90': student['Total/90'] ?? '',
      'Total/60': student['Total/60'] ?? '',
      'Total/100': student['Total/100'] ?? ''
    });
  } catch (error) {
    console.error('Unable to retrieve examination result:', error);
    return res.status(500).json({ message: 'Unable to retrieve results at this time.' });
  }
};
