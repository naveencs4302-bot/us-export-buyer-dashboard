const leads = [
  { company: "Lone Star Artisan Decor", contact: "Sarah M. (Head Buyer)", location: "Houston, TX", source: "Google Maps", emailValid: true, aiTag: "Retail Showroom", outreach: "Sent + PDF" },
  { company: "Zenith Sound & Wellness Imports", contact: "David K. (Purchaser)", location: "Los Angeles, CA", source: "ImportYeti", emailValid: true, aiTag: "High-Fit Buyer", outreach: "Sent + PDF" },
  { company: "Boho Living Wholesale Co.", contact: "Rachel T. (Category Mgr)", location: "New York, NY", source: "LinkedIn", emailValid: true, aiTag: "Wholesaler", outreach: "Queued" },
  { company: "Sacred Tones & Bowls LLC", contact: "Mark R. (Owner)", location: "Austin, TX", source: "API Discovery", emailValid: true, aiTag: "High-Fit Buyer", outreach: "Sent + PDF" },
  { company: "Global Craft & Home Supply", contact: "info@globalcraft.example", location: "Chicago, IL", source: "API Discovery", emailValid: false, aiTag: "Wholesaler", outreach: "Skipped (Invalid)" },
  { company: "Houston Heritage Showroom", contact: "Elena G. (Buyer)", location: "Houston, TX", source: "Google Maps", emailValid: true, aiTag: "Retail Showroom", outreach: "Sent + PDF" }
];

const sourceFilter = document.getElementById("sourceFilter");
const aiFilter = document.getElementById("aiFilter");
const searchInput = document.getElementById("searchInput");
const tableBody = document.getElementById("leadTableBody");

function renderDashboard() {
  const src = sourceFilter.value;
  const ai = aiFilter.value;
  const query = searchInput.value.toLowerCase();

  const filtered = leads.filter(lead =>
    (src === "ALL" || lead.source === src) &&
    (ai === "ALL" || lead.aiTag === ai) &&
    (
      lead.company.toLowerCase().includes(query) ||
      lead.location.toLowerCase().includes(query) ||
      lead.contact.toLowerCase().includes(query)
    )
  );

  // Update KPI numbers
  document.getElementById("kpiTotal").textContent = filtered.length;
  document.getElementById("kpiValid").textContent = filtered.filter(l => l.emailValid).length;
  document.getElementById("kpiAi").textContent = filtered.filter(l => l.aiTag === "High-Fit Buyer" || l.aiTag === "Retail Showroom").length;
  document.getElementById("kpiSent").textContent = filtered.filter(l => l.outreach === "Sent + PDF").length;

  // Render Table Rows
  tableBody.innerHTML = filtered.map(lead => {
    const emailBadge = lead.emailValid
      ? `<span class="pill pill-valid">Valid</span>`
      : `<span class="pill pill-invalid">Invalid</span>`;

    const outreachBadge = lead.outreach === "Sent + PDF"
      ? `<span class="pill pill-sent">${lead.outreach}</span>`
      : `<span class="pill pill-queued">${lead.outreach}</span>`;

    return `
      <tr>
        <td>
          <div class="company-name">${lead.company}</div>
          <div class="contact-role">${lead.contact}</div>
        </td>
        <td>
          <div>${lead.location}</div>
          <span class="badge gray">${lead.source}</span>
        </td>
        <td>${emailBadge}</td>
        <td><span class="pill pill-ai">${lead.aiTag}</span></td>
        <td>Unique (Verified)</td>
        <td>${outreachBadge}</td>
      </tr>
    `;
  }).join("");
}

// Bar Chart: Leads by Source
new Chart(document.getElementById("sourceChart"), {
  type: "bar",
  data: {
    labels: ["API Discovery", "Google Maps (City-wise)", "LinkedIn (Buyers)", "ImportYeti (Shipment)", "Trade Directories"],
    datasets: [{
      label: "Leads Collected",
      data: [2, 2, 1, 1, 0],
      backgroundColor: "#4f46e5",
      borderRadius: 6
    }]
  },
  options: {
    plugins: { legend: { display: false } },
    scales: { y: { beginAtZero: true } }
  }
});

// Doughnut Chart: Outreach Status
new Chart(document.getElementById("statusChart"), {
  type: "doughnut",
  data: {
    labels: ["Gmail + PDF Sent", "Queued (Rate Limited)", "Blocked (Invalid/Duplicate)"],
    datasets: [{
      data: [4, 1, 1],
      backgroundColor: ["#10b981", "#f59e0b", "#ef4444"]
    }]
  },
  options: {
    plugins: { legend: { position: "bottom" } }
  }
});

sourceFilter.addEventListener("change", renderDashboard);
aiFilter.addEventListener("change", renderDashboard);
searchInput.addEventListener("input", renderDashboard);

renderDashboard();