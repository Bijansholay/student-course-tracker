const bcrypt = require("bcrypt");
const { User, Course} = require('../models/DB.js')

const dashboard = (req, res) => {
  if (!req.session.userId) {
    return res.redirect('/login');
  }
  res.render('dashboard', { username: req.session.username });
};

const getLogin =(req, res) => {
  res.render('login', { message: req.session.message || null });
  delete req.session.message;
};

const postLogin = async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    
    if (user && bcrypt.compareSync(password, user.password)) {
      req.session.userId = user._id;
      req.session.username = username;
      res.redirect('/');
    } else {
      req.session.message = 'Invalid credentials';
      res.redirect('/login');
    }
  } catch (error) {
    req.session.message = 'Login error';
    res.redirect('/login');
  }
};

const getRegister = (req, res) => {
  res.render('register', { message: req.session.message || null });
  delete req.session.message;
};

const postRegister = async (req, res) => {
    try {
        const { username, password } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
    
        await User.create({ username, password: hashedPassword });
        req.session.message = 'Registration successful';
        res.redirect('/login');
    } catch (error) {
        console.error(error)
        req.session.message = 'Username already exists';
    res.redirect('/register');
  }
};

const logout = (req, res) => {
  req.session.destroy();
  res.redirect('/login');
};

// API Routes
const getCourses = async (req, res) => {
  if (!req.session.userId) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  
  try {
    const courses = await Course.find({ userId: req.session.userId });
    res.json(courses);
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
};

const postCourses = async (req, res) => {
  if (!req.session.userId) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  
  try {
    const { code, title, credits, priority } = req.body;
    await Course.create({
      userId: req.session.userId,
      code,
      title,
      credits: parseInt(credits),
      priority
    });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
};

const putCourses = async (req, res) => {
  if (!req.session.userId) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  
  try {
    const { progress } = req.body;
    await Course.findOneAndUpdate(
      { _id: req.params.id, userId: req.session.userId },
      { progress: parseInt(progress) }
    );
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
};

const delCourses = async (req, res) => {
  if (!req.session.userId) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  
  try {
    await Course.findOneAndDelete({ _id: req.params.id, userId: req.session.userId });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
};

module.exports = {
    dashboard, getLogin, postLogin, getRegister, postRegister, logout, getCourses,
    postCourses, putCourses, delCourses
 }