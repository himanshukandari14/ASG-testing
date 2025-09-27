const express = require('express')

const app = express();


app.get('/',(req,res)=>{
    res.send("helllo ji thi is asg testing")
})

app.listen(3000)