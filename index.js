const express = require('express');
const { RtcTokenBuilder, RtcRole } = require('agora-token');
const app = express();

const APP_ID = "bed5d847643940069669d619943fea4e";
const APP_CERTIFICATE = "f2ee6d44def1440984fed32edb7a3e68";

app.get('/token', (req, res) => {
  const channel = req.query.channel;
  if (!channel) return res.status(400).json({ error: 'channel required' });

  const expireTime = Math.floor(Date.now() / 1000) + 86400;
  const token = RtcTokenBuilder.buildTokenWithUid(APP_ID, APP_CERTIFICATE, channel, 0, RtcRole.PUBLISHER, expireTime, expireTime);
  res.json({ token: token });
});

app.listen(process.env.PORT || 3000);
