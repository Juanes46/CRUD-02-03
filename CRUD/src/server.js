//Creando server

const http = require("http")  // Lo que vamos a usar peticiones ( lo que vamos a trabajar)
const fs = require("fs")   //fyle sistem ( escribir y leer de un sistema de archivos)
const path = require("path")   // Ruta ( manejar rutas absolutas en el servidor) - ayuda a donde tengo que dirigirme
const handleItemsRoutes = require("./routes/items") //Rutas de navegacion si le llega url para la API entonces la funcion que esta es la que va a manejar desde las rutas 


const PORT = 3000 //Comunicacion con el front 
const PUBLIC_PATH = path.join(__dirname, "..", "public") // dirname directorio del ..... actual 


//Parte del servidor 
const server = http.createServer((req, res) => {
    //Rutas API
    if (handleItemsRoutes(req, res)) return;

    //Archivos estaticos
    let filePath = req.url === "/" ? "index.html" : req.url  //If lineal 
    const extname = path.extname(filePath)
    const mimeTypes = {
        ".html": "text/html",
        ".css": "text/css",
        ".js": "text/javascript",
        ".json": "application/json",
        ".png": "image/png"
    } // Tipos de informacion que se va a manejar 

    const fullPath = path.join(PUBLIC_PATH, filePath)

    let contentType = mimeTypes[extname] || "text/plain"

    fs.readFile(fullPath, (err, content) => {
        if (err) {
            if (err.code === "ENOENT") {
                res.writeHead(404)
                res.end("404 Not Found")

            } else {
                res.writeHead(500)
                res.end("Error del servidor:", err.code)
            }
        } else {
            req.writeHead(200, { "Content-Type": contentType })
            res.end(content)

        }
    }

    )
}) //Parametros de funciones 

server.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`)
})

// Resumen : 