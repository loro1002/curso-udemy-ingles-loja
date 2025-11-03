import * as Repository from "../../repository/index.js";
import * as Utils from "../../../utils/index.js"

export async function index(payload) {
    try {
        const { id, name, gender, volume, image, description, price, stock } = payload.body;

        if (!name || !gender || !volume || !image || !description || !price || !stock) {
            throw { code: 400, success: false, message: "Todos os campos são obrigatórios" };
        }
        const productExists = await Repository.productRepository.findOne({name});
        if (productExists) {
            throw { code: 400, success: false, message: "Ja existe um produto com esse nome cadastrado"};
        }

        const product = await Repository.productRepository.create({
            id: Utils.helpers.generateId(),
            name,
            slug: Utils.helpers.slugify(name),
            gender,
            volume,
            image,
            description,
            price,
            stock,
        })

        return {
            code: 201,
            success: true,
            message: "Produto criado com sucesso",
            data: product,
        }
    } catch (err) {
        throw { code: err.code || 500, success: false, message: err.message || "Erro ao criar produto"};
    }
}