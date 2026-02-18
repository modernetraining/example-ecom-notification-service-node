'use strict';

var expect = require('chai').expect;
var sinon = require('sinon');
var notificationListener = require('../../src/listeners/notification-listener');

describe('NotificationListener', function() {
  describe('handleOrderCreated()', function() {
    it('should add notification to sent list', function() {
      var event = {
        orderId: 'test-order-1',
        customerId: 1,
        totalAmount: 99.99,
        items: [{ productId: 'prod-1', quantity: 2 }]
      };

      var before = notificationListener.getSentNotifications().length;
      notificationListener.handleOrderCreated(event);
      var after = notificationListener.getSentNotifications().length;

      expect(after).to.equal(before + 1);
      var last = notificationListener.getSentNotifications()[after - 1];
      expect(last.orderId).to.equal('test-order-1');
      expect(last.type).to.equal('EMAIL');
      expect(last.status).to.equal('SENT');
    });
  });
});
