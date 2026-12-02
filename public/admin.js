function toggleMenu() {
    const nav = document.querySelector(".nav-links");
    nav.classList.toggle("active");
  }

const ADMIN_PASSWORD = "admin";

function checkPassword() {
    const inputPassword = document.getElementById('admin-password').value;
    const errorMessage = document.getElementById('error-message');
    const passwordSection = document.getElementById('passwordsection');
    const adminContent = document.getElementById('admin-content');

    if (inputPassword === ADMIN_PASSWORD) {
        errorMessage.style.display = 'none';
        passwordSection.style.display = 'none';
        adminContent.style.display = 'block';
        loadAdminContent();
    } else {
        errorMessage.style.display = 'block';
    }
}

function handleKeyPress(event) {
    if (event.key === 'Enter') {
        checkPassword();
    }
}

function loadAdminContent() {
    const unapprovedJobsTable = document.getElementById('unapproved-jobs');
    const approvedJobsTable = document.getElementById('approved-jobs');

    fetch('/unapproved-jobs')
        .then(response => response.json())
        .then(jobs => {
            jobs.forEach(job => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${job.jobTitle}</td>
                    <td>${job.companyName}</td>
                    <td>${job.submissionDate}</td>
                    <td>Pending</td>
                    <td class="actions unapp">
                        <button class="view-btn" onclick="viewJob('${job.id}')">View</button>
                        <button class="approve-btn">Approve</button>
                        <button class="delete-btn">Delete</button>
                    </td>`;

                const approveButton = row.querySelector('.approve-btn');
                const deleteButton = row.querySelector('.delete-btn');

                approveButton.addEventListener('click', () => approveJob(job));
                deleteButton.addEventListener('click', () => deleteJob(job));

                unapprovedJobsTable.appendChild(row);
            });
        })
        .catch(error => console.error('Error fetching unapproved jobs:', error));

    fetch('/approved-jobs')
        .then(response => response.json())
        .then(jobs => {
            jobs.forEach(job => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${job.jobTitle}</td>
                    <td>${job.companyName}</td>
                    <td>${job.submissionDate}</td>
                    <td>Approved</td>
                    <td class="actions app">
                      <button class="view-btn" onclick="viewJob('${job.id}')">View</button>
                      <button class="delete-btn">Delete</button>
                    </td>
                `;

                const deleteButton = row.querySelector('.delete-btn');

                deleteButton.addEventListener('click', () => deleteJob(job));

                approvedJobsTable.appendChild(row);
            });
        })
        .catch(error => console.error('Error fetching approved jobs:', error));
}

function viewJob(jobId) {
    fetch(`/job-details/${jobId}`)
        .then(response => response.json())
        .then(job => {
            const jobDetailsContainer = document.getElementById('job-details-container');
            jobDetailsContainer.innerHTML = `
                <h2>${job.jobTitle}</h2>
                <p><strong>Description:</strong> ${job.description}</p>
                <p><strong>Company:</strong> ${job.companyName}</p>
                <p><strong>Location:</strong> ${job.location}</p>
                <p><strong>Job Type:</strong> ${job.jobType}</p>
                <p><strong>Application Deadline:</strong> ${job.deadline}</p>
                <p><strong>Posted on:</strong> ${job.submissionDate}</p>
                <p><strong>Salary:</strong> $${job.salary}/month</p>
                <p><strong>Approved:</strong> ${job.approved ? 'Yes' : 'No'}</p>

                <h3>Contact Information</h3>
                <p><strong>Phone Number:</strong> ${job.phone}</p>
                <p><strong>Email Address:</strong> ${job.email}</p>
            `;

            document.getElementById('job-details-modal').style.display = 'block';
        })
        .catch(error => {
            console.error('Error fetching job details:', error);
        });
}

function closeJobDetails() {
    document.getElementById('job-details-modal').style.display = 'none';
}


function approveJob(job) {
  fetch('/approve-job', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: job.id })
  })
      .then(response => response.json())
      .then(data => {
          if (data.success) {
              alert('Job approved successfully!');
              window.location.reload();
          } else {
              alert('Failed to approve job.');
          }
      })
      .catch(error => console.error('Error approving job:', error));
}

function deleteJob(job) {
  fetch('/delete-job', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: job.id })
  })
      .then(response => response.json())
      .then(data => {
          if (data.success) {
              alert('Job deleted successfully!');
              window.location.reload();
          } else {
              alert('Failed to delete job.');
          }
      })
      .catch(error => console.error('Error deleting job:', error));
}
