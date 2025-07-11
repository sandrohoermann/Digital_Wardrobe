/**
 * Jest unit tests for the ClothingItem Controller endpoints.
 *
 * This file tests all main controller endpoints:
 * - createClothingItem
 * - getClothingItems
 * - getClothingItemById
 * - updateClothingItem
 * - deleteClothingItem
 *
 * Each test mocks Mongoose models, multer, logger, and covers success and error scenarios.
 * Includes specific mocking for file upload functionality via multer.
 */
import mongoose from 'mongoose';
import { createClothingItem, getClothingItems, getClothingItemById, updateClothingItem, deleteClothingItem } from "../../controller/clothingController";
import ClothingItem from "../../model/ClothingItem";
import Outfit from "../../model/Outfit";
import * as multerUtils from "../../utils/multerUploads";
import * as multerDelete from "../../utils/multerDelete";
import { createClothingItemWithFactory } from "../../factories/clothingItemFactory";
import { BadRequestError } from "../../exceptions/badRequestError";

// Mock multer before any imports that use it to prevent diskStorage errors
jest.mock('multer', () => {
    const multerMock: any = jest.fn(() => ({
        single: jest.fn().mockReturnValue(jest.fn())
    }));
    multerMock.diskStorage = jest.fn().mockReturnValue({});
    return {
        __esModule: true,
        default: multerMock
    };
});

jest.mock("../../model/ClothingItem");
jest.mock("../../model/Outfit");
jest.mock("../../factories/clothingItemFactory");
jest.mock("../../utils/multerUploads");
jest.mock("../../utils/multerDelete");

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

/**
 * Helper function to create a mock Express response object with chainable methods.
 */
const mockResponse = () => {
    const res: any = {};
    res.status = jest.fn().mockReturnValue(res);
    res.json = jest.fn().mockReturnValue(res);
    return res;
};

