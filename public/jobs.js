function toggleMenu() {
  const nav = document.querySelector(".nav-links");
  nav.classList.toggle("active");
}

document.addEventListener('DOMContentLoaded', () => { 
    const jobListContainer = document.getElementById("job-list-container");

    fetch('/approved-jobs')
        .then(response => response.json())
        .then(jobs => {
            if (jobs.length === 0) {
                jobListContainer.innerHTML = '<p>No jobs available at the moment.</p>';
                return;
            }

            jobs.forEach(job => {
                const jobCard = document.createElement('div');
                jobCard.className = 'job-card';
                jobCard.innerHTML = `
                    <p class="employer">${job.companyName}</p>
                    <hr class="solid">
                    <h3>${job.jobTitle}</h3>
                    <div class="inforow">
                        <p><i class="fa-solid fa-location-dot"></i> ${job.location}</p>
                        <p><i class="fa-solid fa-clock"></i> ${job.jobType}</p>
                    </div>
                    <p><i class="fa-solid fa-dollar-sign"></i> $${job.salary}/month</p>
                    <div class="buttons">
                        <button class="more-info-btn" onclick="showJobDetails('${job.id}')">More Info</button>
                        <button class="apply-btn" onclick="applyForJob('${job.jobTitle}', '${job.companyName}')">Apply</button>
                    </div>
                `;
                jobListContainer.appendChild(jobCard);
            });
        })
        .catch(error => {
            console.error('Error fetching jobs:', error);
            jobListContainer.innerHTML = '<p>Error loading jobs. Please try again later.</p>';
        });
});

function showJobDetails(jobId) {
    fetch(`/job-details/${jobId}`)
        .then(response => response.json())
        .then(job => {
            document.getElementById("job-title").textContent = job.jobTitle;
            document.getElementById("company-name").textContent = job.companyName;
            document.getElementById("location").textContent = job.location || "Not specified";
            document.getElementById("job-type").textContent = job.jobType || "Not specified";
            document.getElementById("min-age-req").textContent = job.minAge || "N/A";
            document.getElementById("salary").textContent = job.salary ? `$${job.salary}/month` : "Not specified";
            document.getElementById("work-setting").textContent = job.workSetting || "Not specified";
            document.getElementById("description").textContent = job.description || "No description provided";
            document.getElementById("posted-date").textContent = job.submissionDate || "Unknown";
            document.getElementById("deadline").textContent = job.deadline || "No deadline provided";
            document.getElementById("hours").textContent = job.hours || "Not specified";
            document.getElementById("startCommit").textContent = job.timeCommitmentStart || "N/A";
            document.getElementById("endCommit").textContent = job.timeCommitmentEnd || "N/A";
            document.getElementById("preferred-skills").textContent = job.skills || "No specific skills listed";

            document.getElementById("apply-button").onclick = function () {
                applyForJob(job.jobTitle, job.companyName);
            };

            document.getElementById("job-listings").style.display = "none";
            document.getElementById("job-details-section").style.display = "block";
        })
        .catch(error => {
            console.error("Error fetching job details:", error);
        });
}

function showJobListings() {
    document.getElementById("job-listings").style.display = "block";
    document.getElementById("job-details-section").style.display = "none";
}

function applyForJob(jobTitle, companyName) {
    window.location.href = `apply.html?title=${encodeURIComponent(jobTitle)}&company=${encodeURIComponent(companyName)}`;
}
