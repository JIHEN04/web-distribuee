/**
 * Routes de supervision (equivalent des endpoints Actuator de Spring Boot).
 *  - GET /health : etat de sante du service, utilise par Eureka (healthCheckUrl)
 *  - GET /info   : nom et version du service, lien de l'instance dans le dashboard Eureka (statusPageUrl)
 */
const { Router } = require('express');
const pkg = require('../../package.json');

const router = Router();

// GET /health -> 200 {"status":"UP"}
router.get('/health', (req, res) => {
  res.status(200).json({ status: 'UP' });
});

// GET /info -> nom, version et description lus dans package.json
router.get('/info', (req, res) => {
  res.status(200).json({
    app: {
      name: pkg.name,
      version: pkg.version,
      description: pkg.description,
    },
  });
});

module.exports = router;
