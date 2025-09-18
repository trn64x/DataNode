const fs = require("fs");
const path = require("path");
const filePath = path.join(__dirname, "Zadania.txt");
fs.writeFileSync(filePath, String(2 + 5) + '\n', {flag: "a"});

console.log("Plik zapisany:", filePath);
const DateNow = new Date();
let hours = DateNow.getHours();
let minutes = DateNow.getMinutes();
let seconds = DateNow.getSeconds();
        if(minutes < 10){
            minutes = "0" + minutes;
        }
        if(hours < 10){
            hours = "0" + hours;
        }
        if(hours < 10){
            hours = "0" + hours;
        }
        if(seconds < 10) {
            seconds = "0" + hours;
        }
        let month = DateNow.getMonth();
        let day = DateNow.getDay();
        const year = DateNow.getFullYear();
        if(month < 10){
            month = "0" + month;
        }
        if (day < 10){
            day = "0" + day;
        }
const stringTime = `${hours}:${minutes}:${seconds}`
fs.writeFileSync(filePath, stringTime + "\n", {flag: "a"})
const stringDate = `${day}.${month}.${year}`
fs.writeFileSync(filePath, stringDate  + "\n", {flag: "a"})