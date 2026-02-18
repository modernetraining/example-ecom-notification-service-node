'use strict';

var amqp = require('amqplib/callback_api');
var logger = require('./logger');

var EXCHANGE_NAME = 'order-exchange';
var QUEUE_NAME = 'order.created.notification';
var ROUTING_KEY = 'order.created';

function connect(callback) {
  var url = process.env.RABBITMQ_URL || 'amqp://guest:guest@localhost:5672';
  amqp.connect(url, function(err, conn) {
    if (err) {
      logger.error('Failed to connect to RabbitMQ: ' + err.message);
      return callback(err);
    }
    conn.createChannel(function(err2, ch) {
      if (err2) { return callback(err2); }
      ch.assertExchange(EXCHANGE_NAME, 'topic', { durable: true });
      ch.assertQueue(QUEUE_NAME, { durable: true }, function(err3) {
        if (err3) { return callback(err3); }
        ch.bindQueue(QUEUE_NAME, EXCHANGE_NAME, ROUTING_KEY);
        logger.info('Connected to RabbitMQ, queue: ' + QUEUE_NAME);
        callback(null, ch);
      });
    });
  });
}

module.exports = {
  connect: connect,
  EXCHANGE_NAME: EXCHANGE_NAME,
  QUEUE_NAME: QUEUE_NAME,
  ROUTING_KEY: ROUTING_KEY
};
