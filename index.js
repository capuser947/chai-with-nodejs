import userRouter from "./routes/userroute";

const app = express();
const port = 3000;


app.get('/', (req, res) => {
  res.sendFile(resolve(__dirname, 'pages/index.html'));
});
app.post('/addUser',(req,res)=>{
  data = req.body
  
})
app.use('/api/user',userRouter)
await connectDB();

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});

