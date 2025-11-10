require('dotenv').config({ path: './config/.env' });
const express = require('express');
const mongoose = require('mongoose');
const User = require('./models/User');

const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
.then(() => console.log('MongoDB connecté avec succès'))
.catch(err => console.log(err));

app.get('/users', async (req, res) => {
    try { const users = await User.find(); res.json(users); }
    catch (err) { res.status(500).json({ message: err.message }); }
});

app.post('/users', async (req, res) => {
    const user = new User({ name: req.body.name, email: req.body.email });
    try { const newUser = await user.save(); res.status(201).json(newUser); }
    catch (err) { res.status(400).json({ message: err.message }); }
});

app.put('/users/:id', async (req, res) => {
    try { const updatedUser = await User.findByIdAndUpdate(req.params.id, req.body, { new: true }); res.json(updatedUser); }
    catch (err) { res.status(400).json({ message: err.message }); }
});

app.delete('/users/:id', async (req, res) => {
    try { await User.findByIdAndDelete(req.params.id); res.json({ message: 'Utilisateur supprimé avec succès' }); }
    catch (err) { res.status(500).json({ message: err.message }); }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Serveur lancé sur le port ${PORT}`));
