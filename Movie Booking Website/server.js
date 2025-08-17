const express = require('express'); 
const mongoose = require('mongoose'); 
const path = require('path'); 
const port = 3019; 
 
const app = express(); 
 
// Middleware to parse URL-encoded data and serve static files 
app.use(express.urlencoded({ extended: true })); 
app.use(express.json()); 
 
// Connect to MongoDB (Movies database) 
mongoose.connect('mongodb://127.0.0.1:27017/Movies', { 
    useNewUrlParser: true, 
    useUnifiedTopology: true, 
}); 
const db = mongoose.connection; 
db.once('open', () => { 
    console.log("MongoDB connection successful"); 
}); 
 
// Define the movie schema and model 
const movieSchema = new mongoose.Schema({ 
    title: String, 
    duration: String, 
    imageUrl: String, 
    genre: String, 
}, { collection: 'Movie_data' }); 
 
const Movie = mongoose.model("Movie", movieSchema); 
 
// Define the user schema and model for login details 
const userSchema = new mongoose.Schema({ 
    email: String, 
    password: String 
}, { collection: 'User_data' }); 
 
const User = mongoose.model("User", userSchema); 
 
// Define the cart schema and model for storing cart data 
const cartSchema = new mongoose.Schema({ 
    movieTitle: String, 
 
  
    theatreName: String, 
    seatingCategory: String, 
    totalPrice: Number 
}, { collection: 'Cart_data' }); 
 
const Cart = mongoose.model("Cart", cartSchema); 
 
// Serve the login page first 
app.get('/', (req, res) => { 
    res.sendFile(path.join(__dirname, 'login.html')); 
}); 
app.use(express.static(__dirname)); 
 
// Handle form submission and store login details in the database 
app.post('/post', async (req, res) => { 
    const { Email, Password } = req.body; 
    console.log("User submitted:", { Email, Password }); 
 
    try { 
        const newUser = new User({ 
            email: Email, 
            password: Password 
        }); 
        await newUser.save(); 
        console.log("User saved successfully"); 
        res.redirect('/index.html'); 
    } catch (error) { 
        console.error("Error saving user:", error); 
        res.status(500).send("Error saving user data"); 
    } 
}); 
 
// Serve the index.html page 
app.get('/index.html', (req, res) => { 
    res.sendFile(path.join(__dirname, 'index.html')); 
}); 
 
// Fetch movies from the database 
app.get('/movies', async (req, res) => { 
    try { 
        const movies = await Movie.find({}); 
        res.json(movies); 
    } catch (error) { 
        console.error("Error fetching movies:", error); 
        res.status(500).send("Error fetching movie data"); 
    } 
}); 
 
// Handle storing cart data 
app.post('/add-to-cart', async (req, res) => { 
    const { movieTitle, theatreName, seatingCategory, totalPrice } = req.body; 
 
  
 
    try { 
        const newCartItem = new Cart({ 
            movieTitle, 
            theatreName, 
            seatingCategory, 
            totalPrice 
        }); 
        await newCartItem.save(); 
        console.log("Cart data saved successfully"); 
        res.status(200).send("Cart data saved successfully"); 
    } catch (error) { 
        console.error("Error saving cart data:", error); 
        res.status(500).send("Error saving cart data"); 
    } 
}); 
 
// Start the server 
app.listen(port, () => { 
    console.log(`Server started on port ${port}`); 
});