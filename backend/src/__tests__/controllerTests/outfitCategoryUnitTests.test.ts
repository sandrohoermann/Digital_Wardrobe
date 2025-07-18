/**
 * Jest unit tests for the OutfitCategory Controller endpoints.
 *
 * This file tests all main controller endpoints:
 * - createOutfitCategory
 * - getOutfitCategories
 * - getOutfitCategoryById
 * - updateOutfitCategory
 * - deleteOutfitCategory
 *
 * Each test mocks Mongoose models and logger, and covers success and error scenarios.
 */
import mongoose from 'mongoose';
import {
    createOutfitCategory,
    getOutfitCategories,
    getOutfitCategoryById,
    updateOutfitCategory,
    deleteOutfitCategory
} from '../../controller/outfitCategoryController';
import OutfitCategory from '../../model/OutfitCategory';
import {createOutfitCategoryWithFactory} from '../../factories/outfitCategoryFactory';
import {BadRequestError} from "../../exceptions/badRequestError";


jest.mock('../../model/OutfitCategory');
jest.mock('../../model/Outfit');
jest.mock('../../factories/outfitCategoryFactory');
jest.mock('../../logger/logger', () => ({
    __esModule: true,
    default: {
        error: jest.fn(),
        info: jest.fn(),
        warn: jest.fn(),
        debug: jest.fn(),
    }
}));
//helps
const mockRes = () => {
    return {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
    };
};

