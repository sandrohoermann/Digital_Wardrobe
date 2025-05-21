
import "./Home.css";

//needs to be wre written with if and else
const Home = () => {
    //Todo: create outfit box, connect to backend and link recent worn outfits here
    {/*const [recentOutfits, setRecentOutfits] = useState<any[]>([]); // store recent outfits

     useEffect(() => {
    // Later, fetch recent outfits from backend here
    // Example:
    // fetch('/api/outfits/recent')
    //   .then(res => res.json())
    //   .then(data => setRecentOutfits(data));

    // For now, keep it empty or use test data
    setRecentOutfits([]);
  }, []);*/}

    return (
        <>
            <div className="recent-worn-outfits">
                <div className="recent-worn-headline">
                <h1>Recent worn outfits</h1>
                    {/*recentOutfits.length > 0 ? (
                // Placeholder for the Outfits component*/}
                </div>
                <div className="recent-worn-outfit-components">
                    {/* <Outfits outfits={recentOutfits} /> */}
                    <p></p>
                </div>
            ) : (
                <div className="recent-worn-not-created-yet">
                <p>No created outfits yet.</p>
                </div>
            )
            </div>
            <div className="my-wardrobe">
                <div className="my-wardrobe-headline">
                    <h1>My Wardrobe</h1>
                </div>
                <div className="my-wardrobe-content">
                    {/*<ClothesBox/>*/}
                </div>
            </div>
        </>
    )
};

export default Home;
