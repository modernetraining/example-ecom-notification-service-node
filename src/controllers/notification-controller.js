'use strict';

var ApiResponse = require('@example-ecom/common').ApiResponse;
var notificationListener = require('../listeners/notification-listener');

function getNotifications(req, res) {
  var notifications = notificationListener.getSentNotifications();
  res.json(ApiResponse.success(notifications));
}

module.exports = { getNotifications: getNotifications };
