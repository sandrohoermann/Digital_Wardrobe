/**
 * Jest unit tests for the Outfit Controller endpoints.
 *
 * This file tests all main controller endpoints:
 * - createOutfit
 * - getOutfits
 * - getOutfitById
 * - updateOutfit
 * - deleteOutfit
 *
 * Each test mocks Mongoose models and logger, and covers success and error scenarios.
 */
import { createOutfit, getOutfits, updateOutfit, getOutfitById, deleteOutfit } from '../../controller/outfitController';
import * as outfitFactory from '../../factories/outfitFactory';
import { CLOTHING_CATEGORIES } from '../../constants/clothingCategories';
import { Types } from 'mongoose';
import type { IOutfit } from '../../model/Outfit';
import Outfit from '../../model/Outfit';
import OutfitCategory from '../../model/OutfitCategory';

// Mock the logger to suppress error logs during testing
jest.mock('../../logger/logger', () => ({
    __esModule: true,
    default: {
        error: jest.fn(),
        info: jest.fn(),
        warn: jest.fn(),
        debug: jest.fn(),
    }
}));

jest.mock('../../model/Outfit');
jest.mock('../../model/OutfitCategory');
jest.mock('../../utils/validateClothingItemIds', () => ({
    validateClothingItemIds: jest.fn()
}));

/**
 * Helper function to build a mock Outfit object matching the Outfit model structure.
 */
function buildMockOutfit(): Partial<IOutfit> & { [key: string]: any } {
    const mockOutfit: Partial<IOutfit> = {
        _id: new Types.ObjectId(),
        name: 'Test Outfit',
        fav: false,
        outfitCategory: new Types.ObjectId(),
    };
    // Add all clothing categories as empty arrays
    CLOTHING_CATEGORIES.forEach(category => {
        mockOutfit[category] = [];
    });
    return mockOutfit;
}

