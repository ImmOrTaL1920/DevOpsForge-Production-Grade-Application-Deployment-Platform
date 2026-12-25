import mongoose from 'mongoose';

import users from './data/users.js';
import products from './data/products.js';

import User from './models/User.js';
import Product from './models/Product.js';
import Order from './models/Order.js';

const SEED_MARKER = 'nexacart-demo-v1';

const initializeDemoData = async () => {
  console.log('Checking NexaCart demo data initialization...');

  const metadataCollection =
    mongoose.connection.db.collection('deployment_metadata');

  const existingSeed = await metadataCollection.findOne({
    _id: SEED_MARKER,
  });

  if (existingSeed) {
    console.log('Demo data already initialized. Skipping seed.');
    return;
  }

  const [userCount, productCount, orderCount] = await Promise.all([
    User.countDocuments(),
    Product.countDocuments(),
    Order.countDocuments(),
  ]);

  if (userCount > 0 || productCount > 0 || orderCount > 0) {
    throw new Error(
      'Database contains existing data but no demo seed marker. ' +
      'Automatic seeding stopped to protect existing data.'
    );
  }

  console.log('Empty database detected. Initializing demo data...');

  await User.insertMany(users);
  await Product.insertMany(products);

  await metadataCollection.insertOne({
    _id: SEED_MARKER,
    seededAt: new Date(),
    usersInserted: users.length,
    productsInserted: products.length,
  });

  console.log('NexaCart demo data initialized successfully.');
  console.log(`Demo users: ${users.length}`);
  console.log(`Demo products: ${products.length}`);
};

export default initializeDemoData;
