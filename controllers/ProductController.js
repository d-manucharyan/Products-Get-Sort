class ProductController {
    async getProds(req, res) {
        const { page, title, sort } = req.query
        let products = await req.app.locals.services.prod.getProds(page, title, sort)
        res.render('index', { products })
    }

    async getProd(req, res) {
        const { id } = req.params
        let product = await req.app.locals.services.prod.getProd(id)
        res.render('product', { product })
    }
}

module.exports = {
    ProductController
}   
