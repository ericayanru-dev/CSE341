'use strict'

const express = require('express')
const professionalController = require('../controller/professionalController')

const router = express.Router()

router.get('/', professionalController.getData)



module.exports = router