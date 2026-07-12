const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true}));
app.use(express.json());

app.post('/ussd', (req, res) =>{
    const { sessionId, phoneNumber, text } = req.body;

    console.log(`--- New Incoming Request ---`);
    console.log(`Session ID: ${sessionId}`);
    console.log(`Phone: ${phoneNumber}`)
    console.log(`User typed: "${text}"`)

    let response = "";
    if (!text) {
        responde = "CON Welcome to Agritech \n1. log Crops \n2. Check Prices";
    } else if (text === "1") {
        response = "CON Enter your Crop Name:";
    } else if (text === "1*Maize") {
        response = "CON Enter number of bags:";
    } else {
        response = "END Thank you!  Data saved.";
    }
    res.set('Content-Type', 'text/plain');
    res.send(response);
});

app.listen(PORT, () => {
    console.log(`Local USSD test engine running on port ${PORT}`);
});