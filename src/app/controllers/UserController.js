import * as UseCase from "../UseCases/index.js";

class UserController {
    async register(req, res) {
        try {
            const result = await UseCase.userRegister.index(req);
            return res.status(result.code).json(result);
        } catch (err) {
            return res.status(err.code).json({ message: err.message });
        }
    }

    async login(req, res) {
        try {
            const result = await UseCase.userLogin.index(req);
            return res.status(result.code).json(result);
        } catch (err) {
            return res.status(err.code).json({ message: err.message });
        }
    }

    async update(req, res) {
        try {
            const result = await UseCase.userUpdate.index(req);
            return res.status(result.code).json(result);
        } catch (err) {
            return res.status(err.code).json({ message: err.message });
        }
    }
    
}

export default new UserController();