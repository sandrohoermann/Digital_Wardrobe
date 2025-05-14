import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import MyWardrobe from './pages/MyWardrobe';
import NoPage from './pages/NoPage';

//TODO: no routing in index.tsx but here in App.tsx - need to be changed - so far its not working like this
/*export default function App() {
    }    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Layout>}>
                    <Route index element={<Home />} />
                    <Route path="myWardrobe" element={<MyWardrobe />} />
                    <Route path="*" element={<NoPage />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
};*/
