# example-ecom-notification-service

Notification service that listens to OrderCreatedEvent from RabbitMQ and sends email notifications via nodemailer.

## API

- `GET /api/notifications` - List sent notifications
- `GET /actuator/health` - Health check

## Running

```bash
npm start     # Starts on port 3084
npm test
```
