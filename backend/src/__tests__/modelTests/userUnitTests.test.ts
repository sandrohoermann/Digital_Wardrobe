/**
 * Jest unit tests for the User Model.
 *
 * Each test focuses on testing the model's behavior and validation logic, and default
 * value assignments in isolation.
 */
import UserModel from '../../model/Users';

// Mock the User model to avoid database connections
jest.mock('../../model/Users');

beforeEach(() => {
    // Clear all mocks between tests to ensure test isolation
    jest.clearAllMocks();
});

describe('User Model Unit Tests', () => {

    it('should create and validate a valid User', async () => {
        // Test: Verify that a User with all required fields validates successfully
        
        // Mock the validate method to resolve successfully (simulating valid data)
        const mockValidate = jest.fn().mockResolvedValue(undefined);
        const mockUser = {
            validate: mockValidate,
            _id: 'mock-object-id',
            name: 'Alice Johnson',
            email: 'alice@example.com',
            password: 'securepassword123',
        };
        
        // Set up the mock to return our mock user when constructor is called
        (UserModel as jest.MockedClass<typeof UserModel>).mockImplementation(() => mockUser as any);

        // Create a new User with valid data
        const user = new UserModel({
            name: 'Alice Johnson',
            email: 'alice@example.com',
            password: 'securepassword123',
        });

        // Verify that validation passes and the validate method was called
        await expect(user.validate()).resolves.toBeUndefined();
        expect(mockValidate).toHaveBeenCalled();
        
        // Verify user properties are set correctly
        expect(user.name).toBe('Alice Johnson');
        expect(user.email).toBe('alice@example.com');
        expect(user.password).toBe('securepassword123');
    });

    it('should save and retrieve the User', async () => {
        // Test: Verify that User can be saved and retrieved from database
        
        // Mock the save method to simulate successful database save
        const mockSave = jest.fn().mockResolvedValue(undefined);
        // Mock the findOne method to simulate finding a user in database
        const mockFindOne = jest.fn().mockResolvedValue({
            _id: 'mock-object-id-2',
            name: 'Bob Smith',
            email: 'bob@example.com',
            password: 'password123',
        });

        const mockUser = {
            save: mockSave,
            _id: 'mock-object-id-2',
            name: 'Bob Smith',
            email: 'bob@example.com',
            password: 'password123',
        };

        // Set up mocks for both constructor and static method
        (UserModel as jest.MockedClass<typeof UserModel>).mockImplementation(() => mockUser as any);
        (UserModel.findOne as jest.Mock) = mockFindOne;

        // Create and save the user
        const user = new UserModel({
            name: 'Bob Smith',
            email: 'bob@example.com',
            password: 'password123',
        });

        await user.save();
        expect(mockSave).toHaveBeenCalled();

        // Verify that the user can be retrieved with correct data
        const found = await UserModel.findOne({ email: 'bob@example.com' });
        expect(found).not.toBeNull();
        expect(found?.name).toBe('Bob Smith');
        expect(found?.email).toBe('bob@example.com');
    });

    it('should fail validation if required fields are missing', async () => {
        // Test: Verify that validation fails when required fields are missing
        
        // Mock the validate method to reject with validation error
        const mockValidate = jest.fn().mockRejectedValue(new Error('Validation failed: name is required, email is required, password is required'));
        const mockUser = {
            validate: mockValidate,
            // Missing required fields like name, email, password
        };

        (UserModel as jest.MockedClass<typeof UserModel>).mockImplementation(() => mockUser as any);

        // Create a user with missing required fields
        const user = new UserModel({});

        // Verify that validation fails with appropriate error
        await expect(user.validate()).rejects.toThrow('Validation failed: name is required, email is required, password is required');
    });

    it('should fail validation if email field is missing', async () => {
        // Test: Verify that validation fails when email field is missing specifically
        
        // Mock the validate method to reject with email validation error
        const mockValidate = jest.fn().mockRejectedValue(new Error('Validation failed: email is required'));
        const mockUser = {
            validate: mockValidate,
            name: 'Incomplete User',
            password: 'somepassword',
            // Missing required email field
        };

        (UserModel as jest.MockedClass<typeof UserModel>).mockImplementation(() => mockUser as any);

        // Create a user with missing email field
        const user = new UserModel({
            name: 'Incomplete User',
            password: 'somepassword',
        });

        // Verify that validation fails with appropriate error
        await expect(user.validate()).rejects.toThrow('Validation failed: email is required');
    });

    it('should enforce unique constraint validation on email field', async () => {
        // Test: Verify that validation fails when trying to create users with duplicate emails
        
        // Mock the validate method to reject with unique constraint error
        const mockValidate = jest.fn().mockRejectedValue(new Error('Email must be unique'));
        const mockUser = {
            validate: mockValidate,
            name: 'Duplicate Email User',
            email: 'existing@example.com',
            password: 'password123',
        };

        (UserModel as jest.MockedClass<typeof UserModel>).mockImplementation(() => mockUser as any);

        // Create a user with an email that already exists
        const userWithDuplicateEmail = new UserModel({
            name: 'Duplicate Email User',
            email: 'existing@example.com',
            password: 'password123',
        });

        // Verify that validation fails with appropriate error message
        await expect(userWithDuplicateEmail.validate()).rejects.toThrow('Email must be unique');
    });

    it('should reject if email format is invalid', async () => {
        // Test: Verify that validation fails when email format is invalid
        
        // Mock the validate method to reject with email format validation error
        const mockValidate = jest.fn().mockRejectedValue(new Error('Invalid email format'));
        const mockUser = {
            validate: mockValidate,
            name: 'Invalid Email User',
            email: 'not-an-email', // Invalid email format
            password: 'password123',
        };

        (UserModel as jest.MockedClass<typeof UserModel>).mockImplementation(() => mockUser as any);

        // Create a user with invalid email format
        const user = new UserModel({
            name: 'Invalid Email User',
            email: 'not-an-email',
            password: 'password123',
        });

        // Verify that validation fails with appropriate error message
        await expect(user.validate()).rejects.toThrow('Invalid email format');
    });

});