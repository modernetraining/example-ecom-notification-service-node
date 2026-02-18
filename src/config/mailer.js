'use strict';

var nodemailer = require('nodemailer');

var transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'localhost',
  port: process.env.SMTP_PORT || 1025,
  ignoreTLS: true
});

module.exports = transporter;
