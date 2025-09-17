// Traffic chart
const ctx = document.getElementById('trafficChart').getContext('2d');
const trafficChart = new Chart(ctx, {
  type: 'line',
  data: {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    datasets: [{
      label: 'Traffic Packets',
      data: [120, 180, 150, 220, 300],
      borderColor: '#2563eb',
      backgroundColor: 'rgba(37, 99, 235, 0.2)',
      fill: true,
      tension: 0.3
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: {
        labels: { color: '#f1f5f9' }
      }
    },
    scales: {
      x: { ticks: { color: '#f1f5f9' } },
      y: { ticks: { color: '#f1f5f9' } }
    }
  }
});

// Alerts section
let alerts = [
  "⚠️ Suspicious IP detected: 192.168.1.5",
  "⚠️ Port scan attempt detected from 10.0.0.12",
  "⚠️ Possible malware traffic from device IoT-Camera-3"
];

const alertList = document.getElementById("alert-list");
alertList.innerHTML = "";
alerts.forEach(alert => {
  let li = document.createElement("li");
  li.textContent = alert;
  li.style.color = "#ef4444"; // red warning
  alertList.appendChild(li);
});
