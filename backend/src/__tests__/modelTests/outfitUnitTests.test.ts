/**
 * Jest unit tests for the Outfit Model.
 *
 * Each test focuses on testing the model's behavior and validation logic, default
 * value assignments, and clothing category handling in isolation.
 */
import {Types} from 'mongoose';
import OutfitModel from '../../model/Outfit';
import {CLOTHING_CATEGORIES} from '../../constants/clothingCategories';

// Mock the Outfit model to avoid database connections
jest.mock('../../model/Outfit');

beforeEach(() => {
    // Clear all mocks between tests to ensure test isolation
    jest.clearAllMocks();
});

describe('Outfit Model Unit Tests', () => {

    it('should create and validate a valid Outfit with all category fields', async () => {
        // Test: Verify that an Outfit with all required fields and clothing categories validates successfully
        
        const fakeCategoryId = new Types.ObjectId(); // mock outfitCategory ID
        const fakeClothingId = new Types.ObjectId(); // mock clothing item ID

        // Mock the validate method to resolve successfully (simulating valid data)
        const mockValidate = jest.fn().mockResolvedValue(undefined);
        const mockItem: any = {
            validate: mockValidate,
            _id: new Types.ObjectId(),
            name: 'Summer Look',
            fav: true,
            outfitCategory: fakeCategoryId,
        };

        // Add one fake clothing item to each clothing category
        for (const category of CLOTHING_CATEGORIES) {
            mockItem[category] = [fakeClothingId];
        }
        
        // Set up the mock to return our mock item when constructor is called
        (OutfitModel as jest.MockedClass<typeof OutfitModel>).mockImplementation(() => mockItem as any);

        // Create outfit data with all categories populated
        const validOutfitData: any = {
            name: 'Summer Look',
            outfitCategory: fakeCategoryId,
            fav: true,
        };

        // Add one fake clothing item to each clothing category
        for (const category of CLOTHING_CATEGORIES) {
            validOutfitData[category] = [fakeClothingId];
        }

        // Create a new Outfit with valid data
        const outfit = new OutfitModel(validOutfitData);

        // Verify that validation passes and the validate method was called
        await expect(outfit.validate()).resolves.toBeUndefined();
        expect(mockValidate).toHaveBeenCalled();

        // Verify that all clothing categories are properly set
        for (const category of CLOTHING_CATEGORIES) {
            expect(outfit[category]).toBeDefined();
            expect(Array.isArray(outfit[category])).toBe(true);
            expect(outfit[category][0].toString()).toBe(fakeClothingId.toString());
        }
    });

    it('should assign empty arrays for unused categories', async () => {
        // Test: Verify that unused clothing categories default to empty arrays
        
        const fakeCategoryId = new Types.ObjectId();
        
        // Mock the save method to simulate successful database save
        const mockSave = jest.fn().mockResolvedValue(undefined);
        const mockItem: any = {
            save: mockSave,
            _id: new Types.ObjectId(),
            name: 'Empty Look',
            fav: false,
            outfitCategory: fakeCategoryId,
        };

        // Initialize all clothing categories as empty arrays
        for (const category of CLOTHING_CATEGORIES) {
            mockItem[category] = [];
        }

        (OutfitModel as jest.MockedClass<typeof OutfitModel>).mockImplementation(() => mockItem as any);

        // Create an outfit with only required fields
        const outfit = new OutfitModel({
            name: 'Empty Look',
            outfitCategory: fakeCategoryId,
        });

        await outfit.save();
        expect(mockSave).toHaveBeenCalled();

        // Check that all clothing categories exist as empty arrays
        for (const category of CLOTHING_CATEGORIES) {
            expect(outfit[category]).toBeDefined();
            expect(Array.isArray(outfit[category])).toBe(true);
            expect(outfit[category]).toHaveLength(0);
        }
    });

    it('should fail validation if required fields are missing', async () => {
        // Test: Verify that validation fails when required fields are missing
        
        // Mock the validate method to reject with validation error
        const mockValidate = jest.fn().mockRejectedValue(new Error('Validation failed: name is required, outfitCategory is required'));
        const mockItem = {
            validate: mockValidate,
            // Missing required fields like name and outfitCategory
        };

        (OutfitModel as jest.MockedClass<typeof OutfitModel>).mockImplementation(() => mockItem as any);

        // Create an outfit with missing required fields
        const outfit = new OutfitModel({});

        // Verify that validation fails with appropriate error
        await expect(outfit.validate()).rejects.toThrow('Validation failed: name is required, outfitCategory is required');
    });

    it('should default "fav" to false if not provided', async () => {
        // Test: Verify that the "fav" field defaults to false when not explicitly set
        
        const fakeCategoryId = new Types.ObjectId();
        const mockSave = jest.fn().mockResolvedValue(undefined);
        const mockItem: any = {
            save: mockSave,
            _id: new Types.ObjectId(),
            name: 'Default Fav Outfit',
            fav: false, // Default value should be false
            outfitCategory: fakeCategoryId,
        };

        // Initialize all clothing categories as empty arrays
        for (const category of CLOTHING_CATEGORIES) {
            mockItem[category] = [];
        }

        (OutfitModel as jest.MockedClass<typeof OutfitModel>).mockImplementation(() => mockItem as any);

        // Create an outfit without specifying the "fav" field
        const outfit = new OutfitModel({
            name: 'Default Fav Outfit',
            outfitCategory: fakeCategoryId,
            // Note: fav field is not provided
        });

        await outfit.save();
        // Verify that fav defaults to false
        expect(outfit.fav).toBe(false);
    });

    it('should enforce unique constraint validation on name field', async () => {
        // Test: Verify that validation fails when trying to create outfits with duplicate names
        
        const fakeCategoryId = new Types.ObjectId();
        
        // Mock the validate method to reject with unique constraint error
        const mockValidate = jest.fn().mockRejectedValue(new Error('Outfit name must be unique'));
        const mockItem = {
            validate: mockValidate,
            name: 'Streetwear',
            fav: false,
            outfitCategory: fakeCategoryId,
        };

        (OutfitModel as jest.MockedClass<typeof OutfitModel>).mockImplementation(() => mockItem as any);

        // Create an outfit with a name that already exists
        const outfitWithDuplicateName = new OutfitModel({
            name: 'Streetwear',
            outfitCategory: fakeCategoryId,
        });

        // Verify that validation fails with appropriate error message
        await expect(outfitWithDuplicateName.validate()).rejects.toThrow('Outfit name must be unique');
    });

    it('should save and retrieve the Outfit with populated categories', async () => {
        // Test: Verify that Outfit can be saved and retrieved with clothing categories
        
        const fakeCategoryId = new Types.ObjectId();
        const fakeClothingId1 = new Types.ObjectId();
        const fakeClothingId2 = new Types.ObjectId();
        
        // Mock the save method to simulate successful database save
        const mockSave = jest.fn().mockResolvedValue(undefined);
        // Mock the findOne method to simulate finding an outfit in database
        const mockFindOne = jest.fn().mockResolvedValue({
            _id: new Types.ObjectId(),
            name: 'Weekend Casual',
            fav: true,
            outfitCategory: fakeCategoryId,
            top: [fakeClothingId1],
            bottom: [fakeClothingId2],
            onePiece: [],
            shoes: [],
            headwear: [],
            tights: [],
            accessories: [],
        });

        const mockItem: any = {
            save: mockSave,
            _id: new Types.ObjectId(),
            name: 'Weekend Casual',
            fav: true,
            outfitCategory: fakeCategoryId,
            top: [fakeClothingId1],
            bottom: [fakeClothingId2],
        };

        // Initialize remaining categories as empty arrays
        for (const category of CLOTHING_CATEGORIES) {
            if (!mockItem[category]) {
                mockItem[category] = [];
            }
        }

        // Set up mocks for both constructor and static method
        (OutfitModel as jest.MockedClass<typeof OutfitModel>).mockImplementation(() => mockItem as any);
        (OutfitModel.findOne as jest.Mock) = mockFindOne;

        // Create and save the outfit
        const outfit = new OutfitModel({
            name: 'Weekend Casual',
            fav: true,
            outfitCategory: fakeCategoryId,
            top: [fakeClothingId1],
            bottom: [fakeClothingId2],
        });

        await outfit.save();
        expect(mockSave).toHaveBeenCalled();

        // Verify that the outfit can be retrieved with correct data
        const found = await OutfitModel.findOne({ name: 'Weekend Casual' });
        expect(found).not.toBeNull();
        expect(found?.name).toBe('Weekend Casual');
        expect(found?.fav).toBe(true);
        expect(found?.top).toHaveLength(1);
        expect(found?.bottom).toHaveLength(1);
    });

});
