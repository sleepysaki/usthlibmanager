import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../../models/User.js';
import { env } from '../../config/env.js';

export const register = async ({ name, email, password }) => {
    const existing = await User.findOne({ email });
    if (existing) throw new Error('User already exists');

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashed });
    return { id: user._id, name: user.name, email: user.email };
};

export const login = async ({ email, password }) => {
    const user = await User.findOne({ email });
    if (!user) throw new Error('Invalid credentials');

    const match = await bcrypt.compare(password, user.password);
    if (!match) throw new Error('Invalid credentials');

    const token = jwt.sign(
        { id: user._id, role: user.role },
        env.jwtSecret,
        { expiresIn: '7d' }
    );

    return token;
};
