const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const app = express();
const port = 3001;

app.use(bodyParser.json());

mongoose
  .connect("mongodb://mongo:27017/users")
  .then(() => console.log("Connected to MongoDb"))
  .catch((err) => console.log("MongoDb connected error: ", err));

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
});

const User = mongoose.model("User", userSchema);
app.get('/users', async(req, res)=>{
    try {
        const users = await User.find()
        res.status(200).json(users)
    } catch (error) {
        console.error("Error fetching: ", error);
        res.status(500).json({error: "Internal server error"})
    }
})
app.post('/users', async(req, res)=>{
    const {name, email} = req.body;
    try {
        const user = new User({name, email})
        await user.save();
        res.status(201).json(user)
    } catch (error) {
        console.error("Error saving: ", error);
        res.status(500).json({error: "Internal server error"})
    }
})
app.get("/", (req, res) => {
  res.send("Hello World");
});
app.listen(port, () => {
  console.log(`App listening on port ${port}`);
});
