// src/routes/requests.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const requestController = require('../controllers/requestController');

router.post('/', auth, requestController.createRequest); // create
router.get('/sent', auth, requestController.getSentRequests); // my sent
router.get('/received', auth, requestController.getReceivedRequests); // my received
router.patch('/:id', auth, requestController.updateRequestStatus); // accept/reject/cancel

module.exports = router;
