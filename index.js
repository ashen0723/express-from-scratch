const http = require('http');

function miniExpress () {
    const server = http.createServer((req,res) => {
        console.log(req.method);
        console.log(req.url);

        res.end('miniExpress is running ...!');
    });

    return server;
};

const appServer = miniExpress();

appServer.listen(3000 , () => {
    console.log("Running ... !")
});
