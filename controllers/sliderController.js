const Slide = require("../models/Slide")

exports.addSlide = async (req, res) => {
  try {
    const slide = await Slide.create(req.body)
    res.status(201).json(slide)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

exports.getSlides = async (req, res) => {
  try {
    const slides = await Slide.findAll()
    res.json(slides)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

exports.updateSlide = async (req, res) => {
  try {
    const slide = await Slide.findByPk(req.params.id)

    if (!slide) {
      return res.status(404).json({ message: "SLIDE NOT FOUND" })
    }

    await slide.update(req.body)
    res.json(slide)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

exports.deleteSlide = async (req, res) => {
  try {
    const slide = await Slide.findByPk(req.params.id)

    if (!slide) {
      return res.status(404).json({ message: "SLIDE NOT FOUND" })
    }const Slide = require("../models/Slide")

exports.addSlide = async (req, res) => {
  try {
    const slide = await Slide.create(req.body)
    res.status(201).json(slide)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

exports.getSlides = async (req, res) => {
  try {
    const slides = await Slide.findAll()
    res.json(slides)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

exports.updateSlide = async (req, res) => {
  try {
    const slide = await Slide.findByPk(req.params.id)

    if (!slide) {
      return res.status(404).json({ message: "SLIDE NOT FOUND" })
    }

    await slide.update(req.body)
    res.json(slide)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

exports.deleteSlide = async (req, res) => {
  try {
    const slide = await Slide.findByPk(req.params.id)

    if (!slide) {
      return res.status(404).json({ message: "SLIDE NOT FOUND" })
    }

    await slide.destroy()
    res.json({ message: "SLIDE DELETED" })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
    await slide.destroy()
    res.json({ message: "SLIDE DELETED" })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}