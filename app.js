const express = require('express')
const cookieParser = require('cookie-parser')
const userModel = require("./models/userModel")

const jwt = require("jsonwebtoken")
const bcrypt = require("bcryptjs")
const app = express()
const Path = require('path')



app.set("view engine", "ejs")
app.use(express.json())
app.use(express.static(Path.join(__dirname, "public")))
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())

app.get("/", (req, res) => {
    res.render("index")
})
app.get("/Login", (req, res) => {
    res.render("Login")
})

app.get("/wel", isLoggedIn, (req, res) => {
    res.render("Wellcome")
})

app.post('/Create', async (req, res) => {
    let { name, email, password, age } = req.body;
    bcrypt.genSalt(10, function (e, salt) {
        bcrypt.hash(password, salt, async function (ee, hash) {

            let data = await userModel.create({
                name,
                email,
                password: hash,
                age
            })
            console.log(data)


        })
    })
    let token = jwt.sign({ email: email }, "secret",)
    res.cookie("token", token)
    res.redirect("/Login")

})

// app.post('/Logduser', (req, res) => {
//     // console.log(req.body)
//     let { email, password } = req.body;
//     let decoded = jwt.verify(req.cookies.token, "secret");

//     bcrypt.compare(password, async  (e, result) {
//         let Datas = await userModel.findOne({
//             email: decoded,
//             password: result
//         })
//         console.log(Datas)
//     })
//     res.redirect('/wel')
// })

function isLoggedIn(req, res, next) {
    try {
        let token = req.cookies.token;
        if (!token) {
            return res.redirect("/Login");
        }

        let decoded = jwt.verify(token, "secret");
        req.user = decoded;
        next();
    } catch (err) {
        return res.redirect("/Login");
    }
}


app.post('/Logduser', async (req, res) => {
    let { email, password } = req.body;

    let user = await userModel.findOne({ email });
    if (!user) return res.send("User not found");

    bcrypt.compare(password, user.password, (err, result) => {
        if (result) {
            let token = jwt.sign({ email: user.email }, "secret")
            res.cookie("token", token)
            console.log("Login success:", user);
            res.redirect('/wel');
        } else {
            console.log("Invalid credentials");
            res.redirect('/Login');
        }
    });
});
app.get("/Logout", (req, res) => {
    let token  =  req.cookies("tokan",tokan)
    console.log(token)
    // res.clearCookie("tokan",tokan)
    res.redirect("/")
})

// app.post('/LogIns', async (req, res) => {
//     let { name, email, password, age } = req.body;


//     bcrypt.compare(password, hash, async function (e, res) {
//         console.log(res)
//         let data = await userModel.create({
//             email,
//             password: hash,
//         })
//         console.log(data)
//     })

//     res.redirect("/wel")

// })




app.listen(3000)


// get no changes
// post changes perfor
