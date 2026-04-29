const express = require("express");
const app = express();

app.use(express.json())

app.get("/users", (req, res) => {
    try {
        res.status(200).json({
            "name": "john",
            "number": 1234567890,
            "uid": "123abc",
        })
    } catch (error) {
        console.log(error)
    }
})

// authenticated api using middleware
app.get("/users/:id", (req, res) => {
    try {
        let { id } = req.params;

        let tokens = [123, 512, 1000];
        let data = [
            {
                studentid: 123,
                marks: [{
                    science: 90,
                    english: 85,
                    maths: 75,
                }],
            },
            {
                studentid: 512,
                marks: [{
                    science: 50,
                    english: 60,
                    maths: 55,
                }],
            },
            {
                studentid: 1000,
                marks: [{
                    science: 63,
                    english: 79,
                    maths: 95,
                }],
            }
        ]

        let isPermissionGranted = false;
        for (let i = 0; i < tokens.length; i++) {
            if (parseInt(id) === tokens[i]) {
                isPermissionGranted = true;
            }
        }

        if (isPermissionGranted === false) {
            console.log("id not equal to 123", id)
            return res.status(404).json({
                message: "please enter a valid id"
            })
        }

        let getData = () => {
            for (let i = 0; i < data.length; i++) {
                if(data[i].studentid === parseInt(id)){
                    return data[i].marks;
                }
            }
        }

        // access data
        res.status(200).json({
            message: "access granted",
            data: getData(),
        })
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "internal server error",
            error: error,
        })
    }
})


const port = 3000;
app.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
})