const express = require('express');
const dotenv = require('dotenv').config();
const port = process.env.PORT || 5000;


const connectDB = require('./connections/database');
connectDB()

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));



app.get('/api/whoami', (req, res) => {
  const ipaddress = req.ip;
  const language = req.headers['accept-language'];
  const software = req.headers['user-agent'];
  res.json({
    ipaddress,
    language,
    software,
  });
});

app.use('/api/tasks', require('./routers/taskrouters'));
app.use('/api/security', require('./routers/userRouters'));

const { errorHandler } = require('./errorhandler');
app.use( errorHandler );

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
