const express = require("express");
const cors = require("cors")
const port = 3000;
const app = express();
const rootRouter = require("./Routes/index")

app.use(express.json());
app.use(cors());
app.use("/", rootRouter);

app.use((err, req, res, next) => {
  console.error(err.stack); 

  res.status(500).json({
    success: false,
    msg: "Something went wrong on our server, please try again later."
  });
});

app.listen(port, ()=>{
    console.log(`system is connected on port ${port}`);
})