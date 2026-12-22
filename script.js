const form = document.getElementById("job-form");
const jobList = document.getElementById("job-list");
const searchInput = document.getElementById("search");
const filterSelect = document.getElementById("filter-status");

// Stats elements
const statTotal = document.getElementById("stat-total");
const statApplied = document.getElementById("stat-applied");
const statInterview = document.getElementById("stat-interview");
const statOffer = document.getElementById("stat-offer");

// Save wela thiyena data ganna
let jobs = JSON.parse(localStorage.getItem("internJobs")) || [];

function saveAndRender() {
  localStorage.setItem("internJobs", JSON.stringify(jobs));
  updateStats();
  renderJobs();
}

function updateStats() {
  statTotal.textContent = jobs.length;
  statApplied.textContent = jobs.filter(j => j.status === "Applied").length;
  statInterview.textContent = jobs.filter(j => j.status === "Interview").length;
  statOffer.textContent = jobs.filter(j => j.status === "Offer").length;
}

function renderJobs() {
  const searchTerm = searchInput.value.toLowerCase().trim();
  const filterStatus = filterSelect.value;

  // Search saha Filter ekata galapena jobs tika witharak ganna
  const filteredJobs = jobs.filter(job => {
    const matchesSearch =
      job.company.toLowerCase().includes(searchTerm) ||
      job.role.toLowerCase().includes(searchTerm);
    const matchesFilter = filterStatus === "All" || job.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  jobList.innerHTML = "";

  if (filteredJobs.length === 0) {
    jobList.innerHTML = `<li class="empty-msg">No applications found.</li>`;
    return;
  }

  filteredJobs.forEach(job => {
    const originalIndex = jobs.indexOf(job);
    const li = document.createElement("li");
    li.className = "job-item";
    li.innerHTML = `
      <div class="job-info">
        <h3>${job.company}</h3>
        <p>${job.role}</p>
      </div>
      <div class="job-actions">
        <select class="status-select" onchange="updateStatus(${originalIndex}, this.value)">
          <option value="Applied" ${job.status === "Applied" ? "selected" : ""}>Applied</option>
          <option value="Interview" ${job.status === "Interview" ? "selected" : ""}>Interview</option>
          <option value="Offer" ${job.status === "Offer" ? "selected" : ""}>Offer</option>
          <option value="Rejected" ${job.status === "Rejected" ? "selected" : ""}>Rejected</option>
        </select>
        <button class="delete-btn" onclick="deleteJob(${originalIndex})">Delete</button>
      </div>
    `;
    jobList.appendChild(li);
  });
}

// Aluth application ekak add karanna
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const company = document.getElementById("company").value.trim();
  const role = document.getElementById("role").value.trim();
  const status = document.getElementById("status").value;

  if (!company || !role) return;

  jobs.push({ company, role, status });
  form.reset();
  saveAndRender();
});

// Status eka wenas karanna
function updateStatus(index, newStatus) {
  jobs[index].status = newStatus;
  saveAndRender();
}

// Application ekak delete karanna
function deleteJob(index) {
  jobs.splice(index, 1);
  saveAndRender();
}

// Search saha Filter wenas weddi list eka update karanna
searchInput.addEventListener("input", renderJobs);
filterSelect.addEventListener("change", renderJobs);

// Page eka load weddi data pennanna
updateStats();
renderJobs();