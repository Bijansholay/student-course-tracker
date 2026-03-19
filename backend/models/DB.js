const mongoose = require('mongoose')

mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('connected to mongoDB'))
.catch(err => console.error('connection error', err))
    
// User Schema
const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true }
});

// Course Schema
const courseSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  code: { type: String, required: true },
  title: { type: String, required: true },
  credits: { type: Number, required: true },
  priority: { type: String, enum: ['High', 'Medium', 'Low'], required: true },
  progress: { type: Number, default: 0, min: 0, max: 100 }
});


const User = mongoose.model('User', userSchema);
const Course = mongoose.model('Course', courseSchema);
module.exports = { User, Course }