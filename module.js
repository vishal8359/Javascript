const fs = require("fs");
let text = fs.readFileSync("new.txt", "utf-8");
text = text.replace("constructing", "developing");

console.log("The content of the file is")
console.log(text);

console.log("Creating a new file...")
fs.writeFileSync("rohan.txt", text);
