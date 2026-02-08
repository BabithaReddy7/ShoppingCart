const mongoose = require('mongoose');
const Item = require('../models/Item');
require('dotenv').config();

const addSampleItems = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing items to avoid duplicates
    await Item.deleteMany({});
    console.log('Cleared existing items.');

    const sampleItems = [
      { name: 'Laptop', price: 999.99, description: 'High-performance laptop for work and gaming.', image: 'https://via.placeholder.com/300x200/4F46E5/FFFFFF?text=Laptop' },
      { name: 'Smartphone', price: 699.99, description: 'Latest smartphone with an amazing camera.', image: 'https://via.placeholder.com/300x200/10B981/FFFFFF?text=Smartphone' },
      { name: 'Headphones', price: 149.99, description: 'Noise-cancelling wireless headphones.', image: 'https://via.placeholder.com/300x200/F59E0B/FFFFFF?text=Headphones' },
      { name: 'Tablet', price: 399.99, description: '10-inch tablet perfect for media consumption.', image: 'https://via.placeholder.com/300x200/EF4444/FFFFFF?text=Tablet' },
      { name: 'Smartwatch', price: 249.99, description: 'Fitness tracking smartwatch with heart rate monitor.', image: 'https://via.placeholder.com/300x200/8B5CF6/FFFFFF?text=Smartwatch' },
      { name: 'Camera', price: 799.99, description: 'Digital camera with 4K video recording.', image: 'https://via.placeholder.com/300x200/06B6D4/FFFFFF?text=Camera' }
    ];

    await Item.insertMany(sampleItems);
    console.log('Sample items added successfully!');
    
    mongoose.connection.close();
  } catch (error) {
    console.error('Error adding sample items:', error);
    process.exit(1);
  }
};

addSampleItems();