require('dotenv').config();
const express=require('express');
const app=express();
const db=require('./app/config/db');
const flash = require('connect-flash');
const session = require('express-session');
db();

app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.set('view engine','ejs');
app.set('views','views');

app.use(express.static('public'));

app.use(session({
  secret: 'my-secret-key',
  resave: false,
  saveUninitialized: true
}));

app.use(flash());

app.use((req, res, next) => {
  res.locals.success = req.flash('success');
  res.locals.error = req.flash('error');
  next();
});

const studentRoutes=require('./app/router/studentRoutes');
app.use(studentRoutes)

const port=3001;
app.listen(port,()=>{
    console.log(`server is running on port no--> http://localhost:${port}`)
})