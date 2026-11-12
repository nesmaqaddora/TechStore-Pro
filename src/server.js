const express = require('express');
const app = express();
const port = 3000;


app.set('view engine', 'ejs');

app.set('views', './src/views'); 


app.use(express.urlencoded({ extended: true }));


let inventory = [
    { id: 1, name: 'Dell XPS 15 Laptop', price: 1299, quantity: 5 },
    { id: 2, name: 'Samsung 4K Monitor', price: 350, quantity: 15 },
    { id: 3, name: 'Apple MacBook Pro M3', price: 1999, quantity: 8 },
    { id: 4, name: 'Logitech MX Master 3S Mouse', price: 99, quantity: 25 },
    { id: 5, name: 'Keychron K2 Mechanical Keyboard', price: 85, quantity: 12 },
    { id: 6, name: 'Sony WH-1000XM5 Headphones', price: 398, quantity: 3 },
    { id: 7, name: 'Asus ROG Strix RTX 4090', price: 1599, quantity: 0 },
    { id: 8, name: 'Intel Core i9-14900K Processor', price: 589, quantity: 10 },
    { id: 9, name: 'Corsair Vengeance 32GB RAM', price: 115, quantity: 30 },
    { id: 10, name: 'Samsung 990 Pro 2TB SSD', price: 169, quantity: 18 },
    { id: 11, name: 'iPad Pro 12.9-inch', price: 1099, quantity: 4 },
    { id: 12, name: 'Apple AirPods Pro 2', price: 249, quantity: 0 },
    { id: 13, name: 'Razer Blade 16 Gaming Laptop', price: 2699, quantity: 6 },
    { id: 14, name: 'LG UltraGear 27-inch Monitor', price: 299, quantity: 14 },
    { id: 15, name: 'Elgato Stream Deck MK.2', price: 149, quantity: 9 },
    { id: 16, name: 'Shure SM7B Microphone', price: 399, quantity: 2 },
    { id: 17, name: 'NZXT Kraken Elite Cooler', price: 279, quantity: 11 },
    { id: 18, name: 'Xbox Wireless Controller', price: 59, quantity: 40 },
    { id: 19, name: 'Secretlab Titan Evo Chair', price: 549, quantity: 0 },
    { id: 20, name: 'Anker 737 Power Bank', price: 149, quantity: 22 }
];



app.get('/', (req, res) => {
    
    const totalProducts = inventory.length;
    
    
    const totalValue = inventory.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    
    const lowStockCount = inventory.filter(item => item.quantity <= 5 && item.quantity > 0).length;

    
    res.render('index', { 
        products: inventory, 
        stats: { totalProducts, totalValue, lowStockCount } 
    });
});


app.get('/add', (req, res) => res.render('add'));


app.post('/add', (req, res) => {
    const newProduct = {
        id: inventory.length > 0 ? inventory[inventory.length - 1].id + 1 : 1,
        name: req.body.name,
        price: req.body.price,
        quantity: req.body.quantity
    };
    inventory.push(newProduct);
    res.redirect('/'); 
});



app.get('/edit/:id', (req, res) => {
    const product = inventory.find(p => p.id == req.params.id);
    res.render('edit', { product });
});


app.post('/edit/:id', (req, res) => {
    const product = inventory.find(p => p.id == req.params.id);
    if(product) {
        product.name = req.body.name;
        product.price = req.body.price;
        product.quantity = req.body.quantity;
    }
    res.redirect('/');
});


app.get('/delete/:id', (req, res) => {
    inventory = inventory.filter(p => p.id != req.params.id);
    res.redirect('/');
});


app.get('/about', (req, res) => res.render('about'));


app.get('/contact', (req, res) => res.render('contact', { successMessage: null }));


app.get('/faq', (req, res) => res.render('faq'));


app.post('/contact', (req, res) => {
    
    console.log("📩 New message received from the website!");
    console.log("Name:", req.body.fullName);
    console.log("Message:", req.body.message);
    console.log("-----------------------");
    
    
    res.render('contact', { successMessage: 'Your message has been received successfully. We will contact you shortly.' });
});



app.listen(port, () => {
    console.log(`Tech Store Server is running on http://localhost:${port}`);
});