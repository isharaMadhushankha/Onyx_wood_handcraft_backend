import express from "express"

const app = express();

app.get("/",()=>{
    console.log("get request is receved");
});

app.post("/",()=>{
    console.log("post request is receved")
});


app.listen(5000,()=>{
    console.log("server is running on port 5000");
})
