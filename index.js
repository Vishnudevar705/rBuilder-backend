// 1. import json-server
const jsonServer = require('json-server')

// 5. import cors

 const cors = require("cors")

// 2.  Create a server using json-server

const server = jsonServer.create()

// 3. Setup a middleware
 const middleware = jsonServer.defaults()

// 4. Setup routes
 
 const route = jsonServer.router("db.json")

// 6. Implementing use 
  server.use(cors)
  server.use(middleware)
  server.use(route)

// 7.  Create a port  
  const PORT = process.env.PORT || 3000
// 8. Start Server
server.listen(PORT,()=>{
    console.log("Server running in port",PORT);
    
})