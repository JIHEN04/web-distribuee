const { Eureka } = require('eureka-js-client');

const APP_NAME = 'MEETING';
const EUREKA_HOST = process.env.EUREKA_HOST || 'localhost';
const EUREKA_PORT = Number(process.env.EUREKA_PORT || 8761);
const HOST = process.env.HOST || 'localhost';

/**
 * Builds the Eureka client that registers this instance as MEETING.
 * The port is passed in so several instances can run side by side (PORT=8093 npm start).
 */
function createEurekaClient(port) {
  return new Eureka({
    instance: {
      app: APP_NAME,
      instanceId: `${HOST}:${APP_NAME.toLowerCase()}:${port}`,
      hostName: HOST,
      ipAddr: '127.0.0.1',
      // Lien de l'instance dans le dashboard Eureka
      statusPageUrl: `http://${HOST}:${port}/info`,
      // URL de sante declaree dans le registre Eureka
      healthCheckUrl: `http://${HOST}:${port}/health`,
      homePageUrl: `http://${HOST}:${port}/`,
      port: { $: Number(port), '@enabled': true },
      vipAddress: APP_NAME.toLowerCase(),
      dataCenterInfo: {
        '@class': 'com.netflix.appinfo.InstanceInfo$DefaultDataCenterInfo',
        name: 'MyOwn',
      },
    },
    eureka: {
      host: EUREKA_HOST,
      port: EUREKA_PORT,
      servicePath: '/eureka/apps/',
      maxRetries: 10,
      requestRetryDelay: 2000,
    },
  });
}

module.exports = { createEurekaClient };
