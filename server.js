const express = require('express');
const app = express();
const port = 3000;

const todoRoutes = require('./Routes/todoRoute'); 

app.use(express.json());
app.use('/api', todoRoutes);

app.listen(port, () => {
  console.log(`Todo API running at http://localhost:${port}`);
});
