export default async function handler(req, res) {
    const { code, state } = req.query;
    if (!code || !state) return res.status(400).send('Missing parameters');

    const clientId = process.env.GSP_CLIENT_ID;
    const clientSecret = process.env.GSP_CLIENT_SECRET;
    const redirectUri = `https://${req.headers.host}/api/auth`;

    try {
        // Exchange authorization code for access token
        const response = await fetch('https://oauth2.googleapis.com/token', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams({
                code, client_id: clientId, client_secret: clientSecret, redirect_uri: redirectUri, grant_type: 'authorization_code'
            })
        });

        const data = await response.json();
        
        // Redirect back to WordPress with tokens
        const targetUrl = new URL(decodeURIComponent(state));
        if (data.access_token) targetUrl.searchParams.set('gsp_access', data.access_token);
        if (data.refresh_token) targetUrl.searchParams.set('gsp_refresh', data.refresh_token);

        res.redirect(targetUrl.toString());
    } catch (error) {
        res.status(500).send('Authentication Error');
    }
}