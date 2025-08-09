require('dotenv').config();//Require the .env file

const express = require('express');
const expressLayout = require('express-ejs-layouts');
const methodOveride = require('method-override');
const cookieParser = require('cookie-parser');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const connectDB = require('./server/config/db');
const {isActiveRoute} = require('./server/helpers/routeHelpers')

const app = express();
const PORT = 3000 || process.env.PORT;//if you wish to publish this project online to a server then you might have to use their default port number and in order to use it we can do process ENV and then Port

//Connect to DB
connectDB();

//We need this two lines in order to search
app.use(express.urlencoded({extended:true}))
app.use(express.json())
 
app.use(cookieParser())
app.use(methodOveride('_method'))

//Cookies
app.use(session({
    secret:'keyboard cat',
    resave : false,
    saveUninitialized:true,
    store : MongoStore.create({
        mongoUrl : process.env.MONGO_URI
    })
}))
//Create public folder
app.use(express.static('public'))

//Templating engines
app.use(expressLayout);
app.set('layout','./layouts/main')//Default location
app.set('view engine','ejs')//Set the view engine to ejs

app.locals.isActiveRoute = isActiveRoute

// Mount the routes at the root path
app.use('/',require('./server/routes/main'))//Homepage

//Seprate routes for the admin
app.use('/',require('./server/routes/admin'))

// Start the server
app.listen(PORT,() =>{
    console.log(`App listening on port ${PORT}`);
})