const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';

async function runTests() {
  console.log('🧪 Starting Final System Testing...');
  let testUser = {
    name: 'Test User',
    email: `test_${Date.now()}@example.com`,
    password: 'password123',
    phone: '+919999999999'
  };

  try {
    // 1. Test Registration
    console.log('\n1. Testing User Registration...');
    const regRes = await axios.post(`${BASE_URL}/auth/register`, testUser);
    console.log('✅ Registration Successful:', regRes.data.user.email);

    // 2. Test Login
    console.log('\n2. Testing User Login...');
    const loginRes = await axios.post(`${BASE_URL}/auth/login`, {
      email: testUser.email,
      password: testUser.password
    });
    console.log('✅ Login Successful. Token received.');
    const token = loginRes.data.token;

    // 3. Test Product Fetching
    console.log('\n3. Testing Product Fetching...');
    const productsRes = await axios.get(`${BASE_URL}/products`);
    console.log(`✅ Products Fetched: ${productsRes.data.length} items found.`);
    const firstProduct = productsRes.data[0];

    // 4. Test Booking
    console.log('\n4. Testing Product Booking...');
    const bookingRes = await axios.post(`${BASE_URL}/book`, {
      productId: firstProduct.id,
      userPhone: testUser.phone,
      address: '123 Test Street, Bangalore',
      userId: loginRes.data.user.id
    });
    console.log('✅ Booking Successful:', bookingRes.data.message);

    // 5. Test Notifications
    console.log('\n5. Testing Notification Agent...');
    const notifyRes = await axios.post(`${BASE_URL}/notify`, {
      contacts: [{ name: 'Friend', phone: '+918888888888' }],
      message: 'This is a test notification.',
      language: 'English'
    });
    console.log('✅ Notifications Triggered:', notifyRes.data.message);

    console.log('\n✨ ALL TESTS PASSED! The system is ready for production.');
  } catch (error) {
    console.error('\n❌ TEST FAILED:');
    if (error.response) {
      console.error('Status:', error.response.status);
      console.error('Data:', error.response.data);
    } else {
      console.error('Error Message:', error.message);
    }
    process.exit(1);
  }
}

runTests();
