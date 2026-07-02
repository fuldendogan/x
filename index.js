const server = require("./api/server.js");
require("dotenv").config();
const port = process.env.PORT || 3000;


//simdi standart server dinleyip yazdiralim


server.listen(port, () => {
    console.log(`Server is listening on port ${port}`);
})
