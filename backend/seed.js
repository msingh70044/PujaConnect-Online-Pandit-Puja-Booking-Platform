const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const config = require('./config');
const User = require('./models/User');
const Pandit = require('./models/Pandit');
const Ritual = require('./models/Ritual');

dotenv.config();

const ritualsData = [
  {
    name: 'Satyanarayan Katha',
    description: 'A popular puja for prosperity and gratitude.',
    durationMinutes: 180,
    requiredMaterials: ['Puja Thali', 'Fruits', 'Sweets'],
    priceRange: '₹3000 - ₹5000',
    locationType: 'Home'
  },
  {
    name: 'Naamkaran',
    description: 'Naming ceremony for a newborn child.',
    durationMinutes: 120,
    requiredMaterials: ['Kumkum', 'Rice', 'Silver items'],
    priceRange: '₹2500 - ₹4500',
    locationType: 'Home'
  },
  {
    name: 'Griha Pravesh',
    description: 'Housewarming ceremony to bless the new home.',
    durationMinutes: 150,
    requiredMaterials: ['Ghee', 'Puja Samagri', 'Fruits'],
    priceRange: '₹4000 - ₹7000',
    locationType: 'Home'
  },
  {
    name: 'Havan',
    description: 'Fire ritual for purification and blessings.',
    durationMinutes: 90,
    requiredMaterials: ['Havan Samagri', 'Ghee', 'Wood'],
    priceRange: '₹2000 - ₹3500',
    locationType: 'Both'
  },
  {
    name: 'Mundan',
    description: 'First haircut ceremony for a child.',
    durationMinutes: 120,
    requiredMaterials: ['Clothes', 'Milk', 'Honey'],
    priceRange: '₹2500 - ₹4500',
    locationType: 'Home'
  }
];

async function seed() {
  await mongoose.connect(config.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  });

  const createdRituals = [];
  for (const ritualData of ritualsData) {
    let ritual = await Ritual.findOne({ name: ritualData.name });
    if (!ritual) {
      ritual = await Ritual.create(ritualData);
      console.log(`Created ritual: ${ritual.name}`);
    }
    createdRituals.push(ritual);
  }

  const panditEmail = 'pandit@pujaconnect.com';
  let panditUser = await User.findOne({ email: panditEmail });
  if (!panditUser) {
    const passwordHash = await bcrypt.hash('pujapandit', 10);
    panditUser = await User.create({
      name: 'Pandit Rohit Sharma',
      email: panditEmail,
      passwordHash,
      role: 'pandit',
      location: 'Delhi',
      languagePreferences: ['Hindi', 'English']
    });
    console.log('Created pandit user:', panditEmail);
  }

  let panditProfile = await Pandit.findOne({ user: panditUser._id });
  if (!panditProfile) {
    panditProfile = await Pandit.create({
      user: panditUser._id,
      bio: 'Trusted Pandit with over 12 years of experience in Vedic rituals.',
      experienceYears: 12,
      location: 'Delhi',
      languages: ['Hindi', 'English'],
      supportedRituals: createdRituals.map((ritual) => ritual._id),
      basePrice: 3000,
      availability: [
        { date: '2026-06-20', slots: ['10:00 AM', '02:00 PM', '05:00 PM'] },
        { date: '2026-06-21', slots: ['09:00 AM', '11:00 AM', '04:00 PM'] }
      ],
      verified: true
    });
    console.log('Created verified pandit profile.');
  }

  const demoEmail = 'user@pujaconnect.com';
  const existingUser = await User.findOne({ email: demoEmail });
  if (!existingUser) {
    const passwordHash = await bcrypt.hash('password', 10);
    await User.create({
      name: 'Demo User',
      email: demoEmail,
      passwordHash,
      role: 'user',
      location: 'Delhi',
      languagePreferences: ['Hindi']
    });
    console.log('Created demo user:', demoEmail);
  }

  console.log('Seed completed successfully.');
  process.exit(0);
}

seed().catch((error) => {
  console.error('Seeding error:', error);
  process.exit(1);
});
