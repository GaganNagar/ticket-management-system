require('dotenv').config();
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');

async function seedDefaultUser() {
  const email = process.env.DEFAULT_USER_EMAIL;
  const password = process.env.DEFAULT_USER_PASSWORD;

  if (!email || !password) {
    throw new Error('DEFAULT_USER_EMAIL and DEFAULT_USER_PASSWORD must be set in .env');
  }

  await connectDB();

  const existingUser = await User.findOne({ email: email.toLowerCase() });
  if (existingUser) {
    console.log("Default user already exists");
    return;
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({
    email: email.toLowerCase(),
    password: hashedPassword,
  });

  console.log("Default user Created");
}

if (require.main === module) {
  seedDefaultUser()
    .then(() => {
      mongoose.connection.close();
    })
    .catch((error) => {
      console.log("Seed failed:", error);
      process.exit(1);
    });
}

module.exports = seedDefaultUser;
