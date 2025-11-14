const express = require('express') 

const request = require('request');
require('dotenv').config();
const bodyParser = require('body-parser'); //gracias a esto podemos hacer uso del objeto req.body
const app = express() 
const apiKey = process.env.MY_apiKey;

app.use(express.static('public'));
app.use(bodyParser.urlencoded({ extended: true }));
app.set('view engine', 'ejs')



//GET
app.get('/', function (req, res) { 
  //res.send('¡Hola mundo!') 
   res.render('index.ejs');
}) 

//POST
// ... 
// ...

//app.post ('/', function (req, res) {   res.render('index.ejs'); console.log(req.body.city); })

app.post('/', function (req, res) {
  let city = req.body.city;
  let url = `http://api.openweathermap.org/data/2.5/weather?q=${city}&units=imperial&appid=${apiKey}`
request(url, function (err, response, body) {
    if(err){
      res.render('index.ejs', {weather: null, error: 'Error, please try again'});
    } else {
      let weather = JSON.parse(body)
      if(weather.main == undefined){
        res.render('index.ejs', {weather: null, error: 'Error, please try again'});
      } else {
        let weatherText = `It's ${weather.main.temp} degrees in ${weather.name}!`;
        res.render('index.ejs', {weather: weatherText, error: null});
      }
    }
  });
})
app.listen(3000, function () { 
  console.log('¡La aplicación de ejemplo está escuchando en el puerto 3000!') 
})
