
/**
 * @file
 * Integration tests for the User model using an in-memory MongoDB instance.
 */
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';  // In-memory MongoDB for isolated testing
import User from '../../model/Users'; // The User model to test


// Test suite for the User model
describe('User Model Tests', () => {
    let mongoServer: MongoMemoryServer;

    /**
     * Before all tests, start an in-memory MongoDB instance
     * and connect Mongoose to it.
     */
    beforeAll(async () => {
        mongoServer = await MongoMemoryServer.create(); // Start in-memory serve
        const uri = mongoServer.getUri();  // Get connection URI
        await mongoose.connect(uri); // Connect Mongoose to fake DB
    });

    /**
     * After all tests, disconnect Mongoose and stop the MongoDB instance.
     */
    afterAll(async () => {
        await mongoose.disconnect(); // Close Mongoose connection
        await mongoServer.stop(); // Stop in-memory server
    });

    /**
     * After each test, clear the User collection.
     * Ensures a clean state between tests.
     */

    afterEach(async () => {
        await User.deleteMany();  // Remove all documents after each test
    });

    /**
     * Test: Successfully create and save a valid user.
     * Checks if all fields are stored correctly and an _id is generated.
     */
    it('should create and save a user successfully', async () => {
        const validUser = new User({
            name: 'Alice',
            email: 'alice@example.com',
            password: 'securepassword123',
        });

        const savedUser = await validUser.save(); // Save to DB

        expect(savedUser._id).toBeDefined(); // Check that MongoDB assigned an _id
        expect(savedUser.name).toBe('Alice');
        expect(savedUser.email).toBe('alice@example.com');
        expect(savedUser.password).toBe('securepassword123');
    });

    /**
     * Test: Fail to save a user without required fields.
     * In this case, "email" is missing.
     * Mongoose validation should throw an error.
     */

    it('should fail validation without required fields', async () => {
        const userWithoutEmail = new User({
            name: 'Bob',
            password: 'password123',
        });

        let err;
        try {
            await userWithoutEmail.save(); // This should fail
        } catch (error) {
            err = error;
        }

        expect(err).toBeDefined(); // An error should be thrown
        expect(err).toHaveProperty('errors.email'); // Error should be about missing email
    });

    /**
     * Test: Enforce unique email constraint.
     * Two users with the same email should not be allowed.
     */
    it('should enforce unique email constraint', async () => {
        const user1 = new User({
            name: 'Carl',
            email: 'carl@example.com',
            password: 'pw1',
        });

        const user2 = new User({
            name: 'Carlos',
            email: 'carl@example.com', // Same email as user1
            password: 'pw2',
        });

        await user1.save(); // Save first user, second should fail
        let err;
        try {
            await user2.save(); // Saving second user should fail
        } catch (error) {
            err = error;
        }

        // Expect error about duplicate key (email must be unique)
        expect(err).toBeDefined();
        expect(err.message).toMatch(/duplicate key error/i);
    });
});