function toggleMenu() {
    const nav = document.querySelector(".nav-links");
    nav.classList.toggle("active");
  }

document.getElementById("job-form").addEventListener("submit", function(event) {
    event.preventDefault();
    
    document.getElementById("job-form-section").style.display = "none";
    document.getElementById("thank-you-section").style.display = "block";
});


document.getElementById('job-form').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const formData = {
        jobTitle: document.getElementById('job-title').value,
        companyName: document.getElementById('company-name').value,
        description: document.getElementById('description').value,
        skills: document.getElementById('skills').value,
        jobType: document.getElementById('job-type').value,
        workSetting: document.getElementById('work-setting').value,
        location: document.getElementById('location').value,
        phone: document.getElementById('phone').value,
        email: document.getElementById('email').value,
        deadline: document.getElementById('deadline').value,
        minAge: document.getElementById('min-age').value,
        timeCommitmentStart: document.getElementById('start-date').value,
        timeCommitmentEnd: document.getElementById('end-date').value,
        hours: document.getElementById('hours').value,
        salary: document.getElementById('salary').value,
        approved: false
    };

    fetch('/submit-job', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
    })
    .then(response => response.json())
    .catch(error => {
        console.error('Error:', error);
        alert('Error posting the job.');
    });
});