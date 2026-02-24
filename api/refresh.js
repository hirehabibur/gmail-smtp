export default async function handler(req, res) {
    if (req.method !== 'POST') return res.status(405).send('Method Not Allowed');
    
    const { refresh_token } = req.body;
    const clientId = process.env.GSP_CLIENT_ID;
    const clientSecret = process.env.GSP_CLIENT_SECRET;

    try {
        // Request new access token using refresh token
        const response = await fetch('https://oauth2.googleapis.com/token', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams({
                client_id: clientId, client_secret: clientSecret, refresh_token, grant_type: 'refresh_token'
            })
        });

        const data = await response.json();
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ error: 'Failed to refresh token' });
    }
}