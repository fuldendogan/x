const express = require("express");
const cors = require("cors");
const registerValidation = require("../middleware/register");
const server = express(); //Sonra Express’i çalıştırıp bir server oluşturuyorum:




//artik middlewareleri tanimliyorum
server.use(cors());
server.use(express.json()); //a// Request ve response’ları JSON formatında kullanmak için
//simdi bir calistiralim deneyelim




const users = [
    { id: 1, name: "Fulden Gurcan", email: "fulden@example.com", createdAt: "2026-01-10T09:15:00.000Z" },
    { id: 2, name: "John Doe", email: "john.doe@example.com", createdAt: "2026-01-12T14:20:00.000Z" },
    { id: 3, name: "Test test", email: "test.test@example.com", createdAt: "2026-01-18T08:05:00.000Z" },
];


server.get("/api/kullanicilar", (req, res) => {
    console.log("Get istegi geldi");
    return res.status(200).json(users);
});
//http://localhost:3000



server.post("/api/kayitol", registerValidation, (req, res) => {
    const user = {
        username: req.body.username,
        email: req.body.email,
        password: req.body.password
    };
    users.push(user);
    return res.status(201).json(user);
});
//Burayi satir satir isterlere gore anlat.



server.post("/api/giris", (req, res) => {
    const { username, email, password } = req.body;
    const user = users.find((item) =>
        item.username === username && item.password === password && item.email === email);
    //butun userlarin icinden arama yapiyor database icinden arama yaptiginizi dusunun.
    //TODO: dogru mu
    //butuun kullanicilar icerisinde gelen email sifre ve passwordun denkgeldigi bir kullanici var mi kontrolu.
    if (user) {
        return res.status(200).json({ message: "Hosgeldin!" });
    } else {
        return res.status(401).json({ error: "Hatali bilgiler" });
        //401 unathorized.
    }
    //Burada kontrolde yukarida emailide kattim onu ayri mi kontrol etmek lazim?

})




module.exports = server;
