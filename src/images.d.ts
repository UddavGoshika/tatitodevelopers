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

declare module "*.module.css" {
    const classes: { [key: string]: string };
    export default classes;
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}

interface ImportMetaEnv {
    readonly VITE_ADMIN_API_URL: string;
    // more env variables...
}
