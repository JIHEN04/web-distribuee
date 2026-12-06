const app = require('./app');
const { createEurekaClient } = require('./config/eureka');

// Port read from the environment so several instances can be started (e.g. PORT=8093 npm start)
const PORT = Number(process.env.PORT || 8083);

const server = app.listen(PORT, () => {
  console.log(`meeting microservice running on http://localhost:${PORT}`);
  console.log(`Swagger UI: http://localhost:${PORT}/swagger-ui`);

  // Register as MEETING in Eureka once the HTTP server is up
  const eurekaClient = createEurekaClient(PORT);
  eurekaClient.start((err) => {
    if (err) console.error('Eureka registration failed:', err.message);
    else console.log('Registered in Eureka as MEETING');
  });

  // Deregister from Eureka on shutdown (Ctrl+C)
  const shutdown = () => {
    eurekaClient.stop(() => server.close(() => process.exit(0)));
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
});
