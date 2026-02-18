'use strict';

var chai = require('chai');
var chaiHttp = require('chai-http');
var expect = chai.expect;
chai.use(chaiHttp);

var app = require('../../src/index');

describe('Notification Controller', function() {
  it('GET /api/notifications should return empty list initially', function(done) {
    chai.request(app)
      .get('/api/notifications')
      .end(function(err, res) {
        expect(res).to.have.status(200);
        expect(res.body.success).to.equal(true);
        expect(res.body.data).to.be.an('array');
        done();
      });
  });

  it('GET /actuator/health should return UP', function(done) {
    chai.request(app)
      .get('/actuator/health')
      .end(function(err, res) {
        expect(res).to.have.status(200);
        expect(res.body.status).to.equal('UP');
        done();
      });
  });
});
