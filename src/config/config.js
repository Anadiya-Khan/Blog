const config = {
    appwriteEndpointUrl : String(import.meta.env.VITE_APPWRITE_URL),
    appwriteProject : String(import.meta.env.VITE_APPWRITE_PROJECT_ID),
    appwriteDatabase : String(import.meta.env.VITE_APPWRITE_DATABASE_ID),
    appwriteCollection : String(import.meta.env.VITE_APPWRITE_COLLECTION_ID),
    appwriteBucket : String(import.meta.env.VITE_APPWRITE_BUCKET_ID),
}

export default config


// like in env everything should be in the string format not in number speacially the urls so we use this 