describe("Clothing Controller", () => {

    beforeEach(() => {
        // Clear all mocks before each test to ensure test isolation
        jest.clearAllMocks();
    });

    describe("createClothingItem", () => {
        it("should return 400 if file upload fails", async () => {
            const req: any = {};
            const res = mockResponse();

            // Simulate file upload failure by having multer callback with error
            (multerUtils.uploadImage as jest.Mock).mockImplementation((_req, _res, cb) => cb(new Error("Upload error")));

            await createClothingItem(req, res);
            
            // Verify error response for failed file upload
            expect(res.status).toHaveBeenCalledWith(400);
            expect(res.json).toHaveBeenCalledWith({ error: "File upload failed" });
        });

        it("should create clothing item successfully", async () => {
            // Mock request with valid clothing item data and uploaded file
            const req: any = {
                body: { name: "T-Shirt", category: "top" },
                file: { filename: "image.jpg" }
            };
            const res = mockResponse();
            const createdItem = { id: "1", name: "T-Shirt" };

            // Mock successful file upload and factory creation
            (multerUtils.uploadImage as jest.Mock).mockImplementation((_req, _res, cb) => cb(null));
            (createClothingItemWithFactory as jest.Mock).mockResolvedValue(createdItem);

            await createClothingItem(req, res);
            
            // Verify successful creation response
            expect(res.status).toHaveBeenCalledWith(201);
            expect(res.json).toHaveBeenCalledWith({ message: "New clothing item created", item: createdItem });
        });

        it("should handle validation error", async () => {
            // Mock request with missing required fields (empty body)
            const req: any = { body: {}, file: { filename: "image.jpg" } };
            const res = mockResponse();

            // Mock successful upload but factory validation error
            (multerUtils.uploadImage as jest.Mock).mockImplementation((_req, _res, cb) => cb(null));
            (createClothingItemWithFactory as jest.Mock).mockRejectedValue(new BadRequestError("Validation error"));

            await createClothingItem(req, res);
            
            // Verify validation error response
            expect(res.status).toHaveBeenCalledWith(400);
            expect(res.json).toHaveBeenCalledWith({ error: "Validation error" });
        });
    });

    describe("getClothingItems", () => {
        it("should return all items", async () => {
            const res = mockResponse();
            // Mock request with protocol and host for URL construction
            const req: any = {
                protocol: "http",
                get: jest.fn().mockReturnValue("localhost:3000")
            };
            // Mock clothing items with imagePath and toObject method
            const items = [{ 
                imagePath: "uploads/img1.jpg",
                toObject: () => ({ imagePath: "uploads/img1.jpg" }) 
            }];

            // Mock ClothingItem.find to return mock items
            (ClothingItem.find as jest.Mock).mockResolvedValue(items);

            await getClothingItems(req, res);
            
            // Verify successful response with transformed URLs
            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith([
                { imagePath: "http://localhost:3000/uploads/img1.jpg" }
            ]);
        });
    });

    describe("getClothingItemById", () => {
        it("should return item by id", async () => {
            const res = mockResponse();
            // Mock request with valid ObjectId and protocol/host for URL construction
            const req: any = {
                params: { clothingId: new mongoose.Types.ObjectId().toString() },
                protocol: "http",
                get: jest.fn().mockReturnValue("localhost:3000")
            };

            // Mock clothing item with imagePath and toObject method
            const mockItem = { imagePath: "uploads/img1.jpg", toObject: () => ({}) };
            // Mock mongoose ObjectId validation to return true
            (mongoose.isValidObjectId as any) = jest.fn().mockReturnValue(true);
            // Mock ClothingItem.findById to return mock item
            (ClothingItem.findById as jest.Mock).mockResolvedValue(mockItem);

            await getClothingItemById(req, res);
            
            // Verify successful response
            expect(res.status).toHaveBeenCalledWith(200);
        });

        it("should return 400 if invalid ID", async () => {
            const res = mockResponse();
            // Mock request with invalid ObjectId format
            const req: any = {
                params: { clothingId: "123" }
            };

            await getClothingItemById(req, res);
            
            // Verify error response for invalid ID
            expect(res.status).toHaveBeenCalledWith(400);
        });
    });

    describe("updateClothingItem", () => {
        it("should return 400 if invalid ID", async () => {
            const res = mockResponse();
            // Mock request with invalid ObjectId format
            const req: any = { params: { clothingId: "123" }, body: {} };

            // Mock successful file upload to isolate ID validation
            (multerUtils.uploadImage as jest.Mock).mockImplementation((_req, _res, cb) => cb(null));
            
            await updateClothingItem(req, res);
            
            // Verify error response for invalid ID
            expect(res.status).toHaveBeenCalledWith(400);
        });

        it("should update item successfully", async () => {
            const id = new mongoose.Types.ObjectId().toString();
            // Mock request with valid ID and update data
            const req: any = {
                params: { clothingId: id },
                body: { name: "Updated", category: "top" },
                file: undefined // No new file upload
            };
            const res = mockResponse();

            // Mock mongoose ObjectId validation to return true
            (mongoose.isValidObjectId as any) = jest.fn().mockReturnValue(true);
            
            // Mock uploadImage to immediately call the callback with no error
            // Using setImmediate to simulate async callback behavior
            (multerUtils.uploadImage as jest.Mock).mockImplementation((_req, _res, cb) => {
                setImmediate(() => cb(null));
            });

            // Mock updated clothing item with save method
            const updatedItem = {
                ...req.body,
                save: jest.fn(),
            };

            // Mock ClothingItem.findByIdAndUpdate to return updated item
            (ClothingItem.findByIdAndUpdate as jest.Mock).mockResolvedValue(updatedItem);

            await updateClothingItem(req, res);
            
            // Wait for async callback to be processed
            await new Promise(resolve => setImmediate(resolve));
            
            // Verify successful update response
            expect(res.status).toHaveBeenCalledWith(200);
        });
    });

    describe("deleteClothingItem", () => {
        it("should return 400 if item is used in outfit", async () => {
            const id = new mongoose.Types.ObjectId().toString();
            // Mock request with valid ObjectId
            const req: any = { params: { clothingId: id } };
            const res = mockResponse();

            // Mock mongoose ObjectId validation to return true
            (mongoose.isValidObjectId as any) = jest.fn().mockReturnValue(true);
            // Mock Outfit.exists to simulate item being used in an outfit
            (Outfit.exists as jest.Mock).mockResolvedValue({ _id: "outfitId" });

            await deleteClothingItem(req, res);
            
            // Verify error response when item is used in outfit
            expect(res.status).toHaveBeenCalledWith(400);
        });

        it("should delete item successfully", async () => {
            const id = new mongoose.Types.ObjectId().toString();
            // Mock request with valid ObjectId
            const req: any = { params: { clothingId: id } };
            const res = mockResponse();

            // Mock clothing item to be deleted with imagePath for file cleanup
            const itemToDelete = { name: "Deleted", imagePath: "uploads/file.jpg" };

            // Mock mongoose ObjectId validation to return true
            (mongoose.isValidObjectId as any) = jest.fn().mockReturnValue(true);
            // Mock Outfit.exists to return null (item not used in any outfit)
            (Outfit.exists as jest.Mock).mockResolvedValue(null);
            // Mock ClothingItem.findByIdAndDelete to return the deleted item
            (ClothingItem.findByIdAndDelete as jest.Mock).mockResolvedValue(itemToDelete);

            await deleteClothingItem(req, res);
            
            // Verify file deletion and successful response
            expect(multerDelete.deleteFile).toHaveBeenCalledWith("uploads/file.jpg");
            expect(res.status).toHaveBeenCalledWith(200);
        });
    });
});
