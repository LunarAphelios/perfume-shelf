const bcrypt = require('bcrypt')

const Perfume = require('../models/perfume')

const showCreatePerfume = (req, res) => {
    res.render('./perfumes/new.ejs')
}

const createPerfume = async (req, res) => {
    const newPerfume = await Perfume.create(req.body)
    console.log(req.body)
    res.redirect('/')
}

const index = async (req, res) => {
    const allPerfumes = await Perfume.find()
    console.log(allPerfumes)
    res.render('perfumes/index.ejs', { perfumes: allPerfumes })
}

const showPerfume = async (req, res) => {
    const foundPerfume = await Perfume.findByID(req.params._id)
    res.render('perfumes/perfumeId')
}

module.exports = {
    showCreatePerfume,
    createPerfume,
    index,
    showPerfume
}