// Contants
const express = require('express');

// App et JSON
const app = express();
app.use(express.json());

// routes
app.use(require('../routes/checks/api-check'));
app.use(require('../routes/checks/db-check'));
app.use(require('../routes/profile/profile'));
app.use(require('../routes/register/register'));
app.use(require('../routes/login/login'));
app.use(require("../routes/admin/admin"))

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});