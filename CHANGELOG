# Changelog 

All notable changes to this project will be documented in this file.


## [Unreleased] Finished product

### Added

##### Backend
- Unit tests for model (Outfit, User) and controller (ClothingItem, Auth)
- CI/CD pipeline
- Integrationtests (ClothingItem, Outfit)
- Improved comments

##### Frontend
- Improved comments

### Changed
- Renamed ClothingItem title to name



## [1.0.0] MVP  is functional - 10.07.25

### Added

##### Backend
- Unit tests for model (ClothingItem, OutfitCategory) and controller (Outfit, OutfitCategory)

##### Frontend
- MyOutifts page connected to backend
- OutfitCategory creation possible

### Fixed
- Removed double statement from index.ts (backend)

### Changed
- Moved interfaces in frontend out of api folder into own interfaces folder

### Removed
- Recent outfits from homepage

 
## [0.2.0] Frontend and Backend Connected - 29.06.2025


### Added

##### Backend
- Functional login
- Multer implementation completed (updateClothingItem endpoint)
- Made images available to frontend
- Validation of ObjectIds in endpoints where it is needed

##### Frontend
- All endpoints for connection to backend
- Functional AddClothes page
- Functional MyWardrobe page (Clothes part)
- Functional CreateOutfit page
- Functional Login page
- ClothingItems displayed on homescreen
- Breadcrumbs at the top of pages
- Images embedded into Clothesbox correctly
- AddClothes page connected to scanner, clothes updated on scan

### Fixed

- Backend container stopping because of missing return statement
- CORS access-control problem

### Changed

- Paths for images in ClothingItem so they can be accessed by frontend
- Paths in frontend routing (React-Router-Dom)
- Name of database in MongoDB from "test" to "myWardrobe"
- Added ScannerId to ClothingItems
- Less repetition in seed script (DRY)
- Moves clothingCategories to shared folder


### Removed
- AddClothes button in frontend, window only pops up when item is being scanned



## [0.1.0] Hardware and Software Connected - 06.06.2025

### Added

##### Backend 
- ClothingItem, Outfit, ClothingCategory, User Mongoose Documents
- CRUD Endpoints for ClothingItem, Outfit, ClothingCategory
- Logging Framework
- WebSocketServer for connection with RaspberryPi and client
- Mock-Scanner for testing
- Test Data for Outfit, ClothingItem, Outfitcategory
- Multer implementation for ClothingItem images
- First (uncomplete) login implementation
- Documentation for Endpoints (Swagger)

##### Frontend
- Stylesheets
- Navbar
- Header and Footer
- Basic ClothesBox structure for displaying ClothingItems
- Routing structure created 
- First endpoints to backend (ClothingItem)