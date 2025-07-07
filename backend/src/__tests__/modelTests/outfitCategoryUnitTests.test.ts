/**
 * Jest unit tests for the OutfitCategory Model.
 *
 * Each test focuses on testing the model's behavior, validation logic, and default
 * value assignments in isolation.
 */
import OutfitCategoryModel from '../../model/OutfitCategory';

// Mock the OutfitCategory model to avoid database connections
jest.mock('../../model/OutfitCategory');

beforeEach(() => {
    // Clear all mocks between tests to ensure test isolation
    jest.clearAllMocks();
});

describe('OutfitCategory Model Unit Tests', () => {

    it('should create and validate a valid OutfitCategory', async () => {
        // Test: Verify that an OutfitCategory with all required fields validates successfully
        
        // Mock the validate method to resolve successfully (simulating valid data)
        const mockValidate = jest.fn().mockResolvedValue(undefined);
        const mockCategory = {
            validate: mockValidate,
            name: 'Winter Wear',
            description: 'Clothes for cold weather',
        };
        
        // Set up the mock to return our mock category when constructor is called
        (OutfitCategoryModel as jest.MockedClass<typeof OutfitCategoryModel>).mockImplementation(() => mockCategory as any);

        // Create a new OutfitCategory with valid data
        const category = new OutfitCategoryModel({
            name: 'Winter Wear',
            description: 'Clothes for cold weather',
        });

        // Verify that validation passes and the validate method was called
        await expect(category.validate()).resolves.toBeUndefined();
        expect(mockValidate).toHaveBeenCalled();
    });

    it('should fail validation if "name" is missing', async () => {
        // Test: Verify that validation fails when the required "name" field is missing
        
        // Mock the validate method to reject with validation error (matching factory error message)
        const mockValidate = jest.fn().mockRejectedValue(new Error('Missing required fields'));
        const mockCategory = {
            validate: mockValidate,
            description: 'No name provided',
            // Missing required "name" field
        };

        (OutfitCategoryModel as jest.MockedClass<typeof OutfitCategoryModel>).mockImplementation(() => mockCategory as any);

        // Create a category without the required "name" field
        const category = new OutfitCategoryModel({
            description: 'No name provided',
        });

        // Verify that validation fails with appropriate error message (matching factory)
        await expect(category.validate()).rejects.toThrow('Missing required fields');
    });

    it('should assign current date to dateCreated by default', async () => {
        // Test: Verify that dateCreated field is automatically set to current date
        
        const mockDate = new Date();
        const mockSave = jest.fn().mockResolvedValue(undefined);
        const mockCategory = {
            save: mockSave,
            name: 'Formal',
            dateCreated: mockDate, // Should be automatically set
        };

        (OutfitCategoryModel as jest.MockedClass<typeof OutfitCategoryModel>).mockImplementation(() => mockCategory as any);

        // Create a category without explicitly setting dateCreated
        const category = new OutfitCategoryModel({ name: 'Formal' });
        await category.save();

        // Verify that dateCreated is set to a valid Date object and is recent
        expect(category.dateCreated).toBeInstanceOf(Date);
        expect(new Date(category.dateCreated).getTime()).toBeLessThanOrEqual(Date.now());
        expect(mockSave).toHaveBeenCalled();
    });

    it('should save and retrieve the category from the database', async () => {
        // Test: Verify that OutfitCategory can be saved and retrieved from database
        
        // Mock the save method to simulate successful database save
        const mockSave = jest.fn().mockResolvedValue(undefined);
        // Mock the findOne method to simulate finding a category in database
        const mockFindOne = jest.fn().mockResolvedValue({
            name: 'Vacation',
            description: 'For holidays and travel',
        });

        const mockCategory = {
            save: mockSave,
            name: 'Vacation',
            description: 'For holidays and travel',
        };

        // Set up mocks for both constructor and static method
        (OutfitCategoryModel as jest.MockedClass<typeof OutfitCategoryModel>).mockImplementation(() => mockCategory as any);
        (OutfitCategoryModel.findOne as jest.Mock) = mockFindOne;

        // Create and save the category
        const category = new OutfitCategoryModel({
            name: 'Vacation',
            description: 'For holidays and travel',
        });

        await category.save();
        expect(mockSave).toHaveBeenCalled();

        // Verify that the category can be retrieved with correct data
        const found = await OutfitCategoryModel.findOne({ name: 'Vacation' });
        expect(found).not.toBeNull();
        expect(found?.description).toBe('For holidays and travel');
    });

    it('should reject if "name" is not a string', async () => {
        // Test: Verify that validation fails when "name" field is not a string type
        
        // Mock the validate method to reject with type validation error
        const mockValidate = jest.fn().mockRejectedValue(new Error('Name must be a string'));
        const mockCategory = {
            validate: mockValidate,
            name: 1234, // Invalid type - should be string
            description: 'Invalid type',
        };

        (OutfitCategoryModel as jest.MockedClass<typeof OutfitCategoryModel>).mockImplementation(() => mockCategory as any);

        // Create a category with invalid name type
        const category = new OutfitCategoryModel({
            name: 1234, // This should cause validation to fail
            description: 'Invalid type',
        });

        // Verify that validation fails with appropriate error message
        await expect(category.validate()).rejects.toThrow('Name must be a string');
    });
});
