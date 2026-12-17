require('dotenv').config()
const express = require("express")
const cors = require("cors")
const {Pool} = require("pg")
const bcrypt = require("bcrypt")
const app = express()
const jwt = require('jsonwebtoken')

app.use(express.json())

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT
})

const JWT_SECRET = process.env.JWT_SECRET || process.env.DB_SECRET
const PORT = 3000

app.post("/api/auth/register", async(req, res) => {
    const {first_name, last_name, phone_number, login, password} = req.body

    if(!first_name || !last_name || !phone_number || !login || !password){
        return res.status(400).json({error: 'Заполните все поля'})
    }
    try{

        const hashedPassword = await bcrypt.hash(password, 10)
        const result = await pool.query(
            'insert into users(first_name, last_name, phone_number, login, password_hash) values ($1, $2, $3, $4, $5) returning id, first_name',
            [first_name, last_name, phone_number, login, hashedPassword]
        )
        res.status(201).json(result.rows[0])
    }catch(error){
        console.error('ОШИБКА: ', error)
        res.status(500).json({error: error.message})
    }
})

app.post("/api/auth/login", async(req, res) => {
    const {login, password} = req.body

    try{
        const result = await pool.query(
            'select id, login, password_hash from users where login = $1',
            [login]
        )

        if(result.rows.length === 0){
            return res.status(401).json({error: 'Неверные данные'})
        }
        const user = result.rows[0]
        const valid = await bcrypt.compare(password, user.password_hash)

        if(!valid){
            return res.status(401).json({error: 'Неверные данные'})
        }
        const token = jwt.sign(
            {
                id: user.id,
                login: user.login
            },
            JWT_SECRET,
            {expiresIn: '24h'}
        )

        res.json({
            user: {
                id: user.id,
                login: user.login
            },
            token
        })
    }catch(error){
        console.error('ОШИБКА: ', error)
        res.status(500).json({error: error.message})
    }
})

app.get('/api/menu', async(req, res) => {
    const {type} = req.query;
    try{
        if(!type){
            return res.json([]);
        }
        const types = type.split(',');
        const result = await pool.query("select * from def_menu where type = any($1)", [types])
        res.json(result.rows)
    }catch(error){
        res.status(500).json({error:`Server error: ${error.message}`})
    }
})

app.post('/api/book_table', async(req, res) => {
    const {name, phone_number, persons, date, time} = req.body

    if(!name || !phone_number || !persons || !date || !time ){
        res.status(400).json({error: 'Заполните все поля'})
    }
    try{
        const result = await pool.query('insert into book_table(phone_number, persons, book_date, book_time, name) values ($1, $2, $3, $4, $5)', [phone_number, persons, date, time, name])
        res.status(200).json(result.rows[0])

    }catch(error){
        res.status(500).json({error: `Server error: ${error.message}`})
    }
})

app.get('/api/best_menu', async(req, res) =>{
    try{
        const result = await pool.query('select * from best_menu m left join menu_items i on m.id = i.id_menu')
        res.json(result.rows)
    }catch(error){
        res.status(500).json({error:`Server error: ${error.message}`})
    }
})

app.get('/api/reviews', async(req, res) => {
    try{
        const result = await pool.query('select r.text_review, u.first_name, u.last_name from reviews r left join users u on r.user_id = u.id;')
        res.json(result.rows)
    }
    catch(error){
        res.status(500).json({error:`Server error: ${error.message}`})
    }
})

app.get('/api/recipe', async(req, res) => {
    try{
        const result = await pool.query('select r.name, r.id, r.description, r.img, u.first_name, u.last_name from recipes r left join users u on r.user_id = u.id;')
        res.json(result.rows)
    }catch(error){
        res.status(500).json({error: `Server error: ${error.message}`})
    }
})

app.get('/api/special', async(req, res) => {
    try{
        const result = await pool.query('select * from special_offer;')
        res.json(result.rows)
    }catch(error){
        res.status(500).json({error: `Server error: ${error.message}`})
    }
})

app.post('/api/contact', async(req, res) => {
    const {name, email, phone_number, subject, message} = req.body;
    if(!name || !email || !phone_number || !message){
        return res.status(400).json({error: 'Заполните все поля'})
    }
    try{
        const result = pool.query('insert into contact_message(name, email, phone_number, subject, message) values ($1, $2, $3, $4, $5);', 
            [name, email, phone_number, subject, message])
        res.status(200).json(result.rows[0])
    }catch(error){
        res.status(500).json({error: `Server is error ${error.message}`})
    }
})

app.listen(PORT, () =>{
    console.log(`Server is running on port ${PORT}`)
})