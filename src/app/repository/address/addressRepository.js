import Address from "../../models/Adress.js";
import * as Yup from "yup";

export async function create(data) {
  try {
    const schema = Yup.object().shape({
      id: Yup.string(),
      street: Yup.string().required(),
      city: Yup.string().required(),
      state: Yup.string().required(),
      zip: Yup.string().required(),
      country: Yup.string().required(),
    });
    await schema.validate(data, { abortEarly: false });

    const document = await Address.create({
      id: data.id,
      street: data.street,
      city: data.city,
      state: data.state,
      zip: data.zip,
      country: data.country,
    });

    return document;
    
  } catch (err) {
    throw { err };
  }
}

export async function findOne(query) {
  const result = await Address.findOne(query);
  return result;
}

export async function findAndUpdate(query, fields) {
  const result = await Address.findOneAndUpdate(query, fields, { new: true });
  return result;
}
