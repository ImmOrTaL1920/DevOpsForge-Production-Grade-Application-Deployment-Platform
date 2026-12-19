import dotenv from 'dotenv';
import mongoose from 'mongoose';
import 'colors';

import users from './data/users.js';
import products from './data/products.js';

import User from './models/User.js';
import Product from './models/Product.js';
import Order from './models/Order.js';

import connectDB from './config/db.js';

dotenv.config();

const importData = async () => {
  try {
    // Prevent accidental production database deletion
    if (
      process.env.NODE_ENV === 'production' &&
      process.env.SEED_DEMO_DATA !== 'true'
    ) {
      throw new Error(
        'Demo seeding disabled. Set SEED_DEMO_DATA=true to proceed.'
      );
    }

    // Wait until MongoDB connection is established
    await connectDB();

    console.log('Connected. Preparing demo data...'.yellow);

    // Clear existing records
    await Order.deleteMany({});
    await Product.deleteMany({});
    await User.deleteMany({});

    // Import sample users
    await User.insertMany(users);

    // Import sample products
    await Product.insertMany(products);

    console.log('Demo data imported successfully!'.green.bold);

  } catch (error) {
    console.error(`Import failed: ${error.message}`.red.bold);
    process.exitCode = 1;

  } finally {
    await mongoose.disconnect();
  }
};

const destroyData = async () => {
  try {
    if (
      process.env.NODE_ENV === 'production' &&
      process.env.SEED_DEMO_DATA !== 'true'
    ) {
      throw new Error(
        'Database destruction disabled in production.'
      );
    }

    await connectDB();

    await Order.deleteMany({});
    await Product.deleteMany({});
    await User.deleteMany({});

    console.log('Data destroyed successfully!'.red.bold);

  } catch (error) {
    console.error(`Destroy failed: ${error.message}`.red.bold);
    process.exitCode = 1;

  } finally {
    await mongoose.disconnect();
  }
};

if (process.argv[2] === '-d') {
  await destroyData();
} else {
  await importData();
}