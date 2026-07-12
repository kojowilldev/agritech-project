const express = require('express');
const app = express();
const fs = require('fs');

//Tell the server to understand data coming from mobile phones
app.use(express.json());
app.use(express.urlencoded({ extended: false}));


// Create our main ussd endpoint
app.post('/ussd', (req, res)   => {
    //1. Get the text variablesent by the mobile network
    const text  = req.query.text || req.body.text ||'';

    let response = '';

    //Split the incoming textstring by the asterisk to see the path array
    // e.g.,"1*3*50" becomes ["1", "3", "50"]
    const textArray = text.split('*');
    
    if (text === ''){
        //Main Menu
        response =`CON Greenfield Farm Portal\n1. Log Crop Harvest\n2. Check Weather`;
    }
    else if (text === '1'){
        // Crop Selection Menu (All 5 crops)
        response = `CON Select Crop:\n1. Yam\n2. Cassava\n3. Maize\n4. Cashew\n5. Cocoa`;
    }
    else if (textArray.length === 2 && textArray[0] === '1') {
        // The user selected a crop! Now ask for the Quantity.
        // textArray[1] holds their crop choice (1, 2, 3, 4, or 5)
        let cropName ='';
        if (textArray[1] === '1') cropName = 'Yam';
        if (textArray[1] === '2') cropName = 'Cassava';
        if (textArray[1] === '3') cropName = 'Maize';
        if (textArray[1] === '4') cropName = 'Cashew';
        if (textArray[1] === '5') cropName = 'Cocoa';

        response = `CON Enter tatal bags of ${cropName} harvested:`;
    }
    else if (textArray.length === 3 && textArray[0] === '1'){
        // 1. Map and Validate the crop selection
        let cropName = '';
        const cropOption = textArray[1];

        if (cropOption === '1') cropName = 'Yam'
        else if (cropOption === '2') cropName = 'Cassava';
        else if (cropOption === '3') cropName = 'Maize';
        else if (cropOption === '4') cropName = 'Cashew';
        else if (cropOption === '5') cropName = 'Cocoa';
        else{
            // If the user entered an invalid crop option (e.g. 6)
            response = `END Error: Invalid Crop Selection. Please start over.`;
            return res.send(response);
        }

        //2. Validate the quantity input
        const bagsInput = textArray[2].trim();
        const bags = parseInt(bagsInput, 10);

        // Check if the input is not a number, or if it is less than or equal to zero
        if (isNaN(bags) || bags <= 0){
            response = `END Error: Invalid quantity "${bagsInput}". Please enter a valid number of bags.`;
            return res.send(response);
        }

        //3. Format data and safe-append to CSV
        const timestamp = new Date().toISOString().replace(/T/,' ').replace(/\..+/, ''); //e.g., 2026-06-03 08:30:00
        const logLine = `${timestamp},${cropName},${bags}\n`;

//--- SMART SAFE KEEPING WITH HEADERS ---
const logFile = 'harvest_logs.csv';

//Check if the file already exists on your laptop
fs.access(logFile, fs.constants.F_OK, (err) =>{
    if (err) {
        //File does not exist yet! Lets create it with Headers first
        const headers = 'Date,Crop,Bags\n';
        fs.writeFile(logFile, headers + logLine, (writeErr) =>{
            if (writeErr) console.error('Error writing new file:', writeErr.message);
            else console.log(`Created new file with headers and logged: ${bags} bags of ${cropName}`);
        })
    }else{
        //File already exists, append the data row normally
        fs.appendFile(logFile, logLine, (appendErr) =>{
            if (appendErr) console.error('Error appending data:', appendErr.message);
            else console.log(`Logged Successfully to existing file: ${bags} bags of ${cropName}`);
        });
    }
});
//------------------------------------------------------------------------------------------------------
    response =`END Success! Logged ${bags} bags of ${cropName}. Thank you.`;
    }
    else{
        response = `END Invalid selection. Please try again.`;
    }

    //3. Send the plain text back to the phone screen
    res.set('Content-Type', 'text/plain')
    res.send(response);

});
// Start your local server on port 3000
app.listen(3000, () => {
    console.log('Success! Your AgriTech backend is running on port 3000');
}) 
