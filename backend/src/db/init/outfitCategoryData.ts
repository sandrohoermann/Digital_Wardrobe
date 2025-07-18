/**
 * @file
 * Contains seed data for the OutfitCategory collection.
 * Each object represents an outfit category with a unique ObjectId, name, description, and creation date.
 * Used for populating the database with initial outfit categories.
 */

import { Types } from "mongoose";

export const outfitCategorySeedData = [
    {
        _id: new Types.ObjectId("6831daaf0555f95357cc68a4"),
        name: 'Casual',
        description: 'Comfortable for daily wear.',
        dateCreated: new Date('2023-11-01'),
      },
      {
        _id: new Types.ObjectId("6831daaf0555f95357cc68a7"),
        name: 'Business',
        description: 'Formal outfits for meeting and office.',
        dateCreated: new Date('2023-12-15'),
      },
      {
        _id: new Types.ObjectId("6831daaf0555f95357cc68aa"),
        name: 'Sport',
        description: 'Practical for working out.',
        dateCreated: new Date('2024-01-10'),
      },
      {
        _id: new Types.ObjectId("6831daaf0555f95357cc68ad"),
        name: 'Party',
        description: 'Stylish for shining at parties.',
        dateCreated: new Date('2024-02-20'),
      },
      {
        _id: new Types.ObjectId("6831daaf0555f95357cc68b0"),
        name: 'Winter',
        description: 'Warm outfits for cold days.',
        dateCreated: new Date('2023-10-01'),
      },
      {
        _id: new Types.ObjectId("6831daaf0555f95357cc68b3"),
        name: 'Summer',
        description: 'Breathable outfits for hot days.',
        dateCreated: new Date('2024-06-01'),
      },
]
