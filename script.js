const jobs = [
  {
    id: 1,
    title: "Customer Success Specialist",
    company: "Northwind Labs",
    location: "Remote",
    type: "Full-time",
    tags: ["customer support", "saas", "retention"],
    posted: "2 days ago",
  },
  {
    id: 2,
    title: "Marketing Operations Coordinator",
    company: "Signal Grove",
    location: "Austin, TX",
    type: "Full-time",
    tags: ["marketing", "crm", "automation"],
    posted: "1 week ago",
  },
  {
    id: 3,
    title: "Data Analyst",
    company: "Lighthouse Health",
    location: "Remote",
    type: "Contract",
    tags: ["sql", "dashboards", "analytics"],
    posted: "3 days ago",
  },
  {
    id: 4,
    title: "Operations Associate",
    company: "Brightline Logistics",
    location: "Denver, CO",
    type: "Full-time",
    tags: ["operations", "process", "cross functional"],
    posted: "5 days ago",
  },
  {
    id: 5,
    title: "HR Generalist",
    company: "Harborview Foods",
    location: "Chicago, IL",
    type: "Part-time",
    tags: ["people operations", "benefits", "onboarding"],
    posted: "4 days ago",
  },
  {
    id: 6,
    title: "Junior Project Manager",
    company: "Blue Pine Studio",
    location: "Remote",
    type: "Contract",
    tags: ["planning", "stakeholders", "agile"],
    posted: "1 day ago",
  },
];

const resultsList = document.getElementById("job-results");
const resultsCount = document.getElementById("results-count");
const noResults = document.getElementById("no-results");
const searchForm = document.getElementById("job-search");
const resetButton = document.getElementById("reset-search");

const renderJobs = (list) => {
  resultsList.innerHTML = "";

  if (!list.length) {
    resultsCount.textContent = "0 roles available";
    noResults.hidden = false;
    return;
  }

  noResults.hidden = true;
  resultsCount.textContent = `${list.length} role${list.length === 1 ? "" : "s"} available`;

  list.forEach((job) => {
    const li = document.createElement("li");
    li.className = "job-card";

    const tags = job.tags
      .map((tag) => `<span class="tag">${tag}</span>`)
      .join("");

    li.innerHTML = `
      <div class="badge">${job.type}</div>
      <h4>${job.title}</h4>
      <p class="job-meta">${job.company} - ${job.location}</p>
      <div class="tag-row">${tags}</div>
      <p class="job-meta">Posted ${job.posted}</p>
    `;

    resultsList.appendChild(li);
  });
};

const filterJobs = () => {
  const keyword = searchForm.keyword.value.trim().toLowerCase();
  const location = searchForm.location.value.trim().toLowerCase();
  const type = searchForm.type.value;

  return jobs.filter((job) => {
    const haystack = `${job.title} ${job.company} ${job.location} ${job.tags.join(" ")}`.toLowerCase();
    const matchesKeyword = keyword ? haystack.includes(keyword) : true;
    const matchesLocation = location ? job.location.toLowerCase().includes(location) : true;
    const matchesType = type ? job.type === type : true;

    return matchesKeyword && matchesLocation && matchesType;
  });
};

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  renderJobs(filterJobs());
});

resetButton.addEventListener("click", () => {
  searchForm.reset();
  renderJobs(jobs);
});

const supportForm = document.querySelector(".contact-card");
const existingNotice = document.createElement("p");
existingNotice.className = "form-note";
existingNotice.hidden = true;
existingNotice.textContent = "Thanks. We received your request and will reply soon.";
supportForm.appendChild(existingNotice);

supportForm.addEventListener("submit", (event) => {
  event.preventDefault();
  supportForm.reset();
  existingNotice.hidden = false;
});

renderJobs(jobs);
