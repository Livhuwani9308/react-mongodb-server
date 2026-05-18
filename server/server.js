const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const UserModel = require('./models/Users.jsx')

const app = express()
app.use(cors())
app.use(express.json())

mongoose.connect('mongodb+srv://livhuwani:127001Mongodb@userscluster.jutybp3.mongodb.net/crud')

app.get('/getUsers', (request, response) => {
    UserModel.find()
    .then(users => response.json(users))
    .catch(error => response.json(error))
})

app.listen(3001, () => {
    console.log('server is running')
})