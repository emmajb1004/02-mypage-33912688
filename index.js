var http = require("http");
const port = 8000;

http.createServer(function(req,res) {
    res.writeHead(200, {"Content-Type": "text/html"});
    res.end(`<!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Emma Bass</title>
        
        <style>
            body {
                font-family:'Gill Sans', 'Gill Sans MT', Calibri, 'Trebuchet MS', sans-serif;
                background-color: cornflowerblue;
                color: ghostwhite;
                margin: 20px;
                text-align: center;
            }
        </style>
    </head>
    <body>
        <h1>Hello, I'm Emma Bass</h1>
        <h2>About Me</h2>
        <p">I am a direct entry student going into my final year of
            my Bachelors in Computer Science. I am from Michigan in the U.S.A. but 
            I also lived in New York City for 4.5 years.</p>
    </body>
    </html>`);
    }).listen(port, function() {
        console.log(`Node server is running on port ${port}...`);
});
