const express = require('express');
const app = express()

//USE PROXY SERVER TO REDIRECT THE INCOMMING REQUEST
const httpProxy = require('http-proxy')
const proxy = httpProxy.createProxyServer();

const jwt = require('jsonwebtoken')
require('dotenv').config()
const JWT_SECRETE = process.env.JWT_SECRETE;

const STUDENT_SERVICE_URL = process.env.STUDENT_SERVICE_URL || 'http://localhost:5001';
const TEACHER_SERVICE_URL = process.env.TEACHER_SERVICE_URL || 'http://localhost:4001';
const REGISTRATION_SERVICE_URL = process.env.REGISTRATION_SERVICE_URL || 'http://localhost:5002';
const AUTHENTICATION_SERVICE_URL = process.env.AUTHENTICATION_SERVICE_URL || 'http://localhost:5003';


function authToken(req, res, next) {
    console.log(req.headers.authorization)
    const header = req?.headers.authorization;
    const token = header && header.split(' ')[1];

    if (token == null) return res.status(401).json("Please send token");

    jwt.verify(token, JWT_SECRETE, (err, user) => {
        if (err) return res.status(403).json("Invalid token", err);
        req.user = user;
        next()
    })
}

function authRole(role) {
    return (req, res, next) => {
        if (req.user.role !== role) {
            return res.status(403).json("Unauthorized");
        }
        next();
    }
}


//REDIRECT TO THE STUDENT MICROSERVICE
app.use('/student', authToken, authRole('student'), (req, res) => {
    console.log("INSIDE API GATEWAY STUDENT ROUTE")
    proxy.web(req, res, { target: STUDENT_SERVICE_URL });
})

//REDIRECT TO THE TEACHER MICROSERVICE
app.use('/teacher', authToken, authRole('teacher'), (req, res) => {
    console.log("INSIDE API GATEWAY TEACHER ROUTE")
    proxy.web(req, res, { target: TEACHER_SERVICE_URL });
})

//REDIRECT TO THE REGISTRATION MICROSERVICE
app.use('/registration', (req, res) => {
    console.log("INSIDE API GATEWAY REGISTRATION ROUTE")
    proxy.web(req, res, { target: REGISTRATION_SERVICE_URL });
})

//REDIRECT TO THE AUTHENTICATION MICROSERVICE
app.use('/authentication', (req, res) => {
    console.log("INSIDE API GATEWAY AUTHENTICATION ROUTE")
    proxy.web(req, res, { target: AUTHENTICATION_SERVICE_URL });
})

app.listen(3000, () => {
    console.log("API Gateway Service is running on PORT NO : ", 3000)
})