const express = require('express');
const { RtcTokenBuilder, RtcRole } = require('agora-token');
require('dotenv').config();

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 8080;

app.post('/generate-token', (req, res) => {
    const { channelName, uid } = req.body;
    if (!channelName) {
        return res.status(400).json({ error: 'Channel name is required' });
    }

    const appId = process.env.APP_ID;
    const appCertificate = process.env.APP_CERTIFICATE;
    const expirationTimeInSeconds = 3600;
    const currentTimestamp = Math.floor(Date.now() / 1000);
    const privilegeExpiredTs = currentTimestamp + expirationTimeInSeconds;

    const token = RtcTokenBuilder.buildTokenWithUid(
        appId,
        appCertificate,
        channelName,
        uid ? Number(uid) : 0,
        RtcRole.PUBLISHER,
        privilegeExpiredTs
    );

    return res.json({ token });
});

app.listen(PORT, () => {
    console.log(`Server ready on port ${PORT}`);
});
