import { BadRequestError } from "../exceptions/badRequestError";
import logger from "../logger/logger";
import OutfitCategory, {IOutfitCategory} from "../model/OutfitCategory";

export const createOutfitCategoryWithFactory = async (data: Partial<IOutfitCategory>) => {

    //Add default value for date
    const itemData = {
        dateCreated: data.dateCreated ?? Date.now(),
        ...data,
    }

    //Check required field
    if(!itemData.name!){
        logger.error("Request is missing required field 'name'");
        throw new BadRequestError("Missing required fields");
    }

    //save new category to database
    const newItem = new OutfitCategory(itemData);
    await newItem.save();
    logger.info(`New OutfitCategory ${newItem.name} succesfully created`)

    return newItem;
}