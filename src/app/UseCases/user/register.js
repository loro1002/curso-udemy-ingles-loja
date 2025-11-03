import * as Repository from "../../repository/index.js";
import * as Utils from "../../../utils/index.js";

export async function index(payload) {
  try {
    const { body } = payload;
    const { name, email, password, role, photo, phone, address } = body;

    if (!name || !email || !password) {
      throw {
        code: 400,
        success: false,
        message: "AU0004 - Nome, e-mail e senha são obrigatórios",
      };
    }

    if (!address) {
      throw {
        code: 400,
        success: false,
        message: "AU0005 - Endereço é obrigatório",
      };
    }

    const id = Utils.helpers.generateId();
    const addressId = Utils.helpers.generateId();
    const hashedPassword = await Utils.helpers.hashPassword(password);

    const emailExists = await Repository.userRepository.findOne({
      email,
    });
    if (emailExists) {
      throw { code: 400, message: "AU0002 - E-mail já cadastrado." };
    }

    const addressData = {
      id: addressId,
      street: address.street,
      city: address.city,
      state: address.state,
      zip: address.zip,
      country: address.country || "BR",
    };

    const userData = {
      id,
      name,
      email,
      password: hashedPassword,
      role: role || "customer",
      photo: photo || "https://i.ibb.co/4pDNDk1/avatar.png",
      phone,
      addressId,
    };

    await Repository.addressRepository.create(addressData);
    const userDocument = await Repository.userRepository.create(userData);

    return {
      code: 201,
      success: true,
      data: {
        id: userDocument.id,
        name: userDocument.name,
        email: userDocument.email,
        role: userDocument.role,
        photo: userDocument.photo,
        phone: userDocument.phone,
        addressId: userDocument.addressId,
        createdAt: userDocument.createdAt,
        updatedAt: userDocument.updatedAt,
      },
      address: addressData,
    };
  } catch (err) {
    console.error("Erro ao registrar usuário:", err);
    throw {
      code: err.code || 500,
      success: false,
      message: err.message || "AU0001 - Erro ao registrar usuário.",
    };
  }
}
