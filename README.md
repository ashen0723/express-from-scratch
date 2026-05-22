# express-from-scratch
Building an Express-inspired web framework from scratch to learn how servers, routing, and request handling work internally.


| Phase | What You Learn                      |
| ----- | ----------------------------------- |
| 1     | How Node HTTP server works          | -[X]
| 2     | Routing system                      | -[ ]
| 4     | Request/Response objects            | -[ ]
| 5     | JSON body parser                    | -[ ]
| 6     | Static file serving                 | -[ ]
| 7     | Event system                        | -[ ]
| 8     | Final framework structure           | -[ ]
| 9     | Build REST API using your framework | -[ ]

## phase 01 = understanding how server works 
* http module eken server create , request send karanna,responses handle karanna 
* api meken kale server eka hadanna .. 

Browser
 ↓
HTTP
 ↓
TCP  
 ↓
IP
 ↓
Server

tcp - transmission control protocol = divices dekk athara communication karana protocol eka 
req - me object eke  thama method,url ,headers,body stream store wela thiyenne
res - meka thama http responce eka end karanne 

* Full Internal Flow

http.createServer()

↓

Create TCP Server

↓

listen(3000)

↓

Browser Connect

↓

TCP Handshake 

↓

Receive Bytes

↓

HTTP Parser

↓

Create req

↓

Create res

↓

Run Callback

↓

Send Response

↓

Close / Keep Alive


## phase 02 = create routing system and understanding it 