function toggleMenu() {
    const nav = document.querySelector(".nav-links");
    nav.classList.toggle("active");
}

document.addEventListener("DOMContentLoaded", function () {
    const urlParams = new URLSearchParams(window.location.search);
    const jobTitle = urlParams.get("title");
    const employerName = urlParams.get("company");

    if (!jobTitle || !employerName) {
        document.getElementById("main-content").innerHTML = `
            <div style="text-align: center; padding: 20px;">
                <h2 class="nojob">No Job Selected</h2>
                <p class="nojobp">Please visit the <a class="nojoba" href="jobs.html">Jobs Page</a> to select a job before applying.</p>
            </div>
        `;
    } else {
        document.getElementById("job-title").textContent = jobTitle;
        document.getElementById("company-name").textContent = employerName;
        document.getElementById("applyForm").jobTitle = jobTitle;
        document.getElementById("applyForm").employerName = employerName;
    }

    document.getElementById("applyForm").addEventListener("submit", function (event) {
        event.preventDefault();

        const submittedJob = document.getElementById("job-title").textContent;
        const submittedEmployer = document.getElementById("company-name").textContent;

        document.getElementById("main-content").innerHTML = `
            <div class="postapplication"">
                <i class="fa-solid fa-circle-check"></i>
                <h2>Application submitted successfully!</h2>
                <p>Thank you for applying! Your application for the ${submittedJob} with ${submittedEmployer} has been successfully submitted. They will review your application and may contact you if further information is needed.</p>
                <a href="jobs.html">Browse more jobs</a>
            </div>
        `;
    });
});
