import * as authService from './authService.js';
import { success } from '../../utils/response.js';

export const register = async (req, res, next) => {
    try {
        const user = await authService.register(req.body);
        success(res, user, 201);
    } catch (err) {
        next(err);
    }
};

export const login = async (req, res, next) => {
    try {
        const token = await authService.login(req.body);
        success(res, { token });
    } catch (err) {
        next(err);
    }
};
