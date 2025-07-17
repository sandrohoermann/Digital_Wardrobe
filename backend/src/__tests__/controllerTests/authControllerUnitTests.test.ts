/**
 * Jest unit tests for the Auth Controller endpoints.
 *
 * This file tests:
 * - register
 * - login
 *
 * Each test mocks Mongoose User model, bcrypt, JWT, validator, and logger.
 * Covers validation errors, duplicate user handling, password strength, and successful auth flow.
 */

import { register, login } from '../../controller/authController';
import User from '../../model/User';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import validator from 'validator';

// Set JWT_SECRET for tests
process.env.JWT_SECRET = 'testsecret';

// Mock external modules and dependencies
jest.mock('../../model/User');
jest.mock('bcryptjs');
jest.mock('jsonwebtoken');
jest.mock('validator');
jest.mock('../../logger/logger');

/**
 * Helper function to create a mock Express response object with chainable methods.
 */
const mockResponse = () => {
    const res: any = {};
    res.status = jest.fn().mockReturnValue(res);
    res.send = jest.fn().mockReturnValue(res);
    res.json = jest.fn().mockReturnValue(res);
    res.cookie = jest.fn().mockReturnValue(res);
    return res;
};

describe('authController register', () => {
    beforeEach(() => {
        // Clear mocks before each test for isolation
        jest.clearAllMocks();
    });

    it('should return 400 if fields are missing', async () => {
        const req = { body: { name: '', email: '', password: '' } } as any;
        const res = mockResponse();

        await register(req, res);

        // Expect bad request response due to missing fields
        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.send).toHaveBeenCalledWith({ message: 'Please fill all fields' });
    });

    it('should return 400 if email is invalid', async () => {
        (validator.isEmail as jest.Mock).mockReturnValue(false);
        const req = { body: { name: 'Test', email: 'invalid', password: 'Password1!' } } as any;
        const res = mockResponse();

        await register(req, res);

        // Expect bad request due to invalid email format
        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.send).toHaveBeenCalledWith({ message: 'Email is not valid' });
    });

    it('should return 400 if TLD is not allowed', async () => {
        (validator.isEmail as jest.Mock).mockReturnValue(true);
        const req = { body: { name: 'Test', email: 'test@notallowed.zzz', password: 'Password1!' } } as any;
        const res = mockResponse();

        // Simulate TLD not being in allowed list
        await register(req, res);

        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.send).toHaveBeenCalledWith({ message: 'This domain is not allowed' });
    });

    it('should return 400 if password is weak', async () => {
        (validator.isEmail as jest.Mock).mockReturnValue(true);
        (validator.isStrongPassword as jest.Mock).mockReturnValue(false);
        const req = { body: { name: 'Test', email: 'test@example.com', password: '123' } } as any;
        const res = mockResponse();

        await register(req, res);

        // Expect bad request due to weak password
        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.send).toHaveBeenCalled();
    });

    it('should return 409 if user already exists', async () => {
        (validator.isEmail as jest.Mock).mockReturnValue(true);
        (validator.isStrongPassword as jest.Mock).mockReturnValue(true);
        (User.findOne as jest.Mock).mockResolvedValue({ email: 'test@example.com' });

        const req = { body: { name: 'Test', email: 'test@example.com', password: 'Password1!' } } as any;
        const res = mockResponse();

        await register(req, res);

        // Expect conflict response due to existing user
        expect(res.status).toHaveBeenCalledWith(409);
        expect(res.send).toHaveBeenCalledWith({ message: 'This email is already taken' });
    });

    it('should register user and return 201', async () => {
        // Mock all validator and db functions to simulate successful registration
        (validator.isEmail as jest.Mock).mockReturnValue(true);
        (validator.isStrongPassword as jest.Mock).mockReturnValue(true);
        (User.findOne as jest.Mock).mockResolvedValue(null);
        (bcrypt.genSalt as jest.Mock).mockResolvedValue('salt');
        (bcrypt.hash as jest.Mock).mockResolvedValue('hashedPassword');
        const saveMock = jest.fn().mockResolvedValue({ _id: '123', name: 'Test', email: 'test@example.com' });
        (User as any).mockImplementation(() => ({ save: saveMock }));
        (jwt.sign as jest.Mock).mockReturnValue('token');

        const req = { body: { name: 'Test', email: 'test@example.com', password: 'Password1!' } } as any;
        const res = mockResponse();

        await register(req, res);

        // Expect cookie, status, and response after successful registration
        expect(res.cookie).toHaveBeenCalledWith("token", "token", expect.any(Object));
        expect(res.status).toHaveBeenCalledWith(201);
        expect(res.json).toHaveBeenCalledWith({ _id: '123', name: 'Test', email: 'test@example.com' });
    });
});

describe('authController login', () => {
    beforeEach(() => {
        // Reset all mocks before each login test
        jest.clearAllMocks();
    });

    it('should return 401 if user not found', async () => {
        (User.findOne as jest.Mock).mockResolvedValue(null);
        const req = { body: { email: 'test@example.com', password: 'Password1!' } } as any;
        const res = mockResponse();

        await login(req, res);

        // Expect unauthorized response for non-existent user
        expect(res.status).toHaveBeenCalledWith(401);
        expect(res.json).toHaveBeenCalledWith({
            message: "Email or Password invalid",
            status: "401 Unauthorized"
        });
    });

    it('should return 401 if password is invalid', async () => {
        (User.findOne as jest.Mock).mockResolvedValue({ password: 'hashedPassword', name: 'Test', email: 'test@example.com', _id: '123' });
        (bcrypt.compare as jest.Mock).mockResolvedValue(false);

        const req = { body: { email: 'test@example.com', password: 'wrong' } } as any;
        const res = mockResponse();

        await login(req, res);

        // Expect unauthorized due to incorrect password
        expect(res.status).toHaveBeenCalledWith(401);
        expect(res.json).toHaveBeenCalledWith({
            message: "Email or Password invalid",
            status: "401 Unauthorized"
        });
    });

    it('should login user and return 200', async () => {
        (User.findOne as jest.Mock).mockResolvedValue({ password: 'hashedPassword', name: 'Test', email: 'test@example.com', _id: '123' });
        (bcrypt.compare as jest.Mock).mockResolvedValue(true);
        (jwt.sign as jest.Mock).mockReturnValue('token');

        const req = { body: { email: 'test@example.com', password: 'Password1!' } } as any;
        const res = mockResponse();

        await login(req, res);

        // Expect successful login and token set in cookie
        expect(res.cookie).toHaveBeenCalledWith("token", "token", expect.any(Object));
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith({ _id: '123', name: 'Test', email: 'test@example.com' });
    });
});
