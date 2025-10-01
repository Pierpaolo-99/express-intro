const express = require('express')
const app = express()
const port = 3000;

app.listen(port, () => {
    console.log(`Server is running on port http://localhost${port}`);
})

/*app.get('/', (req,res) => {
    res.send('Hello, World!')
})*/

/*app.get('/', (req,res) => {
    console.log(res);
})*/

/*app.get('/', (req,res) => {
    if (req.query.name){
        res.send(`<h1>Hello, ${req.query.name}!</h1>`);
    }
    else {
        res.send(`<h1>Hello, Express!</h1>`)
    }
})*/

/*app.get('/', (req,res) => {
    const person = {
        'name': 'John',
        'age': 30,
        'city': 'New York'
    }

    res.json(person);
})*/

app.use(express.static('public'));

app.get('/', (req,res) => {

    res.send(`
        <h1>Express Pizzeria</h1>
        <img src="/images/diavola.jpeg" alt="Express">
        `)
})

app.get('/api/v1/pizze', (req,res) => {

    const pizze = [
        {
            id: 1,
            name: 'Margherita',
            price: 10,
            ingrediets: ['tomato','mozzarella','basil'],
            img: '/images/margherita.webp'
        },
        {
            id: 1,
            name: 'Margherita',
            price: 10,
            ingrediets: ['tomato','mozzarella','spicy salami'],
            img: '/images/diavola.jpeg'
        },
        {
            id: 1,
            name: 'Margherita',
            price: 10,
            ingrediets: ['tomato','garlic','oregano'],
            img: '/images/marinara.jpeg'
        },
        {
            id: 1,
            name: 'Margherita',
            price: 10,
            ingrediets: ['tomato','mozzarella'],
            img: '/images/bufalina.jpeg'
        },
        {
            id: 1,
            name: 'Margherita',
            price: 10,
            ingrediets: ['tomato','mozzarella','mushrooms','olives','ham'],
            img: '/images/4_formaggi.jpeg'
        }
    ]

    const data = {
        success: true,
        pizzeria: 'Express Pizzeria',
        menu: pizze
    }

    console.log(pizze);
    
    res.json(data)
})