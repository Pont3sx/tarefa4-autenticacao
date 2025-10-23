const express = require('express')
const app = express()
const PORT = 3000

app.use(express.json())

app.post('/login', (req, res) => {
    const { username, password } = req.body

    if (username === 'samily' && password === 'senha456') {
        const token = 'Meu-token-secreto'
        res.json({ token })
    } else {
        res.status(401).json({ message: 'Credenciais inválidas' })
    }
})

app.get('/tasks', (req, res) => {
    const token = req.headers['authorization']

    if (token === 'Meu-token-secreto') {
        res.json({
            tasks: ['Tarefa 1', 'Tarefa 2', 'Tarefa 3']
        })
    } else {
        res.status(403).json({ message: 'Acesso proibido. Token inválido.'})
    }
})

app.get('/', (req, res) => {
    res.send('API rodando!')
})

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`)
})
