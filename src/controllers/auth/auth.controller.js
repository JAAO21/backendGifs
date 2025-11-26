const UserModel = require('../../models/user.model');

const bcrypt=require('bcrypt')
const jwt = require('jsonwebtoken');

const generateAccesToken = (username, _id,name, lastName) => {
    const auth = { username, _id, name, lastName };
    var token = jwt.sign(auth, process.env.JWT_APIKEY, { expiresIn: '1d' });
    return token
}

const SignUp = async (req, res) => {
    const { username, password, email, name, lastName, identificationType, identificationNumber, age, gender, birthDay } = req.body;
    const saltRounds = 10;
    bcrypt.genSalt(saltRounds, (err, salt) => {
        if (err) res.status(400).json({ err })
        bcrypt.hash(password, salt, (err, hash) => {
            const body = { username, password: hash, email, name, lastName, identificationType, identificationNumber, age, gender, birthDay };
            if (err) res.status(400).json({ err })
            Register(body, res);
        })
    })
}

const Register = async (body, res) => {
    const find = await UserModel.find({ username: body.username });
    if (!find) res.json({ message: 'user exist' });
    try {
        const createUser = new UserModel(body)
        await createUser.save();
        res.json({
            message: 'User created',
            status: true
        })
    } catch (error) { res.status(400).json({ error }) }
}


const SignIn = async (req, res) => {
    const { userName, password } = req.body;
    try {
        const find = await UserModel.find({ username:userName })
         if (find.length>0) {
             const { username, _id, name, lastName } = find[0];
             console.log('entro',find[0])
            const accesToken = generateAccesToken(username, _id, name, lastName);
            bcrypt.compare(password, find[0].password, function (err, result) {
                res.header('authorization', accesToken).json({
                    message: 'autenticated user',
                    token: accesToken,
                    status:true
                })
            });
        } else {
            console.log('entro al error')
            res.json({ message: 'User not fount', status: false })
        } 

    } catch (error) { console.log(error) }
}

module.exports = { SignUp, SignIn }