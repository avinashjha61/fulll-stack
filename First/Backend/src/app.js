const express = require('express')
const cors = require('cors')
const notesModel = require('../models/notesModel.js')
const path = require('path') 

const app = express()


app.use(express.static("./public"))
app.use(cors())
app.use(express.json())


app.post('/api/notes' , async ( req , res ) => {
    const{ title , description } = req.body
    console.log(req.body)
    const note = await notesModel.create({ title , description })
    res.status(201).json({
        message : "notes created successfully",
        note
    })
})

app.get('/api/notes' ,  async (req , res ) => {
    const notes =  await notesModel.find()

    res.status(200).json({
        message : "notes fetched sucessfully " , 
        notes
    })
} )

app.delete('/api/notes/:id' , async (  req , res ) => {
    const id = req.params.id 
    await notesModel.findByIdAndDelete(id)
        res.status(200).json({
            message : "notes deleted successfully"
        })
} )

app.patch('/api/notes/:id' , async ( req , res ) => {
    const id = req.params.id 
    const { title , description } = req.body
    const note = await notesModel.findByIdAndUpdate(id , 
        {title , description} , {new : true}
    )
res.status(200).json({
    message : "notes updated successfully" ,
    note
})

})

app.use('/{*wildcard}', (req, res) => {
  res.sendFile(path.join(__dirname , '..' , 'public' , 'index.html'))  
})
module.exports = app