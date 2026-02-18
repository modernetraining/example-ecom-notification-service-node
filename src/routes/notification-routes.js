'use strict';

var router = require('express').Router();
var notificationController = require('../controllers/notification-controller');

router.get('/', notificationController.getNotifications);

module.exports = router;
