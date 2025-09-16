const mongoose = require('mongoose');

mongoose.connect('mongodb+srv://lokeshgandla1926:babblu09@cluster0.cfmuq5p.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

module.exports = mongoose; 