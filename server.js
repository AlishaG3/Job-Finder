const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const app = express();
const port = 3000;

app.use(bodyParser.json());

app.use(express.static('public'));

app.post('/submit-job', (req, res) => {
    const jobData = req.body;
    jobData.submissionDate = new Date().toISOString().split('T')[0];
    jobData.id = `job-${Date.now()}-${Math.floor(Math.random() * 10000)}`;

    fs.readFile('jobs.json', 'utf8', (err, data) => {
        let jobs = [];
        if (!err && data) {
            jobs = JSON.parse(data);
        }

        jobs.push(jobData);

        fs.writeFile('jobs.json', JSON.stringify(jobs, null, 2), (err) => {
            if (err) {
                console.error('Error saving job data:', err);
                return res.status(500).json({ success: false });
            }

            res.status(200).json({ success: true });
        });
    });
});

app.get('/job-details/:id', (req, res) => {
    const { id } = req.params;

    fs.readFile('jobs.json', 'utf8', (err, data) => {
        if (err) {
            console.error('Error reading job data:', err);
            return res.status(500).json({ success: false });
        }

        const jobs = JSON.parse(data || '[]');
        const job = jobs.find(job => job.id === id);

        if (job) {
            res.status(200).json(job);
        } else {
            res.status(404).json({ success: false, message: 'Job not found.' });
        }
    });
});

app.get('/approved-jobs', (req, res) => {
    fs.readFile('jobs.json', 'utf8', (err, data) => {
        if (err) {
            console.error('Error reading job data:', err);
            return res.status(500).json({ success: false });
        }

        const jobs = JSON.parse(data || '[]');
        const approvedJobs = jobs.filter(job => job.approved === true);
        res.status(200).json(approvedJobs);
    });
});

app.get('/unapproved-jobs', (req, res) => {
    fs.readFile('jobs.json', 'utf8', (err, data) => {
        if (err) {
            console.error('Error reading job data:', err);
            return res.status(500).json({ success: false });
        }

        const jobs = JSON.parse(data || '[]');
        const approvedJobs = jobs.filter(job => job.approved === false);
        res.status(200).json(approvedJobs);
    });
});

app.post('/approve-job', (req, res) => {
    const { id } = req.body;

    fs.readFile('jobs.json', 'utf8', (err, data) => {
        if (err) {
            console.error('Error reading job data:', err);
            return res.status(500).json({ success: false });
        }

        const jobs = JSON.parse(data || '[]');
        const jobIndex = jobs.findIndex(job => job.id === id);

        if (jobIndex !== -1) {
            jobs[jobIndex].approved = true;
            fs.writeFile('jobs.json', JSON.stringify(jobs, null, 2), err => {
                if (err) {
                    console.error('Error updating job data:', err);
                    return res.status(500).json({ success: false });
                }
                res.status(200).json({ success: true });
            });
        } else {
            res.status(404).json({ success: false, message: 'Job not found.' });
        }
    });
});

app.delete('/delete-job', (req, res) => {
    const { id } = req.body;

    fs.readFile('jobs.json', 'utf8', (err, data) => {
        if (err) {
            console.error('Error reading job data:', err);
            return res.status(500).json({ success: false });
        }

        const jobs = JSON.parse(data || '[]');
        const updatedJobs = jobs.filter(job => job.id !== id);

        fs.writeFile('jobs.json', JSON.stringify(updatedJobs, null, 2), err => {
            if (err) {
                console.error('Error updating job data:', err);
                return res.status(500).json({ success: false });
            }
            res.status(200).json({ success: true });
        });
    });
});


app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