describe('Outfit Controller', () => {
    describe('createOutfit', () => {
        let req: any;
        let res: any;
        let mockOutfit: any;

        beforeEach(() => {
            // Build a mockOutfit object matching the Outfit model
            mockOutfit = buildMockOutfit();
            // Mock Express request and response objects
            req = { body: { ...mockOutfit } };
            res = {
                status: jest.fn().mockReturnThis(),
                json: jest.fn(),
            };
            jest.clearAllMocks();
        });

        it('should create a new outfit and return 201 with the outfit', async () => {
            // Mock the factory to resolve with the mock outfit
            jest.spyOn(outfitFactory, 'createOutfitWithFactory').mockResolvedValue(mockOutfit);

            await createOutfit(req, res);

            expect(outfitFactory.createOutfitWithFactory).toHaveBeenCalledWith(req.body);
            expect(res.status).toHaveBeenCalledWith(201);
            expect(res.json).toHaveBeenCalledWith({ message: "New outfit", item: mockOutfit });
        });

        it('should handle BadRequestError and return 400', async () => {
            // Simulate a BadRequestError thrown by the factory
            const error = new (class extends Error { })('Bad request');
            Object.setPrototypeOf(error, require('../../exceptions/badRequestError').BadRequestError.prototype);

            jest.spyOn(outfitFactory, 'createOutfitWithFactory').mockRejectedValue(error);

            await createOutfit(req, res);

            expect(res.status).toHaveBeenCalledWith(400);
            expect(res.json).toHaveBeenCalledWith({ error: error.message });
        });

        it('should handle NotFoundError and return 404', async () => {
            // Simulate a NotFoundError thrown by the factory
            const error = new (class extends Error { })('Not found');
            Object.setPrototypeOf(error, require('../../exceptions/notFoundError').NotFoundError.prototype);

            jest.spyOn(outfitFactory, 'createOutfitWithFactory').mockRejectedValue(error);

            await createOutfit(req, res);

            expect(res.status).toHaveBeenCalledWith(404);
            expect(res.json).toHaveBeenCalledWith({ error: error.message });
        });

        it('should handle ConflictError and return 409', async () => {
            // Simulate a ConflictError thrown by the factory
            const error = new (class extends Error { })('Conflict');
            Object.setPrototypeOf(error, require('../../exceptions/conflictError').ConflictError.prototype);

            jest.spyOn(outfitFactory, 'createOutfitWithFactory').mockRejectedValue(error);

            await createOutfit(req, res);

            expect(res.status).toHaveBeenCalledWith(409);
            expect(res.json).toHaveBeenCalledWith({ error: error.message });
        });

        it('should handle unknown errors and return 500', async () => {
            // Simulate an Internal Server Error thrown by the factory
            jest.spyOn(outfitFactory, 'createOutfitWithFactory').mockRejectedValue(new Error('Unknown error'));

            await createOutfit(req, res);

            expect(res.status).toHaveBeenCalledWith(500);
            expect(res.json).toHaveBeenCalledWith({ error: "Internal server error" });
        });
    })

    describe('getOutfits', () => {
        let req: any;
        let res: any;
        let mockOutfits: any[];

        beforeEach(() => {
            // Build mock outfits matching the Outfit model
            mockOutfits = [
                {
                    _id: new Types.ObjectId(),
                    name: 'Outfit 1',
                    fav: false,
                    outfitCategory: new Types.ObjectId(),
                    ...Object.fromEntries(CLOTHING_CATEGORIES.map(category => [category, [new Types.ObjectId()]]))
                },
                {
                    _id: new Types.ObjectId(),
                    name: 'Outfit 2',
                    fav: true,
                    outfitCategory: new Types.ObjectId(),
                    ...Object.fromEntries(CLOTHING_CATEGORIES.map(category => [category, []]))
                }
            ];
            req = {}; // getOutfits does not use req
            res = {
                status: jest.fn().mockReturnThis(),
                json: jest.fn(),
            };
            jest.clearAllMocks();
        });

        it('should return all outfits with status 200', async () => {
            // Mock the full populate chain as in the controller
            const populateClothingMock = jest.fn().mockReturnValue(mockOutfits);
            const populateCategoryMock = jest.fn().mockReturnValue({
                populate: populateClothingMock,
            });
            (Outfit.find as jest.Mock).mockReturnValue({
                populate: populateCategoryMock,
            });

            await getOutfits(req, res);

            expect(Outfit.find).toHaveBeenCalledWith({});
            expect(populateCategoryMock).toHaveBeenCalledWith('outfitCategory');
            expect(populateClothingMock).toHaveBeenCalledWith([...CLOTHING_CATEGORIES]);
            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith(mockOutfits);
        });

        it('should handle errors and return 500', async () => {
            // Simulate a database or server error during find/populate
            (Outfit.find as jest.Mock).mockImplementation(() => ({
                populate: () => { throw new Error('DB error'); }
            }));

            await getOutfits(req, res);

            expect(res.status).toHaveBeenCalledWith(500);
            expect(res.json).toHaveBeenCalledWith({ error: "Internal server error" });
        });
    });

    describe('updateOutfit', () => {
        let req: any;
        let res: any;
        let mockOutfit: any;
        let mockUpdatedOutfit: any;

        beforeEach(() => {
            // Build a mock outfit and its updated version
            mockOutfit = {
                _id: new Types.ObjectId(),
                name: 'Test Outfit',
                fav: false,
                outfitCategory: new Types.ObjectId(),
            };
            CLOTHING_CATEGORIES.forEach(category => {
                mockOutfit[category] = [];
            });
            mockUpdatedOutfit = { ...mockOutfit, name: 'Updated Outfit' };
            // Mock Express request and response objects
            req = {
                params: { outfitId: mockOutfit._id.toString() },
                body: { name: 'Updated Outfit' }
            };
            res = {
                status: jest.fn().mockReturnThis(),
                json: jest.fn(),
            };
            jest.clearAllMocks();
        });

        it('should update an outfit and return 200', async () => {
            // Mock the full populate chain as in the controller
            const populateClothingMock = jest.fn().mockReturnValue(mockUpdatedOutfit);
            const populateCategoryMock = jest.fn().mockReturnValue({
                populate: populateClothingMock,
            });
            (Outfit.findByIdAndUpdate as jest.Mock).mockReturnValue({
                populate: populateCategoryMock,
            });
            (OutfitCategory.findById as jest.Mock).mockResolvedValue(true);

            await updateOutfit(req, res);

            expect(Outfit.findByIdAndUpdate).toHaveBeenCalled();
            expect(populateCategoryMock).toHaveBeenCalledWith('outfitCategory');
            expect(populateClothingMock).toHaveBeenCalledWith([...CLOTHING_CATEGORIES]);
            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith({ updatedOutfit: mockUpdatedOutfit });
        });

        it('should return 400 for invalid ObjectID', async () => {
            // Simulate invalid MongoDB ObjectID
            req.params.outfitId = 'invalidid';

            await updateOutfit(req, res);

            expect(res.status).toHaveBeenCalledWith(400);
            expect(res.json).toHaveBeenCalledWith({ error: "Invalid Outfit ObjectID format" });
        });

        it('should return 400 for invalid update field', async () => {
            // Simulate update with a field not allowed by the model
            req.body = { notAField: 'value' };

            await updateOutfit(req, res);

            expect(res.status).toHaveBeenCalledWith(400);
            expect(res.json).toHaveBeenCalledWith({ error: "Invalid operation: only existing fields allowed for updates" });
        });

        it('should return 400 for invalid outfitCategory ID', async () => {
            // Simulate invalid ObjectID for outfitCategory
            req.body = { outfitCategory: 'invalidid' };

            await updateOutfit(req, res);

            expect(res.status).toHaveBeenCalledWith(400);
            expect(res.json).toHaveBeenCalledWith({ error: "Invalid outfitCategory ID" });
        });

        it('should return 404 if outfitCategory does not exist', async () => {
            // Simulate non-existent outfitCategory
            req.body = { outfitCategory: new Types.ObjectId().toString() };
            (OutfitCategory.findById as jest.Mock).mockResolvedValue(null);

            await updateOutfit(req, res);

            expect(res.status).toHaveBeenCalledWith(404);
            expect(res.json).toHaveBeenCalledWith({
                error: expect.stringContaining('not found in database')
            });
        });

        it('should return 404 if outfit not found', async () => {
            // Simulate update where the outfit does not exist
            (OutfitCategory.findById as jest.Mock).mockResolvedValue(true);
            const populateClothingMock = jest.fn().mockReturnValue(null);
            const populateCategoryMock = jest.fn().mockReturnValue({
                populate: populateClothingMock,
            });
            (Outfit.findByIdAndUpdate as jest.Mock).mockReturnValue({
                populate: populateCategoryMock,
            });

            await updateOutfit(req, res);

            expect(res.status).toHaveBeenCalledWith(404);
            expect(res.json).toHaveBeenCalledWith({ error: "Outfit not found" });
        });

        it('should return 500 on unknown error', async () => {
            // Simulate a database or server error
            (OutfitCategory.findById as jest.Mock).mockResolvedValue(true);
            (Outfit.findByIdAndUpdate as jest.Mock).mockImplementation(() => {
                throw new Error('DB error');
            });

            await updateOutfit(req, res);

            expect(res.status).toHaveBeenCalledWith(500);
            expect(res.json).toHaveBeenCalledWith({ error: "Internal server error" });
        });
    });

    describe('getOutfitById', () => {
        let req: any;
        let res: any;
        let mockOutfit: any;

        beforeEach(() => {
            // Build a mock outfit for testing
            mockOutfit = buildMockOutfit();
            req = {
                params: { outfitId: mockOutfit._id.toString() }
            };
            res = {
                status: jest.fn().mockReturnThis(),
                json: jest.fn(),
            };
            jest.clearAllMocks();
        });

        it('should return outfit by ID with status 200', async () => {
            // Mock the full populate chain as in the controller
            const populateClothingMock = jest.fn().mockReturnValue(mockOutfit);
            const populateCategoryMock = jest.fn().mockReturnValue({
                populate: populateClothingMock,
            });
            (Outfit.findById as jest.Mock).mockReturnValue({
                populate: populateCategoryMock,
            });

            await getOutfitById(req, res);

            expect(Outfit.findById).toHaveBeenCalledWith(mockOutfit._id.toString());
            expect(populateCategoryMock).toHaveBeenCalledWith('outfitCategory');
            expect(populateClothingMock).toHaveBeenCalledWith([...CLOTHING_CATEGORIES]);
            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith(mockOutfit);
        });

        it('should return 400 for invalid ObjectID', async () => {
            // Simulate invalid MongoDB ObjectID
            req.params.outfitId = 'invalidid';

            await getOutfitById(req, res);

            expect(res.status).toHaveBeenCalledWith(400);
            expect(res.json).toHaveBeenCalledWith({ error: "Invalid Outfit ID format" });
        });

        it('should return 404 if outfit not found', async () => {
            // Simulate not finding the outfit in the database
            const populateClothingMock = jest.fn().mockReturnValue(null);
            const populateCategoryMock = jest.fn().mockReturnValue({
                populate: populateClothingMock,
            });
            (Outfit.findById as jest.Mock).mockReturnValue({
                populate: populateCategoryMock,
            });

            await getOutfitById(req, res);

            expect(res.status).toHaveBeenCalledWith(404);
            expect(res.json).toHaveBeenCalledWith({ error: "Outfit not found" });
        });

        it('should return 500 on server error', async () => {
            // Simulate a database or server error
            (Outfit.findById as jest.Mock).mockImplementation(() => ({
                populate: () => { throw new Error('DB error'); }
            }));

            await getOutfitById(req, res);

            expect(res.status).toHaveBeenCalledWith(500);
            expect(res.json).toHaveBeenCalledWith({ error: "Internal server error" });
        });
    });

    describe('deleteOutfit', () => {
        let req: any;
        let res: any;
        let mockOutfit: any;

        beforeEach(() => {
            // Build a mock outfit for testing
            mockOutfit = buildMockOutfit();
            req = {
                params: { outfitId: mockOutfit._id.toString() }
            };
            res = {
                status: jest.fn().mockReturnThis(),
                json: jest.fn(),
                send: jest.fn(),
            };
            jest.clearAllMocks();
        });

        it('should return 400 for invalid ObjectID format', async () => {
            // Simulate invalid MongoDB ObjectID
            req.params.outfitId = 'invalidid';

            await deleteOutfit(req, res);

            expect(res.status).toHaveBeenCalledWith(400);
            expect(res.json).toHaveBeenCalledWith({ error: "Invalid Outfit ID" });
        });

        it('should return 400 if outfitId is missing', async () => {
            // Simulate missing outfitId parameter
            req.params.outfitId = undefined;

            await deleteOutfit(req, res);

            expect(res.status).toHaveBeenCalledWith(400);
            expect(res.json).toHaveBeenCalledWith({ error: "Invalid Outfit ID" });
        });

        it('should return 404 if outfit not found', async () => {
            // Simulate not finding the outfit in the database
            (Outfit.findByIdAndDelete as jest.Mock).mockResolvedValue(null);

            await deleteOutfit(req, res);

            expect(res.status).toHaveBeenCalledWith(404);
            expect(res.json).toHaveBeenCalledWith({
                message: "Outfit not found! Aborting deleting process",
            });
        });

        it('should return 200 and confirmation message on success', async () => {
            // Simulate successful deletion
            (Outfit.findByIdAndDelete as jest.Mock).mockResolvedValue({ name: 'Test Outfit' });

            await deleteOutfit(req, res);

            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith({
                message: expect.stringContaining('deleted successfully')
            });
        });

        it('should return 500 on server error', async () => {
            // Simulate a database or server error
            (Outfit.findByIdAndDelete as jest.Mock).mockRejectedValue(new Error('DB error'));

            await deleteOutfit(req, res);

            expect(res.status).toHaveBeenCalledWith(500);
            expect(res.send).toHaveBeenCalledWith("Internal server error");
        });
    });
});