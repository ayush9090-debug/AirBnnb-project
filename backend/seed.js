require('dotenv').config();
const connectDB = require('./config/db');
const User = require('./models/User');
const Listing = require('./models/Listing');
const bcrypt = require('bcryptjs');

(async () => {
  await connectDB();
  await User.deleteMany();
  await Listing.deleteMany();
  const pass = await bcrypt.hash('password', 10);
  const user = await User.create({ name: 'Host One', email: 'host@example.com', password: pass });
  await Listing.create([
    { title: 'Sunny Apartment', description: 'Nice apartment', price: 3000, location: 'Delhi', host: user._id, images: [] },
    { title: 'Cozy Studio', description: 'Studio in city', price: 2500, location: 'Mumbai', host: user._id, images: [] }
  ]);
  console.log('Seed done');
  process.exit(0);
})();
