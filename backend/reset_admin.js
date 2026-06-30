require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/netflix-clone';

const resetAdmin = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB. Resetting admin password...');

    const email = 'charanjegurupati@gmail.com';
    const newPassword = 'AdminPassword123!';

    const user = await User.findOne({ email });
    
    if (!user) {
      console.log('Admin user not found. Creating it now...');
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(newPassword, salt);
      const newUser = new User({ email, password: hashedPassword });
      await newUser.save();
      console.log('Admin created successfully.');
    } else {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(newPassword, salt);
      user.password = hashedPassword;
      await user.save();
      console.log('Admin password reset successfully.');
    }

    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

resetAdmin();