describe('OutfitCategory Controller', () => {
    let req: any;
    let res: any;

    beforeEach(() => {
        req = {};
        res = mockRes();
        jest.clearAllMocks();
    });
    // createOutfitCategory-Tests
    describe('createOutfitCategory', () => {
        // valid create-Test
        it('should create and return 201', async () => {
            const newItem = { name: 'Casual' };
            req.body = { name: 'Casual' };
            (createOutfitCategoryWithFactory as jest.Mock).mockResolvedValue(newItem);

            await createOutfitCategory(req, res);

            expect(createOutfitCategoryWithFactory).toHaveBeenCalledWith(req.body);
            expect(res.status).toHaveBeenCalledWith(201);
            expect(res.json).toHaveBeenCalledWith({ message: "New OutfitCategory created", item: newItem });
        });
        // invalid create-Test
        it('should return 400 on BadRequestError', async () => {
            const error = new BadRequestError('Invalid input');
            (createOutfitCategoryWithFactory as jest.Mock).mockRejectedValue(error);

            await createOutfitCategory(req, res);

            expect(res.status).toHaveBeenCalledWith(400);
            expect(res.json).toHaveBeenCalledWith({ error: error.message });
        });
        // error create-Test
        it('should return 500 on unknown error', async () => {
            (createOutfitCategoryWithFactory as jest.Mock).mockRejectedValue(new Error('Unexpected'));

            await createOutfitCategory(req, res);

            expect(res.status).toHaveBeenCalledWith(500);
            expect(res.json).toHaveBeenCalledWith({ error: 'Internal server error' });
        });
    });
    // getOutfitCategory-Tests
    describe('getOutfitCategories', () => {
        // valid get-Test
        it('should return all categories with status 200', async () => {
            const mockData = [{ name: 'Sporty' }, { name: 'Formal' }];
            (OutfitCategory.find as jest.Mock).mockResolvedValue(mockData);

            await getOutfitCategories(req, res);

            expect(OutfitCategory.find).toHaveBeenCalledWith({});
            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith(mockData);
        });
        // invalid get-Test
        it('should return 500 on DB error', async () => {
            (OutfitCategory.find as jest.Mock).mockRejectedValue(new Error('DB error'));

            await getOutfitCategories(req, res);

            expect(res.status).toHaveBeenCalledWith(500);
            expect(res.json).toHaveBeenCalledWith({ error: 'Internal server error' });
        });
    });
    // updateOutfitCategory-Tests
    describe('updateOutfitCategory', () => {
        // setting valid Id before each test
        beforeEach(() => {
            req.params = { outfitCategoryId: '60d0fe4f5311236168a109ca' };
        });
        //invalid Id-Test
        it('should return 400 if ID is invalid', async () => {
            req.params.outfitCategoryId = 'invalid';
            jest.spyOn(mongoose, 'isValidObjectId').mockReturnValue(false);

            await updateOutfitCategory(req, res);

            expect(res.status).toHaveBeenCalledWith(400);
            expect(res.json).toHaveBeenCalledWith({ error: "Invalid OutfitCategory ID" });
            });
        //valid Id-Test
        it('should return 400 if no update fields', async () => {
            jest.spyOn(mongoose, 'isValidObjectId').mockReturnValue(true);
            req.body = {};

            await updateOutfitCategory(req, res);

            expect(res.status).toHaveBeenCalledWith(400);
            expect(res.json).toHaveBeenCalledWith({ error: "No fields specified for updating" });
        });
        // invalid fields-Test
        it('should return 400 if invalid fields are provided', async () => {
            jest.spyOn(mongoose, 'isValidObjectId').mockReturnValue(true);
            req.body = { notAllowed: 'value' };

            await updateOutfitCategory(req, res);

            expect(res.status).toHaveBeenCalledWith(400);
            expect(res.json).toHaveBeenCalledWith({
                error: expect.stringContaining('Invalid operation')
            });
        });
        // Category not Found Test
        it('should return 404 if item not found', async () => {
            jest.spyOn(mongoose, 'isValidObjectId').mockReturnValue(true);
            req.body = { name: 'Updated' };
            (OutfitCategory.findByIdAndUpdate as jest.Mock).mockResolvedValue(null);

            await updateOutfitCategory(req, res);

            expect(res.status).toHaveBeenCalledWith(404);
            expect(res.json).toHaveBeenCalledWith({ error: 'OutfitCategory not found' });
        });
        // valid update-Test
        it('should return 200 with updated item', async () => {
            jest.spyOn(mongoose, 'isValidObjectId').mockReturnValue(true);
            req.body = { name: 'Updated' };
            const updatedItem = { _id: req.params.outfitCategoryId, name: 'Updated' };
            (OutfitCategory.findByIdAndUpdate as jest.Mock).mockResolvedValue(updatedItem);

            await updateOutfitCategory(req, res);

            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith({ updatedItem });
        });
        // error-Test
        it('should return 500 on exception', async () => {
            jest.spyOn(mongoose, 'isValidObjectId').mockReturnValue(true);
            req.body = { name: 'Something' };
            (OutfitCategory.findByIdAndUpdate as jest.Mock).mockRejectedValue(new Error('Unexpected'));

            await updateOutfitCategory(req, res);

            expect(res.status).toHaveBeenCalledWith(500);
            expect(res.json).toHaveBeenCalledWith({ error: 'Internal server error' });
        });
    });
    // getById-Tests
    describe('getOutfitCategoryById', () => {
        // once again setting valid Id before each Test
        beforeEach(() => {
            req.params = { outfitCategoryId: '507f1f77bcf86cd799439011' };
        });
        // vaild getById-Test
        it('should return a category by ID', async () => {
            jest.spyOn(mongoose, 'isValidObjectId').mockReturnValue(true);
            const foundItem = { name: 'Casual' };
            (OutfitCategory.findById as jest.Mock).mockResolvedValue(foundItem);

            await getOutfitCategoryById(req, res);

            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith(foundItem);
        });
        // OutfitCategoryById not found Test
        it('should return 404 if not found', async () => {
            jest.spyOn(mongoose, 'isValidObjectId').mockReturnValue(true);
            (OutfitCategory.findById as jest.Mock).mockResolvedValue(null);

            await getOutfitCategoryById(req, res);

            expect(res.status).toHaveBeenCalledWith(404);
            expect(res.json).toHaveBeenCalledWith({ error: "OutfitCategory not found" });
        });
        // invalid Id Test
        it('should return 400 for invalid ID', async () => {
            req.params.outfitCategoryId = 'invalid-id';
            jest.spyOn(mongoose, 'isValidObjectId').mockReturnValue(false);

            await getOutfitCategoryById(req, res);

            expect(res.status).toHaveBeenCalledWith(400);
            expect(res.json).toHaveBeenCalledWith({ error: "Invalid OutfitCategory ID" });
        });
        // error-Test
        it('should return 500 on error', async () => {
            jest.spyOn(mongoose, 'isValidObjectId').mockReturnValue(true);
            (OutfitCategory.findById as jest.Mock).mockRejectedValue(new Error('DB crash'));

            await getOutfitCategoryById(req, res);

            expect(res.status).toHaveBeenCalledWith(500);
            expect(res.json).toHaveBeenCalledWith({ error: "Internal server error" });
        });
    });
    // deleteOutfitCategory-Tests
    describe('deleteOutfitCategory', () => {
        // Import Outfit model for dependency checking
        const Outfit = require('../../model/Outfit').default;
        
        // Setting valid ID before each test
        beforeEach(() => {
            req.params = { outfitCategoryId: '60d0fe4f5311236168a109ca' };
        });

        // Invalid ID test
        it('should return 400 for invalid ObjectID format', async () => {
            req.params.outfitCategoryId = 'invalidid';
            jest.spyOn(mongoose, 'isValidObjectId').mockReturnValue(false);

            await deleteOutfitCategory(req, res);

            expect(res.status).toHaveBeenCalledWith(400);
            expect(res.json).toHaveBeenCalledWith({ error: "Invalid OutfitCategory ID" });
        });

        // Category still in use test
        it('should return 400 if category is still used by outfits', async () => {
            jest.spyOn(mongoose, 'isValidObjectId').mockReturnValue(true);
            // Mock that category is still in use
            (Outfit.exists as jest.Mock).mockResolvedValue({ _id: 'someOutfitId' });

            await deleteOutfitCategory(req, res);

            expect(Outfit.exists).toHaveBeenCalledWith({ outfitCategory: req.params.outfitCategoryId });
            expect(res.status).toHaveBeenCalledWith(400);
            expect(res.json).toHaveBeenCalledWith({ 
                error: "Cannot delete this category: still used by outfits" 
            });
        });

        // Category not found test
        it('should return 404 if category not found', async () => {
            jest.spyOn(mongoose, 'isValidObjectId').mockReturnValue(true);
            (Outfit.exists as jest.Mock).mockResolvedValue(null); // Category not in use
            (OutfitCategory.findByIdAndDelete as jest.Mock).mockResolvedValue(null); // Category not found

            await deleteOutfitCategory(req, res);

            expect(OutfitCategory.findByIdAndDelete).toHaveBeenCalledWith(req.params.outfitCategoryId);
            expect(res.status).toHaveBeenCalledWith(404);
            expect(res.json).toHaveBeenCalledWith({ error: "OutfitCategory not found" });
        });

        // Successful deletion test
        it('should return 200 and confirmation message on successful deletion', async () => {
            jest.spyOn(mongoose, 'isValidObjectId').mockReturnValue(true);
            const deletedCategory = { _id: req.params.outfitCategoryId, name: 'TestCategory' };
            (Outfit.exists as jest.Mock).mockResolvedValue(null); // Category not in use
            (OutfitCategory.findByIdAndDelete as jest.Mock).mockResolvedValue(deletedCategory);

            await deleteOutfitCategory(req, res);

            expect(Outfit.exists).toHaveBeenCalledWith({ outfitCategory: req.params.outfitCategoryId });
            expect(OutfitCategory.findByIdAndDelete).toHaveBeenCalledWith(req.params.outfitCategoryId);
            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith({
                message: expect.stringContaining('successfully deleted'),
                deletedCategory: deletedCategory
            });
        });

        // Server error test
        it('should return 500 on server error', async () => {
            jest.spyOn(mongoose, 'isValidObjectId').mockReturnValue(true);
            (Outfit.exists as jest.Mock).mockRejectedValue(new Error('Database error'));

            await deleteOutfitCategory(req, res);

            expect(res.status).toHaveBeenCalledWith(500);
            expect(res.json).toHaveBeenCalledWith({ error: "Internal server error" });
        });
    });
});