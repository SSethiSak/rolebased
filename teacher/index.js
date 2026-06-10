const e1 = require('express')


const app = e1()
app.use(e1.json())

app.post('/addassignment', (req, res) => {
    const { title, description } = req.body
    // Logic to add assignment to the database
    res.json({ message: 'Assignment added successfully' })
})

app.get('/searchstudent' , (req, res) => {
    const { name } = req.query
    // Logic to search for students in the database
    const students = [
        { id: 1, name: 'John Doe', email: 'john.doe@example.com' },
        { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com' }
    ]
    res.json(students)
})

app.delete('/removeassignment', (req, res) => {
    const { id } = req.body
    // Logic to delete assignment from the database
    res.json({ message: 'Assignment deleted successfully' })
})

app.listen(4001, () => {
    console.log('Server is running on port 4001')
}
)   


