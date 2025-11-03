import * as UseCase from "../UseCases/index.js";

class ProductController {
    async create(req, res) {
        try {
            const result = await UseCase.productCreate.index(req)
            return res.status(result.code).json(result);
        } catch (err) {
            return res.status(err.code).json({ message: err.message });
        }
    }

    async get(req, res) {
        try {
            const result = await UseCase.productGet.index(req)
            return res.status(result.code).json(result);
        } catch (err) {
            return res.status(err.code).json({ message: err.message });
        }
    }

    async delete(req, res) {
        try {
            const result = await UseCase.productDelete.index(req)
            return res.status(result.code).json(result);
        } catch (err) {
            return res.status(err.code).json({ message: err.message });
        }
    }

    async update(req, res) {
        try {
            const result = await UseCase.productUpdate.index(req)
            return res.status(result.code).json(result);
        } catch (err) {
            return res.status(err.code).json({ message: err.message });
        }
    }
}

export default new ProductController();