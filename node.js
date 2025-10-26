const http = require('http');

const todos = [
    {
        id: 1,
        name: 'Todo one'
    },
    {
        id: 2,
        name: 'Todo two'
    }
]
// ==============> Sending data to the client ==============>
const server = http.createServer((req, res) => {
    const { headers, url, method } = req;

    // res.setHeader('Content-Type', 'text/html');
    // res.setHeader('Content-Type', 'application/json');

    // Short way to set the status code and headers

    // =======> Success Response =======>
    // res.setHeader('X-Powered-By', 'Node.js');

    // // res.write('<h1>Hello</h1>');
    // res.end(JSON.stringify({
    //     status: 'success',
    //     data: todos
    // })); //If the data is one liner we can directly add in here

    console.log('======> Header data', req.headers.authorization);

    // Reading stream data
    let body = [];
    req.on('data', (chunck) => {
        body.push(chunck);
    }).on('end', () => {
        body = Buffer.concat(body).toString();

        if(method === 'GET' && url === '/todos') {
            res.writeHead(200, {
                'Content-Type': 'application/json',
                'X-Powered-By': 'Node.js'
            })
            res.end(JSON.stringify({
                success: true,
                data: todos
            }))
        } else if(method === 'POST' && url === '/todos') {
            const { id, name } = JSON.parse(body);
            todos.push({ id, name });
            res.writeHead(201, {
                'Content-Type': 'application/json',
                'X-Powered-By': 'Node.js'
            })
            res.end(JSON.stringify({
                success: true,
                data: todos
            }))
        } else {
            res.writeHead(404, {
                'Content-Type': 'application/json',
                'X-Powered-By': 'Node.js'
            })
            res.end(JSON.stringify({
                success: false,
                message: 'Not Found',
                data: null
            }))
        }
    })


});

const PORT = 5000;
server.listen(PORT, () => console.log('Server running in port ', PORT));