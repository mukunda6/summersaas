const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const nodemailer = require('nodemailer');
const twilio = require('twilio');
const { PrismaClient } = require('@prisma/client');
require('dotenv').config();

const prisma = new PrismaClient();
const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'antim_yatra_secret_key';

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// Request logging
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Notification Helpers
const sendEmailNotification = async (user) => {
  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: user.email,
      subject: 'Security Alert: New Login to Antim Yatra',
      text: `Hello ${user.name}, a new login was detected on your account at ${new Date().toLocaleString()}. If this wasn't you, please secure your account.`
    };

    await transporter.sendMail(mailOptions);
    console.log(`[Email] Login alert sent to ${user.email}`);
  } catch (error) {
    console.warn('[Email] Failed to send email alert. Check credentials in .env');
  }
};

const sendSMSNotification = async (user) => {
  try {
    const client = twilio(process.env.TWILIO_SID, process.env.TWILIO_AUTH_TOKEN);
    await client.messages.create({
      body: `[Antim Yatra] New login detected at ${new Date().toLocaleTimeString()}.`,
      to: user.phone,
      from: process.env.TWILIO_PHONE
    });
    console.log(`[SMS] Login alert sent to ${user.phone}`);
  } catch (error) {
    console.warn('[SMS] Failed to send SMS alert. Check Twilio config.');
  }
};

const triggerPhoneCallNotification = async (user) => {
  try {
    const client = twilio(process.env.TWILIO_SID, process.env.TWILIO_AUTH_TOKEN);
    await client.calls.create({
      url: 'http://demo.twilio.com/docs/voice.xml', // Replace with custom TwiML
      to: user.phone,
      from: process.env.TWILIO_PHONE
    });
    console.log(`[Call] Login alert call placed to ${user.phone}`);
  } catch (error) {
    console.warn('[Call] Failed to place alert call. Check Twilio config.');
  }
};

// Auth Routes
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;
    
    let user = await prisma.user.findUnique({ where: { email } });
    if (user) return res.status(400).json({ message: 'User already exists' });

    const hashedPassword = await bcrypt.hash(password, 10);
    user = await prisma.user.create({
      data: { name, email, password: hashedPassword, phone }
    });

    const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: '1d' });
    res.json({ token, user: { id: user.id, name, email, phone } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Registration failed' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: '1d' });
    
    // Trigger multi-channel login notifications
    sendEmailNotification(user);
    sendSMSNotification(user);
    triggerPhoneCallNotification(user);

    res.json({ token, user: { id: user.id, name: user.name, email, phone: user.phone } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Login failed' });
  }
});

// Products Route (from DB)
app.get('/api/products', async (req, res) => {
  try {
    const products = await prisma.product.findMany();
    res.json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch products' });
  }
});

// Booking Route
app.post('/api/book', async (req, res) => {
  try {
    const { productId, userPhone, address, userId } = req.body;
    
    const booking = await prisma.booking.create({
      data: {
        productId: parseInt(productId),
        userPhone,
        address,
        userId: userId ? parseInt(userId) : null
      }
    });

    res.json({ success: true, message: 'Booking confirmed!', booking });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Booking failed' });
  }
});

// Notification Route
app.post('/api/notify', async (req, res) => {
  try {
    const { contacts, message, language } = req.body;
    
    console.log(`[Notification] Sending "${message}" in ${language} to ${contacts.length} contacts.`);
    
    // Trigger notifications for each contact
    contacts.forEach(contact => {
      const mockUser = { 
        name: contact.name, 
        phone: contact.phone, 
        email: contact.email || '' 
      };
      
      // These will log warnings if Twilio/Nodemailer is not configured
      sendSMSNotification(mockUser);
      triggerPhoneCallNotification(mockUser);
    });
    
    res.json({ 
      success: true, 
      message: `Automated calls and SMS triggered for ${contacts.length} contacts.`,
      reportId: Math.random().toString(36).substr(2, 9)
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Failed to trigger notifications' });
  }
});

// Import ceremony notification routes
require('./ceremonyNotify')(app);

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 API running on network at http://0.0.0.0:${PORT}`);
});



