import fs from 'fs';

export default async function handler(req, res) {
    if (req.method === 'POST') {
        const jobData = req.body;

        fs.readFile('./jobs.json', 'utf8', (err, data) => {
            let jobs = [];
            if (!err && data) {
                jobs = JSON.parse(data);
            }

            jobs.push(jobData);

            fs.writeFile('./jobs.json', JSON.stringify(jobs, null, 2), (err) => {
                if (err) {
                    console.error('Error saving job data:', err);
                    return res.status(500).json({ success: false });
                }

                res.status(200).json({ success: true });
            });
        });
    } else {
        res.status(405).json({ success: false, message: 'Method Not Allowed' });
    }
}
