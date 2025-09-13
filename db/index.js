const { MongoClient } = require("mongodb");
const url = 'mongodb://localhost:27017/products'
let mydb;

module.exports = {
    connectDB: (cb) => {
        MongoClient.connect(url)
            .then(client => {
                mydb = client.db()
                cb()
            })
            .catch(err => cb(err))
    },

    getDb: () => mydb
}