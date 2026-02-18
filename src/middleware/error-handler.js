'use strict';

var ApiResponse = require('@example-ecom/common').ApiResponse;
var logger = require('../config/logger');

function errorHandler(err, req, res, _next) {
  logger.error('Unhandled error: ' + err.message);
  res.status(500).json(ApiResponse.error(err.message || 'Internal Server Error'));
}

module.exports = errorHandler;
