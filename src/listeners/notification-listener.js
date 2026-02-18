'use strict';

var rabbitmq = require('../config/rabbitmq');
var transporter = require('../config/mailer');
var moment = require('moment');
var logger = require('../config/logger');

var sentNotifications = [];

function handleOrderCreated(event) {
  var timestamp = moment().format('YYYY-MM-DD HH:mm:ss');
  logger.info('Sending notification for order: ' + event.orderId);

  var mailOptions = {
    from: 'noreply@ecom.example.com',
    to: 'customer@example.com',
    subject: 'Order Confirmation: ' + event.orderId,
    text: 'Your order ' + event.orderId + ' has been placed successfully on ' + timestamp + '.\n' +
          'Total amount: $' + event.totalAmount
  };

  transporter.sendMail(mailOptions, function(err) {
    if (err) {
      logger.error('Email send error: ' + err.message);
    } else {
      logger.info('Notification sent for order: ' + event.orderId);
    }
  });

  sentNotifications.push({
    orderId: event.orderId,
    type: 'EMAIL',
    timestamp: timestamp,
    status: 'SENT'
  });
}

function startListening() {
  rabbitmq.connect(function(err, channel) {
    if (err) {
      logger.error('Cannot start notification listener: ' + err.message);
      return;
    }

    channel.consume(rabbitmq.QUEUE_NAME, function(msg) {
      if (msg) {
        var event = JSON.parse(msg.content.toString());
        handleOrderCreated(event);
        channel.ack(msg);
      }
    });

    logger.info('Notification listener started on queue: ' + rabbitmq.QUEUE_NAME);
  });
}

function getSentNotifications() {
  return sentNotifications;
}

module.exports = {
  startListening: startListening,
  getSentNotifications: getSentNotifications,
  handleOrderCreated: handleOrderCreated
};
