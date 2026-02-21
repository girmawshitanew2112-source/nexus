const processes = [
  { name: "Kernel Task", load: 2.1 },
  { name: "Web Browser", load: 14.5 },
  { name: "Code Editor", load: 8.2 },
  { name: "Docker Desktop", load: 12.0 },
  { name: "Database", load: 4.3 },
];

function updateMetrics() {
  const cpu = Math.floor(Math.random() * 100);
  const mem = Math.floor(Math.random() * 100);

  document.getElementById("cpu-circle").style.setProperty("--percent", cpu);
  document.getElementById("cpu-val").innerText = `${cpu}%`;

  document.getElementById("mem-circle").style.setProperty("--percent", mem);
  document.getElementById("mem-val").innerText = `${mem}%`;

  const tbody = document.getElementById("process-body");
  tbody.innerHTML = processes
    .map(
      (p) => `
        <tr>
            <td>${p.name}</td>
            <td>${(p.load + Math.random() * 2).toFixed(1)}%</td>
            <td style="color: var(--accent)">Running</td>
        </tr>
    `,
    )
    .join("");
}

setInterval(updateMetrics, 2000);
updateMetrics();
