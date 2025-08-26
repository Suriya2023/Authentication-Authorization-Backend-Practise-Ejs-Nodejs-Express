const cookieParser = require('cookie-parser')
const express = require('express')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

const app = express()
app.use(cookieParser())

// app.get("/", (req, res) => {
//     res.cookie("name", "Suraj")
//     res.send("hello")
// })
// app.get("/send", (req, res) => {
//     console.log(req.cookies)
//     res.send("s")
// })

// app.get("/", (req, res) => {
//     bcrypt.genSalt(10, function (e, salt) {
//         console.log(salt)
//         bcrypt.hash("password", salt, function (e, result) {
//             console.log(result)
//         })
//     })
//     res.send("Hellow")
// })

// app.get("/hash", (req, res) => {
//     bcrypt.compare("password", "$2b$10$A.B8kY6RBo3zI5OtoMnpqe955ieCDSmvQZlXGqkDIesmnd8m3tXYa", function (e, res) {
//         console.log(res)
//     })
//     res.send("data")
// })


// app.get("/", (req, res) => {
//     let Token = jwt.sign({ email: "sr@gmial.com" }, "secret")
//     res.cookie("Token", Token)
//     console.log(Token)
//     res.send(`hello ${Token} `)
// })

// app.get("/show", (req, res) => {

//     let vari = jwt.verify(req.cookies.Token, "secret")
//     console.log(req.cookies.Token)
//     console.log(vari)
//     res.send("decrept")
// })

app.listen(3000)


// cookie set get
// bcrypt salt hash
// JsonWebTokenError