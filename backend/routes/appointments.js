const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/appointmentController');
const { verifyToken, requireRole } = require('../middleware/auth');

router.get('/', verifyToken, ctrl.list);
router.post('/', verifyToken, requireRole(['admin','receptionist']), ctrl.create);
router.put('/:id', verifyToken, requireRole(['admin','receptionist','doctor']), ctrl.update);
router.delete('/:id', verifyToken, requireRole(['admin','receptionist']), ctrl.remove);

module.exports = router;
