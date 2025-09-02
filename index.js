require('dotenv').config()
const http = require('http')

const requests = {}

const processRequest = async key => {
  const httpItem = requests[key].shift()
  if (httpItem) {
    const { req: clientReq, res: clientRes } = httpItem;
    
    const options = {
      hostname: process.env.DESTINATION_HOST,
      port: process.env.DESTINATION_PORT,
      path: clientReq.url,
      ...clientReq
    }
  
    const proxy = http.request(options, res => {
      clientRes.writeHead(res.statusCode, res.headers)
      res.pipe(clientRes, {
        end: true
      });
  
      processRequest(key);
    });
  
    clientReq.pipe(proxy, {
      end: true
    });
  }
}

const server = http.createServer((req, res) => {
  const endpointKey = req.url.split('?')[0].split('/')[1]
  
  if (!requests[endpointKey]) {
    requests[endpointKey] = []
  }
  
  requests[endpointKey].push({ req, res })
  
  if (requests[endpointKey].length === 1) {
    setTimeout(async () => {
      await processRequest(endpointKey)
    }, 2500)
  }
})

const port = process.env.APP_PORT
console.log(`listening on port ${port}`)
server.listen(port)