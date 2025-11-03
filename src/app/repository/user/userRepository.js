import User from "../../models/User.js";
import * as Yup from "yup";

export async function create(data) {
  try {
    const schema = Yup.object().shape({
      id: Yup.string(),
      name: Yup.string().required("Nome é obrigatório"),
      email: Yup.string()
        .email("E-mail inválido")
        .required("E-mail é obrigatório"),
      password: Yup.string()
        .min(6, "Senha deve ter no mínimo 6 caracteres")
        .required("Senha é obrigatória"),
      role: Yup.string().oneOf(["customer", "admin"]),
      photo: Yup.string(),
      phone: Yup.string(),
      addressId: Yup.string().required("ID do endereço é obrigatório"),
    });
    await schema.validate(data, { abortEarly: false });

    const document = await User.create({
      id: data.id,
      name: data.name,
      email: data.email,
      password: data.password,
      role: data.role,
      photo: data.photo,
      phone: data.phone,
      addressId: data.addressId,
    });

    return document;
  } catch (err) {
    throw { err };
  }
}

export async function findOne(query) {
  const result = await User.findOne(query);
  return result;
}

export async function findAndUpdate(query, fields) {
  const result = await User.findOneAndUpdate(query, fields, { new: true });
  return result;
}