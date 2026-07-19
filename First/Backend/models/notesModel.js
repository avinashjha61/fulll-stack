const mongoose = require('mongoose')

const notesSchema = new mongoose.Schema(
    {
        title :String , 
        description :String,
    }
)
const notesModel = mongoose.model('Note', notesSchema)
module.exports = notesModel 