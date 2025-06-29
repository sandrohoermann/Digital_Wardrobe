/**
 * Declare modules for vscode because it does not recognize css imports 
 */

declare module "*.css";

declare module "*.png" {
    const value: string;
    export default value;
}
declare module "*.jpg" {
    const value: string;
    export default value;
}

declare module "*.svg" {
    const value: string;
    export default value;
}
