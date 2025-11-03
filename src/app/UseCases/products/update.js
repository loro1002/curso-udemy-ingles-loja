import * as Repository from "../../repository/index.js";

export async function index(payload) {
    try {
        const { id } = payload.params;

        if(!id) {
            throw {code: 400, success: false, message: "Id é obrigatorio" }
        }

        const { name, slug, gender, volume, price, description, stock } = payload.body;

        await Repository.productRepository.updateOne({ id }, {
            name,
            slug,
            gender,
            volume,
            price,
            description,
            stock
        });

        return {
            code: 200,
            success: true,
            message: "Produto atualizado com sucesso"
        };
    } catch (err) {
        throw { code: err.code || 500, success: false, message: err.message || "Erro ao atualizar produto" };
    }
}