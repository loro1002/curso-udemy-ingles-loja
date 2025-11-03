import * as Repository from "../../repository/index.js";
import * as Utils from "../../../utils/index.js";

export async function index(payload) {
  try {
    const { id } = payload.params;
    const { body } = payload;
    const { name, phone, photo, address } = body;
    const userIdFromToken = payload.user.id;

    if (id !== userIdFromToken) {
      throw {
        code: 403,
        success: false,
        message: "AU0030 - Você não tem permissão para atualizar este usuário",
      };
    }

    const userExists = await Repository.userRepository.findOne({ id });
    if (!userExists) {
      throw {
        code: 404,
        success: false,
        message: "AU0031 - Usuário não encontrado",
      };
    }

    const userUpdates = {};

    if (name !== undefined) {
      if (!name || name.trim().length < 3) {
        throw {
          code: 400,
          success: false,
          message: "AU0032 - Nome deve ter no mínimo 3 caracteres",
        };
      }
      userUpdates.name = name.trim();
    }

    if (phone !== undefined) {
      try {
        userUpdates.phone = Utils.format.formatPhone(phone);
      } catch (error) {
        throw {
          code: 400,
          success: false,
          message: "AU0033 - Telefone inválido",
        };
      }
    }

    if (photo !== undefined) {
      if (photo && !photo.startsWith("http")) {
        throw {
          code: 400,
          success: false,
          message: "AU0034 - URL da foto inválida",
        };
      }
      userUpdates.photo = photo || "https://i.ibb.co/4pDNDk1/avatar.png";
    }

    if (address) {
      const { street, city, state, zip, country } = address;

      if (!street || !city || !state || !zip) {
        throw {
          code: 400,
          success: false,
          message:
            "AU0035 - Endereço incompleto (rua, cidade, estado e CEP são obrigatórios)",
        };
      }

      const addressData = {
        street: street.trim(),
        city: city.trim(),
        state: state.trim().toUpperCase(),
        zip: zip.replace(/\D/g, ""),
        country: country || "BR",
      };

      await Repository.addressRepository.findAndUpdate(
        { id: userExists.addressId },
        addressData
      );
    }

    let updatedUser = userExists;

    if (Object.keys(userUpdates).length > 0) {
      updatedUser = await Repository.userRepository.findAndUpdate(
        { id },
        userUpdates,
        { new: true } // Retorna o documento atualizado
      );
    }

    // 📦 6. Buscar endereço atualizado
    const updatedAddress = await Repository.addressRepository.findOne({
      id: updatedUser.addressId,
    });

    // 🎯 7. Retornar sucesso (sem dados sensíveis)
    return {
      code: 200,
      success: true,
      message: "Usuário atualizado com sucesso",
      data: {
        id: updatedUser.id,
        name: updatedUser.name,
        email: updatedUser.email, // Apenas exibe, não atualiza
        role: updatedUser.role, // Apenas exibe, não atualiza
        photo: updatedUser.photo,
        phone: updatedUser.phone,
        addressId: updatedUser.addressId,
        updatedAt: updatedUser.updatedAt,
      },
      address: updatedAddress
        ? {
            street: updatedAddress.street,
            city: updatedAddress.city,
            state: updatedAddress.state,
            zip: updatedAddress.zip,
            country: updatedAddress.country,
          }
        : null,
    };
  } catch (err) {
    console.error("Erro ao atualizar usuário:", err);
    throw {
      code: err.code || 500,
      success: false,
      message: err.message || "AU0036 - Erro ao atualizar usuário.",
    };
  }
}
