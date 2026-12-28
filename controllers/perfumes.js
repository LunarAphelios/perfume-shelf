const bcrypt = require('bcrypt')

const Perfume = require('../models/perfume')

const showCreatePerfume = (req, res) => {
    res.render('./perfumes/new.ejs')
}

const createPerfume = (req, res) => {
    res.send('form submitted')
}

module.exports = {
    showCreatePerfume,
    createPerfume
}