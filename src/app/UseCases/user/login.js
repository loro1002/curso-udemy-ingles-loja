import * as Repository from "../../repository/index.js";
import * as Utils from "../../../utils/index.js";

export async function index(payload) {
  try {
    const { email, password } = payload.body;

    if (!email || !password) {
      throw {
        code: 400,
        success: false,
        message: "AU0010 - E-mail e senha são obrigatórios",
      };
    }

    const user = await Repository.userRepository.findOne({ email });
    if (!user) {
      throw {
        code: 401,
        success: false,
        message: "AU0015 - usuário ou senha inválidos",
      };
    }

    const comparedPassword = await Utils.helpers.comparePassword(
      password,
      user.password
    );

    if (!comparedPassword) {
      throw { code: 401, success: false, message: "AU0011 - senha inválida" };
    }

    const token = Utils.helpers.generateToken({
      id: user.id,
      email: user.email,
      role: user.role,
    });

    return {
      code: 200,
      success: true,
      message: "Login realizado com sucesso.",
      data: {
        id: user.id,
        name: user.name,
        token,
      },
    };
  } catch (err) {
    throw {
      code: err.code || 500,
      success: false,
      message: err.message || "AU0012 - Erro ao fazer login.",
    };
  }
}
