const app = require("./app");
const port = process.env.PORT || 3000;
app.listen(port, () => console.log("API พร้อมที่ http://localhost:" + port + "/api"));
