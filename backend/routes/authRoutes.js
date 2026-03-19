const express = require('express')
const { dashboard, getLogin, postLogin, getRegister, postRegister, logout, getCourses, postCourses, putCourses, delCourses } = require('../controller/authController')

const router = express.Router()
//Routes
router.get('/', dashboard)
router.get('/login', getLogin)
router.post('/login', postLogin)
router.get('/register', getRegister)
router.post('/register', postRegister)
router.get('/logout', logout)

//API Routes
router.get('/api/courses', getCourses)
router.post('/api/courses', postCourses)
router.put('/api/courses/:id/progress', putCourses)
router.delete('/api/courses/:id', delCourses)


module.exports = router