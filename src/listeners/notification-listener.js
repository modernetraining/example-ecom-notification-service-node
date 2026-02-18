'use strict';

var rabbitmq = require('../config/rabbitmq');
var transporter = require('../config/mailer');
var moment = require('moment');
var url = require('url');
var querystring = require('querystring');
var logger = require('../config/logger');

var sentNotifications = [];

function buildCallbackUrl(orderId, status) {
  var base = url.parse(process.env.CALLBACK_URL || 'http://localhost:3082/api/orders/callback');
  base.search = querystring.stringify({ orderId: orderId, status: status });
  return url.format(base);
}

function handleOrderCreated(event) {
  var timestamp = moment().format('YYYY-MM-DD HH:mm:ss');
  var callbackUrl = buildCallbackUrl(event.orderId, 'NOTIFIED');
  logger.info('Sending notification for order: ' + event.orderId + ', callback: ' + callbackUrl);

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
        var msgBuffer = new Buffer(msg.content, 'utf8');
        var event = JSON.parse(msgBuffer.toString());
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
