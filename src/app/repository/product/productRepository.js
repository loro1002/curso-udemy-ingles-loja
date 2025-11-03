import Product from "../../models/Product.js";
import * as Yup from "yup";

export async function create(data) {
    try {
        const schema = Yup.object().shape({
            id: Yup.string().required(),
            name: Yup.string().required(),
            slug: Yup.string().required(),
            description: Yup.string().required(),
            price: Yup.number().required(),
            stock: Yup.number().required(),
            sold: Yup.number().default(0),
            rating: Yup.array().of(Yup.object()).default([]),
            gender: Yup.string().oneOf(['masculine', 'feminine']).required(),
            volume: Yup.number().required(),
            image: Yup.string().required(),
        });

        await schema.validate(data);

        const product = await Product.create(data);
        return product;
    } catch (err) {
        throw { err };
    }
}

export async function findOne(query) {
    const result = await Product.findOne(query);
    return result;
}

export async function findAndUpdate(query, fields) {
    const result = await Product.findOneAndUpdate(query, fields, { new: true });
    return result;
}

export async function find(query) {
    const results = await Product.find(query);
    return results;
}

export async function deleteOne(query) {
    const result = await Product.findOneAndDelete(query);
    return result;
}

export async function paginate(query, options) {
    const results = await Product.paginate(query, options);
    return results;
}

export async function findPageable(
  query,
  fields,
  { skip = 0, limit = 10 } = {}
) {
  const results = await Product.find(query, fields).skip(skip).limit(limit);
  return results;
}
export async function count(query) {
  const total = await Product.countDocuments(query);
  return total;
}