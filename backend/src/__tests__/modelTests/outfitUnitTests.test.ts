/**
 * @file
 * Integration tests for the Outfit model using an in-memory MongoDB.
 * This tests schema validation, required fields, defaults, and references.
 */

import mongoose, {Types} from 'mongoose';
import {MongoMemoryServer} from 'mongodb-memory-server';
import Outfit, {IOutfit} from '../../model/Outfit';
import {CLOTHING_CATEGORIES} from '../../constants/clothingCategories';

describe('Outfit Model Tests', () => {
    let mongoServer: MongoMemoryServer;

    // Before all tests: Start in-memory MongoDB and connect Mongoose
    beforeAll(async () => {
        mongoServer = await MongoMemoryServer.create();
        const uri = mongoServer.getUri();
        await mongoose.connect(uri);
    });

    // After all tests: Disconnect Mongoose and stop in-memory DB
    afterAll(async () => {
        await mongoose.disconnect();
        await mongoServer.stop();
    });

    // After each test: Clean up the Outfit collection
    afterEach(async () => {
        await Outfit.deleteMany();
    });

    it('should create and save a valid outfit with all category fields', async () => {
        const fakeCategoryId = new Types.ObjectId(); // mock outfitCategory ID
        const fakeClothingId = new Types.ObjectId(); // mock clothing item ID

        // Base outfit data
        const validOutfit: any = {
            name: 'Summer Look',
            outfitCategory: fakeCategoryId,
            fav: true,
        };

        // Add one fake clothing item to each clothing category
        for (const category of CLOTHING_CATEGORIES) {
            validOutfit[category] = [fakeClothingId];
        }

        const outfit = new Outfit(validOutfit) as IOutfit;
        const savedOutfit = await outfit.save() as IOutfit;

        // Check if base fields are saved correctly
        expect(savedOutfit._id).toBeDefined();
        expect(savedOutfit.name).toBe('Summer Look');
        expect(savedOutfit.fav).toBe(true);
        expect(savedOutfit.outfitCategory.toString()).toBe(fakeCategoryId.toString());

        // Ensure every category field contains the fake clothing ID
        for (const category of CLOTHING_CATEGORIES) {
            expect(savedOutfit[category]).toBeDefined();
            expect(Array.isArray(savedOutfit[category])).toBe(true);
            expect(savedOutfit[category][0].toString()).toBe(fakeClothingId.toString());
        }
    });

    it('should assign empty arrays for unused categories', async () => {
        // Only required fields provided
        const outfit = new Outfit({
            name: 'Empty Look',
            outfitCategory: new Types.ObjectId(),
        });

        const saved = await outfit.save();

        // Check that all clothing categories exist as empty arrays
        for (const category of CLOTHING_CATEGORIES) {
            expect(saved[category]).toBeDefined();
            expect(Array.isArray(saved[category])).toBe(true);
        }
    });

    it('should fail validation if required fields are missing', async () => {
        const invalidOutfit = new Outfit({});

        let err;
        try {
            await invalidOutfit.save();
        } catch (error) {
            err = error;
        }

        // Expect validation errors for missing required fields
        expect(err).toBeDefined();
        expect(err).toHaveProperty('errors.name');
        expect(err).toHaveProperty('errors.outfitCategory');
    });

    it('should default "fav" to false if not provided', async () => {
        const outfit = new Outfit({
            name: 'Default Fav Outfit',
            outfitCategory: new Types.ObjectId(),
        });

        const saved = await outfit.save() as IOutfit;
        // "fav" should default to false
        expect(saved.fav).toBe(false);
    });

    it('should enforce unique constraint on name field', async () => {
        const data = {
            name: 'Streetwear',
            outfitCategory: new Types.ObjectId(),
        };

        const outfit1 = new Outfit(data);
        const outfit2 = new Outfit(data); // Duplicate name

        await outfit1.save();

        let err;
        try {
            await outfit2.save(); // Should fail due to unique constraint
        } catch (error) {
            err = error;
        }

        expect(err).toBeDefined();
        expect(err.message).toMatch(/duplicate key error/i);
    });
});
