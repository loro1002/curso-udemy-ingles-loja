import * as Repository from "../../repository/index.js";

export async function index(payload) {
    try {
        const { id } = payload.params;

        if(!id) {
            throw { code: 400, success: false, message: "Id é obrigatorio" }
        }
        await Repository.productRepository.deleteOne({id})

        return {
            code: 200,
            success: true,
            message: "Produto deletado com sucesso"
        }
    } catch (err) {
        throw { code: err.code || 500, success: false, message: err.message || "Erro ao deletar produto" };
    }
}