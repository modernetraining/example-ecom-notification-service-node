'use strict';

require('dotenv').config();

var express = require('express');
var bodyParser = require('body-parser');
var helmet = require('helmet');
var morgan = require('morgan');
var cors = require('cors');
var logger = require('./config/logger');
var notificationRoutes = require('./routes/notification-routes');
var notificationListener = require('./listeners/notification-listener');
var errorHandler = require('./middleware/error-handler');

var app = express();
var PORT = process.env.PORT || 3084;

app.use(helmet());
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(morgan('combined', { stream: { write: function(msg) { logger.info(msg.trim()); } } }));

app.use('/api/notifications', notificationRoutes);

app.get('/actuator/health', function(req, res) {
  res.json({ status: 'UP' });
});

app.use(errorHandler);

if (require.main === module) {
  app.listen(PORT, function() {
    logger.info('Notification service listening on port ' + PORT);
  });

  if (process.env.RABBITMQ_URL) {
    notificationListener.startListening();
  }
}

module.exports = app;
