
const express = require("express");

const app = express();
const PORT = 3000;

//Middleware

app.use(express.json());

//Temporary database

let users = [
    {id: 1, name: "Sandeep", email: "sandeepsing.sre@gmail.com"},
    {id: 2, name: "Rahul", email: "srahul@gmail.com"}
];

//GET -Get all users

app.get("/api/users", (req, res)=>{
    res.status(200).json({
        success: true,
        data: users
    })
})



//Get- Get user by ID

app.get("/api/users/:id", (req, res) => {
    const id = Number(req.params.id);

    const user = users.find(user => user.id === id);

    if(!user){
        return res.status(404).json({
            success: false,
            message: "User not found"
        });
    }

    res.status(200).json({
        success: true,
        data: user
    });
});


// POST -  create user

app.post("/api/users", (req, res) => {
    const {name, email} = req.body;

    if(!name || !email){
        return res.status(400).json({
            success: false,
            message: "Name and email are required"
        });
    }

    const newUser = {
        id: users.length ? Math.max(...users.map(u => u.id)) + 1 : 1,
        name,
        email
    };

    users.push(newUser);

    res.status(201).json({
        success: true,
        message: "User created sucessfulluy",
        data: newUser
    });

});



// PUT - Update user
app.put("/api/users/:id", (req, res) =>{
    const id = Number(req.params.id);

    const user =  users.find(user => user.id === id);

    if(!user) {
        return res.status(404).json({
            success: false,
            message:  "User Not found"
        });
    }

    const {name ,email} = req.body;

    if(!name || !email) {
        return res.status(400).json({
            success: false,
            message: "Name and email are required"
        });
    }

    user.name = name;
    user.email = email;

    res.status(200).json({
        success: true,
        message: "User updated successfully",
        data: user
    });
});


//DELETE- Delete user

app.delete("/api/users/:id", (req, res)=>{
    const id = Number(req.params.id);

    const userExist = users.some(user => user.id === id);

    if(!userExist){
        return resizeBy.status(404).json({
            success: false,
            message: "User not Found"
        })
    }

    users = users.filter(user => user.id !== id);

    res.status(200).json({
        success: true,
        message: "User deleted successfully"
        });
});


//Start server
app.listen(PORT, ()=> {
    console.log(`Server running at http://localhost:${PORT}`);
});

