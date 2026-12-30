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
    console.log(req.params.perfumeId)
    const foundPerfume = await Perfume.findById(req.params.perfumeId)
    
    res.render('perfumes/show.ejs', { perfume: foundPerfume })
}

const editPerfume = async (req, res) => {
    const foundPerfume = await Perfume.findById(req.params.perfumeId)
    res.render('perfumes/edit.ejs',{perfume: foundPerfume})
}

const updatePerfume = async (req, res) => {
    const foundPerfume = await Perfume.findById(req.params.perfumeId)
    await Perfume.findByIdAndUpdate(req.params.perfumeId,req.body)
    res.redirect(`/perfumes/${req.params.perfumeId}`)
}

const deletePerfume = async (req, res) => {
    const foundPerfume = await Perfume.findById(req.params.listingId)
    
    await Perfume.findByIdAndDelete(req.params.perfumeId)
    res.redirect('/perfumes/index')
}

module.exports = {
    showCreatePerfume,
    createPerfume,
    index,
    showPerfume,
    editPerfume,
    updatePerfume,
    deletePerfume
}