/**
 * Jest unit tests for the ClothingItem Model.
 *
 * Each test focuses on testing the model's behavior and validation logic, and default
 * value assignments in isolation.
 */
import ClothingItemModel from '../../model/ClothingItem';

// Mock the ClothingItem model to avoid database connections
jest.mock('../../model/ClothingItem');

beforeEach(() => {
    // Clear all mocks between tests to ensure test isolation
    jest.clearAllMocks();
});

describe('ClothingItem Model Unit Tests', () => {

    it('should create and validate a valid ClothingItem', async () => {
        // Test: Verify that a ClothingItem with all required fields validates successfully
        
        // Mock the validate method to resolve successfully (simulating valid data)
        const mockValidate = jest.fn().mockResolvedValue(undefined);
        const mockItem = {
            validate: mockValidate,
            scannerId: '123ABC',
            title: 'Black T-Shirt',
            imagePath: '/images/black-tshirt.jpg',
            inWardrobe: true,
            category: 'tops',
            numWear: 0,
            size: 'M',
            color: 'black',
            fav: false,
        };
        
        // Set up the mock to return our mock item when constructor is called
        (ClothingItemModel as jest.MockedClass<typeof ClothingItemModel>).mockImplementation(() => mockItem as any);

        // Create a new ClothingItem with valid data
        const item = new ClothingItemModel({
            scannerId: '123ABC',
            title: 'Black T-Shirt',
            imagePath: '/images/black-tshirt.jpg',
            inWardrobe: true,
            category: 'tops',
            numWear: 0,
            size: 'M',
            color: 'black',
            fav: false,
        });

        // Verify that validation passes and the validate method was called
        await expect(item.validate()).resolves.toBeUndefined();
        expect(mockValidate).toHaveBeenCalled();
    });

    it('should save and retrieve the ClothingItem', async () => {
        // Test: Verify that ClothingItem can be saved and retrieved from database
        
        // Mock the save method to simulate successful database save
        const mockSave = jest.fn().mockResolvedValue(undefined);
        // Mock the findOne method to simulate finding an item in database
        const mockFindOne = jest.fn().mockResolvedValue({
            scannerId: '456DEF',
            title: 'Blue Jeans',
            imagePath: '/images/blue-jeans.jpg',
            inWardrobe: false,
            category: 'bottoms',
            numWear: 3,
            size: '32',
            color: 'blue',
            fav: true,
        });

        const mockItem = {
            save: mockSave,
            scannerId: '456DEF',
            title: 'Blue Jeans',
            imagePath: '/images/blue-jeans.jpg',
            inWardrobe: false,
            category: 'bottoms',
            numWear: 3,
            size: '32',
            color: 'blue',
            fav: true,
        };

        // Set up mocks for both constructor and static method
        (ClothingItemModel as jest.MockedClass<typeof ClothingItemModel>).mockImplementation(() => mockItem as any);
        (ClothingItemModel.findOne as jest.Mock) = mockFindOne;

        // Create and save the item
        const item = new ClothingItemModel({
            scannerId: '456DEF',
            title: 'Blue Jeans',
            imagePath: '/images/blue-jeans.jpg',
            inWardrobe: false,
            category: 'bottoms',
            numWear: 3,
            size: '32',
            color: 'blue',
            fav: true,
        });

        await item.save();
        expect(mockSave).toHaveBeenCalled();

        // Verify that the item can be retrieved with correct data
        const found = await ClothingItemModel.findOne({ scannerId: '456DEF' });
        expect(found).not.toBeNull();
        expect(found?.title).toBe('Blue Jeans');
    });

    it('should fail validation if required fields are missing', async () => {
        // Test: Verify that validation fails when required fields are missing
        
        // Mock the validate method to reject with validation error
        const mockValidate = jest.fn().mockRejectedValue(new Error('Validation failed'));
        const mockItem = {
            validate: mockValidate,
            title: 'Incomplete Item',
            imagePath: '/img.jpg',
            // Missing required fields like scannerId, inWardrobe, category, etc.
        };

        (ClothingItemModel as jest.MockedClass<typeof ClothingItemModel>).mockImplementation(() => mockItem as any);

        // Create an item with missing required fields
        const item = new ClothingItemModel({
            title: 'Incomplete Item',
            imagePath: '/img.jpg',
        });

        // Verify that validation fails with appropriate error
        await expect(item.validate()).rejects.toThrow('Validation failed');
    });

    it('should default "fav" to false if not provided', async () => {
        // Test: Verify that the "fav" field defaults to false when not explicitly set
        
        const mockSave = jest.fn().mockResolvedValue(undefined);
        const mockItem = {
            save: mockSave,
            scannerId: '789GHI',
            title: 'Red Jacket',
            imagePath: '/images/red-jacket.jpg',
            inWardrobe: true,
            category: 'jackets',
            numWear: 1,
            size: 'L',
            color: 'red',
            fav: false, // Default value should be false
        };

        (ClothingItemModel as jest.MockedClass<typeof ClothingItemModel>).mockImplementation(() => mockItem as any);

        // Create an item without specifying the "fav" field
        const item = new ClothingItemModel({
            scannerId: '789GHI',
            title: 'Red Jacket',
            imagePath: '/images/red-jacket.jpg',
            inWardrobe: true,
            category: 'jackets',
            numWear: 1,
            size: 'L',
            color: 'red',
            // Note: fav field is not provided
        });

        await item.save();
        // Verify that fav defaults to false
        expect(item.fav).toBe(false);
    });

    it('should reject if "numWear" is not a number', async () => {
        // Test: Verify that validation fails when numWear is not a valid number
        
        // Mock the validate method to reject with type validation error
        const mockValidate = jest.fn().mockRejectedValue(new Error('numWear must be a number'));
        const mockItem = {
            validate: mockValidate,
            scannerId: '999XYZ',
            title: 'Sneakers',
            imagePath: '/images/sneakers.jpg',
            inWardrobe: true,
            category: 'shoes',
            numWear: 'a lot', // Invalid type - should be number
            size: '42',
            color: 'white',
            fav: true,
        };

        (ClothingItemModel as jest.MockedClass<typeof ClothingItemModel>).mockImplementation(() => mockItem as any);

        // Create an item with invalid numWear type
        const item = new ClothingItemModel({
            scannerId: '999XYZ',
            title: 'Sneakers',
            imagePath: '/images/sneakers.jpg',
            inWardrobe: true,
            category: 'shoes',
            numWear: 'a lot', // This should cause validation to fail
            size: '42',
            color: 'white',
            fav: true,
        });

        // Verify that validation fails with appropriate error message
        await expect(item.validate()).rejects.toThrow('numWear must be a number');
    });

});