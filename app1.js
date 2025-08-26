const express = require("express")
const path = require('path')
const bcrypt = require('bcryptjs')
const cookieParser = require("cookie-parser")
const jwt = require('jsonwebtoken')
const { log } = require("console")

const app = express()


app.set("view engine", "ejs")
app.use(cookieParser())
app.use(express.json())
app.use(express.static(path.join(__dirname, "public")))
app.use(express.urlencoded({ extended: true }))

//Cookies part
// app.get("/", (req, res) => {
//     res.cookie("name", "hetal") //set cookie 
//     res.send("done")
// })

// app.get("/read", (req, res) => {
//     console.log(req.cookies)
//     res.send("Read apge") //read cookie using req
// })

//bcrypt  part
// app.get("/", (req, res) => {
// hashPassword salt 
//    bcrypt.genSalt(10, function(err, salt) {
//     console.log(salt)
//      bcrypt.hash("password",salt,function(ee,hash) {
//         console.log(hash)
//      })
// });

//compare decreipt

// bcrypt.compare("password", "$2b$10$WBxIf.Ipv3nvW0VhKCsAFOQ1Gghz4dAz8XrA09rshC/39UEt1bjKC", function (e, res) {
//     console.log(res)
// })
// res.send("done")
// })



// jsonwebtoken part

app.get("/", (req, res) => {
    let token = jwt.sign({ email: "sr@gmail.com" }, "secret")
    console.log(token)
    res.cookie("token", token)
    res.send("hello")
})

app.get("/show", (req, res) => {
    console.log(req.cookies.token)
    res.send("Hy")
})

app.get("/verify", (req, res) => {
    let data = jwt.verify(req.cookies.token, "secret")
    console.log(data)
    res.send(`Hy ${data}`)
})
app.listen(3000)