export default function handler(req, res) {
    const { state } = req.query; // WordPress admin URL
    const clientId = process.env.GSP_CLIENT_ID;
    const redirectUri = `https://${req.headers.host}/api/auth`;
    
    // Redirect to Google OAuth consent screen
    const url = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${clientId}&redirect_uri=${redirectUri}&response_type=code&scope=https://mail.google.com/&access_type=offline&prompt=consent&state=${encodeURIComponent(state)}`;
    
    res.redirect(url);
}