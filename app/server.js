const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// In-memory "member" data — fictional demo data only, unrelated to any real person
const members = [
  { id: 1, name: 'Laura Kim', points: 4200, tier: 'Gold', target: 5000 },
  { id: 2, name: 'David Chen', points: 1150, tier: 'Silver', target: 2000 },
  { id: 3, name: 'Maya Osei', points: 8900, tier: 'Platinum', target: 10000 },
];

app.get('/', (req, res) => {
  const tierStyle = {
    Gold:     { line: '#c98a3b', label: 'Gold' },
    Silver:   { line: '#9aa3ad', label: 'Silver' },
    Platinum: { line: '#7d8ea3', label: 'Platinum' },
  };

  const cards = members.map(m => {
    const pct = Math.min(100, Math.round((m.points / m.target) * 100));
    const style = tierStyle[m.tier];
    return `
    <div class="card">
      <div class="card-top">
        <span class="tier" style="color:${style.line}">${style.label}</span>
        <span class="stripe" style="background:${style.line}"></span>
      </div>
      <div class="name">${m.name}</div>
      <div class="points">${m.points.toLocaleString()}<span class="unit">pts</span></div>
      <div class="progress-track">
        <div class="progress-fill" style="width:${pct}%;background:${style.line}"></div>
      </div>
      <div class="progress-label">${pct}% to next tier (${m.target.toLocaleString()} pts)</div>
    </div>`;
  }).join('');

  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Loyalty Rewards Platform</title>
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@500;600&family=Inter:wght@400;500;600&display=swap');
        * { box-sizing: border-box; }
        body {
          font-family: 'Inter', -apple-system, sans-serif;
          background: #14171f;
          background-image: radial-gradient(circle at 15% 10%, #1c2030 0%, #14171f 55%);
          margin: 0;
          padding: 56px;
          min-height: 100vh;
        }
        h1 {
          font-family: 'Fraunces', serif;
          font-weight: 600;
          color: #f2ede3;
          font-size: 32px;
          margin: 0 0 4px 0;
          letter-spacing: -0.5px;
        }
        p.sub { color: #7a8296; margin: 0 0 28px 0; font-size: 14px; }
        .badge {
          display: inline-flex; align-items: center; gap: 6px;
          background: #1b2e22; color: #6fcf97;
          padding: 5px 14px; border-radius: 999px; font-size: 12.5px;
          margin-bottom: 32px; font-weight: 500;
        }
        .badge::before { content: '●'; font-size: 9px; }
        .grid { display: flex; flex-wrap: wrap; gap: 20px; }
        .card {
          background: #1b1f2a;
          border: 1px solid #2a2f3d;
          border-radius: 16px;
          padding: 24px 26px;
          width: 240px;
          position: relative;
          overflow: hidden;
        }
        .card-top {
          display: flex; justify-content: space-between; align-items: center;
          margin-bottom: 18px;
        }
        .tier {
          font-size: 12px; font-weight: 600; letter-spacing: 1.5px; text-transform: uppercase;
        }
        .stripe { width: 28px; height: 4px; border-radius: 2px; }
        .name { color: #e9e6df; font-size: 16px; margin-bottom: 10px; font-weight: 500; }
        .points {
          font-family: 'Fraunces', serif;
          color: #f2ede3; font-size: 34px; font-weight: 600; line-height: 1;
          margin-bottom: 16px;
        }
        .unit { font-family: 'Inter', sans-serif; font-size: 13px; color: #7a8296; margin-left: 6px; font-weight: 400; }
        .progress-track {
          background: #262c3a; height: 6px; border-radius: 3px; overflow: hidden; margin-bottom: 8px;
        }
        .progress-fill { height: 100%; border-radius: 3px; }
        .progress-label { font-size: 11.5px; color: #7a8296; }
      </style>
    </head>
    <body>
      <h1>Loyalty Rewards Platform</h1>
      <p class="sub">Member dashboard — build v${process.env.APP_VERSION || 'dev'}</p>
      <span class="badge">Service healthy</span>
      <div class="grid">${cards}</div>
    </body>
    </html>
  `);
});

app.get('/healthz', (req, res) => res.status(200).send('ok'));

app.get('/members', (req, res) => res.json(members));

app.get('/members/:id', (req, res) => {
  const member = members.find(m => m.id === Number(req.params.id));
  if (!member) return res.status(404).json({ error: 'not found' });
  res.json(member);
});

app.listen(PORT, () => {
  console.log(`loyalty-rewards-api listening on port ${PORT}`);
});
