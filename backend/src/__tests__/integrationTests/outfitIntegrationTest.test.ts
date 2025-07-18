import request from 'supertest';
import app from '../../index';
import OutfitCategory from '../../model/OutfitCategory';
import Outfit from '../../model/Outfit';
import ClothingItem from '../../model/ClothingItem';
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from "mongoose";

/**
 * this tests the Mongoose functionality based on the outfit integration
 * it tests all CRUD out of the outfit endpoint on a Memory server as to not interfere with the actual Databse
 */

// Memory server setup and delete after use
let mongoServer: MongoMemoryServer;

beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    const uri = mongoServer.getUri();
    await mongoose.connect(uri);
});

afterEach(async () => {
    if (!mongoose.connection.db) {
        console.warn('Skipping cleanup: No database connection.');
        return;
    }
    const collections = await mongoose.connection.db.collections();
    for (const collection of collections) {
        await collection.deleteMany({});
    }
});

afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
});

//start of the tests, mocking all necessary items for testing
describe('Outfit CRUD', () => {
    let outfitCategoryId: string;
    let topId: string;
    let bottomId: string;

    beforeEach(async () => {
        // Create referenced outfit category
        const category = await new OutfitCategory({ name: 'Casual' }).save();
        outfitCategoryId = category._id.toString();

        // Create clothing items
        const topItem = await new ClothingItem({
            name: 'T-Shirt',
            category: 'top',
            color: 'white',
            size: 'M',
            imagePath: '../../db/init/images/dress_001.png',
            scannerId: '1234567891011' }).save();
        topId = topItem._id.toString();

        const bottomItem = await new ClothingItem({
            name: 'Jeans',
            category: 'bottom',
            color: 'blue',
            size: 'S',
            imagePath: '../../db/init/images/beret_001.png',
            scannerId: '1234567891013' }).save();
        bottomId = bottomItem._id.toString();
    });
    //actual create test
    it('should create a new outfit', async () => {
        const res = await request(app)
            .post('/api1/outfit/createOutfit')
            .send({
                name: 'Summer Fit',
                fav: false,
                outfitCategory: outfitCategoryId,
                top: [topId],
                bottom: [bottomId],
            });

        expect(res.status).toBe(201);
        expect(res.body.item.name).toBe('Summer Fit');
    });
    // An Error test for missing required Fields
    it ('should get an error 400', async () => {
        const res = await request(app)
            .post('/api1/outfit/createOutfit') // Make sure this matches your route
            .send({
                // Missing: name, outfitCategory, top, bottom
                fav: false,
            });

        expect(res.status).toBe(400);
        expect(res.body).toHaveProperty('error');
    })
    // checks for an invalid ObjectID
    it('should return 400 for invalid ObjectId in outfitCategory', async () => {
        const res = await request(app)
            .post('/api1/outfit/createOutfit')
            .send({
                name: 'Broken Fit',
                fav: false,
                outfitCategory: 'not-a-valid-id',
                top: ['1234'],
                bottom: ['5678'],
            });

        expect(res.status).toBe(400);
        expect(res.body).toHaveProperty('error');
    });
    // actual get test
    it('should get all outfits', async () => {
        const outfit = new Outfit({
            name: 'Test Fit',
            fav: true,
            outfitCategory: outfitCategoryId,
            top: [topId],
            bottom: [bottomId],});
        await outfit.save();

        const res = await request(app).get('/api1/outfit/getOutfits');

        expect(res.status).toBe(200);
        expect(res.body.length).toBeGreaterThan(0);
    });
    //actual update test
    it('should update an outfit', async () => {
        const outfit = await new Outfit({
            name: 'Old Fit',
            fav: true,
            outfitCategory: outfitCategoryId,
            top: [topId],
            bottom: [bottomId],
        }).save();

        const res = await request(app)
            .patch(`/api1/outfit/${outfit._id}`)
            .send({ name: 'New Fit' });

        expect(res.status).toBe(200);
        expect(res.body.updatedOutfit.name).toBe('New Fit');
    });
    //actual delete test
    it('should delete an outfit', async () => {
        const outfit = await new Outfit({
            name: 'To Delete',
            fav: false,
            outfitCategory: outfitCategoryId,
            top: [topId],
            bottom: [bottomId], }).save();

        const res = await request(app).delete(`/api1/outfit/${outfit._id}`);

        expect(res.status).toBe(200);
        expect(res.body.message).toMatch(/deleted successfully/);
    });
});
