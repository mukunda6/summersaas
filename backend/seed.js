const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const PRODUCTS = [
  { title: 'Flower Garland', price: '₹799', category: 'Flowers', description: 'Fresh marigold & rose garland. Same-day delivery.', imageUrl: 'http://192.168.29.27:5000/images/flower_garland.png' },
  { title: 'Funeral Van', price: '₹3,500', category: 'Funeral Vans', description: 'AC funeral transport van. Respectful service.', imageUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e' },
  { title: 'Freezer Box', price: '₹2,500/day', category: 'Freezer Box', description: 'Portable cooling system for memorial service.', imageUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a' },
  { title: 'Photo Frame', price: '₹499', category: 'Photo Frames', description: 'Wooden memorial frame for tributes.', imageUrl: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38' },
  { title: 'Ritual Items Kit', price: '₹2,100', category: 'Ritual Items', description: 'Complete set of essentials for antim sanskar.', imageUrl: 'https://images.unsplash.com/photo-1610484826967-09c5720778c7' },
  { title: 'Professional Pandit', price: '₹5,100', category: 'Priests', description: 'Experienced priest for ceremonial guidance.', imageUrl: 'https://images.unsplash.com/photo-1610484826967-09c5720778c7' },
  { title: 'Seating & Tent', price: '₹4,500', category: 'Seating & Tent', description: 'Comfortable seating and canopy for guests.', imageUrl: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b' },
];

async function seed() {
  console.log('Clearing existing data...');
  await prisma.booking.deleteMany();
  await prisma.product.deleteMany();
  console.log('Seeding products...');
  for (const product of PRODUCTS) {
    await prisma.product.create({ data: product });
  }
  console.log('Seeding complete!');
  process.exit(0);
}

seed().catch(err => {
  console.error(err);
  process.exit(1);
});
