const twilio = require('twilio');
require('dotenv').config();

// Helper to send WhatsApp messages via Twilio
const sendWhatsAppNotification = async (user, body) => {
  try {
    const client = twilio(process.env.TWILIO_SID, process.env.TWILIO_AUTH_TOKEN);
    await client.messages.create({
      from: process.env.TWILIO_WHATSAPP_FROM,
      to: `whatsapp:${user.phone}`,
      body,
    });
    console.log(`[WhatsApp] Sent to ${user.phone}`);
  } catch (error) {
    console.warn('[WhatsApp] Failed – check Twilio config.', error);
  }
};

module.exports = (app) => {
  // Expected payload:
  // { contacts: [{ name, phone, email? }], ceremony: { name, date, time, address, message }, channels: ['sms','call','whatsapp','email'], voiceUrl? }
  app.post('/api/ceremony-notify', async (req, res) => {
    try {
      const { contacts, ceremony, channels, voiceUrl } = req.body;
      if (!contacts?.length || !ceremony?.message) {
        return res.status(400).json({ success: false, message: 'Missing data' });
      }

      const text = `${ceremony.message}\n\nLocation: ${ceremony.address}\nDate: ${ceremony.date} ${ceremony.time}`;

      for (const contact of contacts) {
        const mockUser = { name: contact.name, phone: contact.phone, email: contact.email };
        if (channels.includes('sms')) {
          // Reuse existing sendSMSNotification from server.js via app.locals
          if (app.locals && app.locals.sendSMSNotification) await app.locals.sendSMSNotification(mockUser);
        }
        if (channels.includes('call')) {
          const client = twilio(process.env.TWILIO_SID, process.env.TWILIO_AUTH_TOKEN);
          const twiml = new twilio.twiml.VoiceResponse();
          if (voiceUrl) {
            twiml.play(voiceUrl);
          } else {
            twiml.say({ voice: 'alice' }, text);
          }
          await client.calls.create({
            twiml: twiml.toString(),
            to: mockUser.phone,
            from: process.env.TWILIO_PHONE,
          });
          console.log(`[Call] Sent to ${mockUser.phone}`);
        }
        if (channels.includes('whatsapp')) await sendWhatsAppNotification(mockUser, text);
        if (channels.includes('email') && mockUser.email) {
          if (app.locals && app.locals.sendEmailNotification) await app.locals.sendEmailNotification(mockUser);
        }
      }

      res.json({ success: true, sentTo: contacts.length });
    } catch (err) {
      console.error(err);
      res.status(500).json({ success: false, message: 'Notification failed' });
    }
  });
};
