import {Link, useLocation} from "react-router-dom";
import "./Breadcrumbs.css"

const BreadcrumbMap: Record<string, { label: string; parent?: string }> = {
    "/MyWardrobe": {label: "My Wardrobe"},
    "/MyOutfits": {label: "My Outfits", parent: "/MyWardrobe"},
    "/MyClothes": {label: "My Clothes", parent: "/MyWardrobe"},
    "/AddClothes": {label: "Add Clothes"},
    "/Contact": {label: "Contact"},
    "/Login": {label: "Login"},
    "/Register": {label: "Register"},
    "/Privacy": {label: "Privacy"},
    "/CreateOutfit": {label: "Create Outfits"},
    "/CreateOutfitCategory" : {label: "Create Category"}
};

const Breadcrumbs = () => {
    const location = useLocation();
    const currentPath = location.pathname;

    // Home no Breadcrumb
    if (currentPath === "/Home") return null;

    const breadcrumbItems = [];

    let path = currentPath;
    while (path) {
        const crumb = BreadcrumbMap[path];
        if (!crumb) break;
        breadcrumbItems.unshift({path, label: crumb.label});
        path = crumb.parent || ""; // if no Parent -> done
    }

    return (
        <nav className="navigation-style">
            <Link className="underline-link" to="/Home">Home</Link>
            {breadcrumbItems.map((item, index) => (
                <span key={item.path}>
          {" > "}
                    {index === breadcrumbItems.length - 1 ? (
                        <span>{item.label}</span>
                    ) : (
                        <Link className="underline-link" to={item.path}>{item.label}</Link>
                    )}
        </span>
            ))}
        </nav>
    );
};

export default Breadcrumbs;
