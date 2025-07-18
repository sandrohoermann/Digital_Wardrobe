import {useEffect, useState} from "react";
import {getClothingItems} from "../../api/ClothingItemApi.tsx";
import {useWardrobeLiveUpdate} from "../../custom_hooks/wardrobeLiveUpdate.tsx";
import ClothesBox from "../../components/ClothesBox/ClothesBox.tsx";
import "./MyClothes.css";
import {IClothingItem} from "../../interfaces/ClothingItemInterface.tsx";

/**
 * MyClothes.tsx
 *
 * A page that displays all clothing items from the wardrobe.
 * - Supports filtering items by category
 * - Uses live wardrobe updates
 */
const MyClothes = () => {

    const [items, setItems] = useState<IClothingItem[]>([]);
    const [selectedCategory, setSelectedCategory] = useState<string>("All");
    // Extract unique categories from clothing items
    const categories = Array.from(new Set(items.map(item => item.category)));
    // Listen to live wardrobe updates
    useWardrobeLiveUpdate(setItems);

    // Load all clothing items when component mounts
    useEffect(() => {
        async function loadItems() {
            try {
                getClothingItems()
                    .then((fetchedItems) => {
                        setItems(fetchedItems);
                    })
            } catch (err) {
                console.error(err);
            }
        }

        loadItems();
    }, []);

    return(
        <div>
            <h1>My Clothes </h1>
            <div className="outline-box">
                {/* Filter dropdown */}
                <div className="filter-controls">
                    <label htmlFor="categoryFilter">Filter by category:</label>
                    <select
                        id="categoryFilter"
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                    >
                        <option value="All">All</option>
                        {categories.map((cat) => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                </div>

                {/* Filtered list of clothing items */}
                <div className="all-my-clothing-items">
                    {items
                        .filter(item =>
                            selectedCategory === "All" || item.category === selectedCategory
                        )
                        .map((item) => (
                            <ClothesBox key={item._id} {...item}/>
                        ))}
                </div>
            </div>
            <br/>
        </div>
    )
};
export default MyClothes;