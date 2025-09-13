const { ObjectId } = require("mongodb")
const { connectDB, getDb } = require("../db")
let db

connectDB((err) => {
    if (!err) {
        db = getDb()
    }
})


class ProductService {
    async getProds(page, title, sort) {
        let limit = 10
        let queryTitle = {}

        if (title) {
            queryTitle.title = { $regex: title, $options: "i" }
        }

        let products = await db.collection('products').find(queryTitle).skip((page - 1) * limit).limit(limit).toArray()

        if (sort === 'to_max_price') {
            products.sort((a, b) => a.price - b.price)
        } else if (sort === 'to_min_price') {
            products.sort((a, b) => b.price - a.price)
        }
        return products
    }

    async getProd(id) {
        let product = await db.collection('products').findOne({ _id: new ObjectId(id) })
        return product
    }
}

module.exports = {
    ProductService
}