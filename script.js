const btn = document.getElementById('btn-hello');
const out = document.getElementById('output');

const BACKEND_URL = 'http://localhost:5000';

btn.addEventListener('click', async () => {
  try {
    const res = await fetch(`${BACKEND_URL}/api/hello`);
    const data = await res.json();
    out.textContent = JSON.stringify(data, null, 2);
  } catch (err) {
    out.textContent = 'Greška: ' + err.message;
  }
});
