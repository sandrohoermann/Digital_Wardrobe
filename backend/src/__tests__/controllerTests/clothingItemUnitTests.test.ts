import mongoose from 'mongoose';
import { createClothingItem, getClothingItems, getClothingItemById, updateClothingItem, deleteClothingItem } from "../../controller/clothingController";
import ClothingItem from "../../model/ClothingItem";
import Outfit from "../../model/Outfit";
import * as multerUtils from "../../utils/multerUploads";
import * as multerDelete from "../../utils/multerDelete";
import { createClothingItemWithFactory } from "../../factories/clothingItemFactory";
import { BadRequestError } from "../../exceptions/badRequestError";

// Mock multer before any imports that use it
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

const mockResponse = () => {
    const res: any = {};
    res.status = jest.fn().mockReturnValue(res);
    res.json = jest.fn().mockReturnValue(res);
    return res;
};

describe("Clothing Controller", () => {

    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe("createClothingItem", () => {
        it("should return 400 if file upload fails", async () => {
            const req: any = {};
            const res = mockResponse();

            (multerUtils.uploadImage as jest.Mock).mockImplementation((_req, _res, cb) => cb(new Error("Upload error")));

            await createClothingItem(req, res);
            expect(res.status).toHaveBeenCalledWith(400);
            expect(res.json).toHaveBeenCalledWith({ error: "File upload failed" });
        });

        it("should create clothing item successfully", async () => {
            const req: any = {
                body: { name: "T-Shirt", category: "top" },
                file: { filename: "image.jpg" }
            };
            const res = mockResponse();
            const createdItem = { id: "1", name: "T-Shirt" };

            (multerUtils.uploadImage as jest.Mock).mockImplementation((_req, _res, cb) => cb(null));
            (createClothingItemWithFactory as jest.Mock).mockResolvedValue(createdItem);

            await createClothingItem(req, res);
            expect(res.status).toHaveBeenCalledWith(201);
            expect(res.json).toHaveBeenCalledWith({ message: "New clothing item created", item: createdItem });
        });

        it("should handle validation error", async () => {
            const req: any = { body: {}, file: { filename: "image.jpg" } };
            const res = mockResponse();

            (multerUtils.uploadImage as jest.Mock).mockImplementation((_req, _res, cb) => cb(null));
            (createClothingItemWithFactory as jest.Mock).mockRejectedValue(new BadRequestError("Validation error"));

            await createClothingItem(req, res);
            expect(res.status).toHaveBeenCalledWith(400);
            expect(res.json).toHaveBeenCalledWith({ error: "Validation error" });
        });
    });

    describe("getClothingItems", () => {
        it("should return all items", async () => {
            const res = mockResponse();
            const req: any = {
                protocol: "http",
                get: jest.fn().mockReturnValue("localhost:3000")
            };
            const items = [{ 
                imagePath: "uploads/img1.jpg",
                toObject: () => ({ imagePath: "uploads/img1.jpg" }) 
            }];

            (ClothingItem.find as jest.Mock).mockResolvedValue(items);

            await getClothingItems(req, res);
            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith([
                { imagePath: "http://localhost:3000/uploads/img1.jpg" }
            ]);
        });
    });

    describe("getClothingItemById", () => {
        it("should return item by id", async () => {
            const res = mockResponse();
            const req: any = {
                params: { clothingId: new mongoose.Types.ObjectId().toString() },
                protocol: "http",
                get: jest.fn().mockReturnValue("localhost:3000")
            };

            const mockItem = { imagePath: "uploads/img1.jpg", toObject: () => ({}) };
            (mongoose.isValidObjectId as any) = jest.fn().mockReturnValue(true);
            (ClothingItem.findById as jest.Mock).mockResolvedValue(mockItem);

            await getClothingItemById(req, res);
            expect(res.status).toHaveBeenCalledWith(200);
        });

        it("should return 400 if invalid ID", async () => {
            const res = mockResponse();
            const req: any = {
                params: { clothingId: "123" }
            };

            await getClothingItemById(req, res);
            expect(res.status).toHaveBeenCalledWith(400);
        });
    });

    describe("updateClothingItem", () => {
        it("should return 400 if invalid ID", async () => {
            const res = mockResponse();
            const req: any = { params: { clothingId: "123" }, body: {} };

            (multerUtils.uploadImage as jest.Mock).mockImplementation((_req, _res, cb) => cb(null));
            await updateClothingItem(req, res);
            expect(res.status).toHaveBeenCalledWith(400);
        });

        it("should update item successfully", async () => {
            const id = new mongoose.Types.ObjectId().toString();
            const req: any = {
                params: { clothingId: id },
                body: { name: "Updated", category: "top" },
                file: undefined
            };
            const res = mockResponse();

            (mongoose.isValidObjectId as any) = jest.fn().mockReturnValue(true);
            
            // Mock uploadImage to immediately call the callback with no error
            (multerUtils.uploadImage as jest.Mock).mockImplementation((_req, _res, cb) => {
                // Call callback immediately to simulate successful upload
                setImmediate(() => cb(null));
            });

            const updatedItem = {
                ...req.body,
                save: jest.fn(),
            };

            (ClothingItem.findByIdAndUpdate as jest.Mock).mockResolvedValue(updatedItem);

            await updateClothingItem(req, res);
            
            // Wait a bit for the callback to be processed
            await new Promise(resolve => setImmediate(resolve));
            
            expect(res.status).toHaveBeenCalledWith(200);
        });
    });

    describe("deleteClothingItem", () => {
        it("should return 400 if item is used in outfit", async () => {
            const id = new mongoose.Types.ObjectId().toString();
            const req: any = { params: { clothingId: id } };
            const res = mockResponse();

            (mongoose.isValidObjectId as any) = jest.fn().mockReturnValue(true);
            (Outfit.exists as jest.Mock).mockResolvedValue({ _id: "outfitId" });

            await deleteClothingItem(req, res);
            expect(res.status).toHaveBeenCalledWith(400);
        });

        it("should delete item successfully", async () => {
            const id = new mongoose.Types.ObjectId().toString();
            const req: any = { params: { clothingId: id } };
            const res = mockResponse();

            const itemToDelete = { name: "Deleted", imagePath: "uploads/file.jpg" };

            (mongoose.isValidObjectId as any) = jest.fn().mockReturnValue(true);
            (Outfit.exists as jest.Mock).mockResolvedValue(null);
            (ClothingItem.findByIdAndDelete as jest.Mock).mockResolvedValue(itemToDelete);

            await deleteClothingItem(req, res);
            expect(multerDelete.deleteFile).toHaveBeenCalledWith("uploads/file.jpg");
            expect(res.status).toHaveBeenCalledWith(200);
        });
    });
});
