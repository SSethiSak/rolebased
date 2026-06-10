const e1 = require('express')


const app = e1()
app.use(e1.json())

app.post('/studentlogin', (req, res) => {
    const { username, password } = req.body

    if (username === 'student' && password === 'password') {
        res.json({ message: 'Login successful' })
    } else {
        res.status(401).json({ message: 'Invalid credentials' })
    }
})

app.get('/viewassignments', (req, res) => {
    const assignments = [
        { id: 1, title: 'Assignment 1', description: 'Description of Assignment 1' },
        { id: 2, title: 'Assignment 2', description: 'Description of Assignment 2' },
    ]
    res.json(assignments)
})

app.put('/studentupdateprofile', (req, res) => {
    const { username, email } = req.body
    // Update student profile logic here
    res.json({ message: 'Profile updated successfully' })
})

app.listen(5001, () => {
    console.log('Server is running on port 5001')
}
)   


