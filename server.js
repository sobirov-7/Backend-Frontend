const express = require('express')
const cors = require('cors')
const sequelize = require('./configs/database')
require('dotenv').config()
const setupSwagger = require("./swagger/swagger")

const User = require('./models/User')
const Card = require('./models/Card')
const Like = require('./models/Like')
const CartItem = require('./models/CartItem')
const Slide = require('./models/Slide')
const Comment = require('./models/Comment')


CartItem.belongsTo(Card, { foreignKey: 'cardId', onDelete: 'CASCADE' })
Card.hasMany(CartItem, { foreignKey: 'cardId', onDelete: 'CASCADE' })
CartItem.belongsTo(User, { foreignKey: 'userId', onDelete: 'CASCADE' })
User.hasMany(CartItem, { foreignKey: 'userId', onDelete: 'CASCADE' })

Comment.belongsTo(Card, { foreignKey: 'cardId', onDelete: 'CASCADE' })
Card.hasMany(Comment, { foreignKey: 'cardId', onDelete: 'CASCADE' })
Comment.belongsTo(User, { foreignKey: 'userId', onDelete: 'CASCADE' })
User.hasMany(Comment, { foreignKey: 'userId', onDelete: 'CASCADE' })

Like.belongsTo(Card, { foreignKey: 'cardId', onDelete: 'CASCADE' })
Card.hasMany(Like, { foreignKey: 'cardId', onDelete: 'CASCADE' })
Like.belongsTo(User, { foreignKey: 'userId', onDelete: 'CASCADE' })
User.hasMany(Like, { foreignKey: 'userId', onDelete: 'CASCADE' })

const { authRouter } = require('./routes/authRoutes')
const cardRouter = require('./routes/cardRoutes')
const likeRouter = require('./routes/likeRoutes')
const cartRouter = require('./routes/cartRoutes')
const sliderRouter = require('./routes/sliderRoutes')
const commentRouter = require('./routes/commentRoutes')

const app = express()

app.use(express.json())
app.use(cors())

app.use('/auths', authRouter)
app.use('/cards', cardRouter)
app.use('/likes', likeRouter)
app.use('/cart', cartRouter)
app.use('/slider', sliderRouter)
app.use('/comments', commentRouter)

setupSwagger(app)

const PORT = process.env.PORT || 3001

sequelize.sync({ alter: true }).then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running on ✅🤙 ${PORT}`)
    })
})