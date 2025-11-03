import * as Repository from "../../repository/index.js";

export async function index(payload) {
    try {
        const {id, slug, gender, volume, name, page = 0} = payload.query;
        const query = {
            ...(id && { id }),
            ...(slug && { slug }),
            ...(gender && { gender }),
            ...(volume && { volume }),
            ...(name && { name: { $regex: name, $options: 'i' } }),
        }

        const limit = 20;
        const safePage = Math.max(parseInt(page, 10) || 0, 0);
        const skip = safePage * limit;

        const results = await Repository.productRepository.findPageable(query, {_id: 0, __v: 0}, { skip, limit });
        const total = await Repository.productRepository.count(query);
        return {
            code: 200,
            success: true,
            data: results,
            page: parseInt(page, 10),
			total,
			totalPages: Math.ceil(total / limit),
        }
    } catch (err) {
        throw { code: err.code || 500, success: false, message: err.message || "Erro ao buscar produtos" };
    }

    
}