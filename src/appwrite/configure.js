import config from "../config/config";
import {Client,ID,Databases,Storage,Query, Permission, Role} from "appwrite";

export class Services{
    client = new Client();
    databases;
    bucket;

    constructor(){
        this.client
        .setEndpoint(config.appwriteEndpointUrl)  // endpoint where the server is running 
        .setProject(config.appwriteProject);
        this.databases = new Databases(this.client); // will use that project only 
        this.bucket = new Storage(this.client);
    }

    async createPost({title,content,slug,featuredImage,status,userId}){
         try{
               return await this.databases.createDocument(
                config.appwriteDatabase,
                config.appwriteCollection,
                slug,  // use as collection id unique
                {
                    title,
                    content,
                    featuredImage,
                    status,
                    userId
                }
               )
         }catch(error){
            console.log("Appwrite service :: createPost :: error",error)
         }
    }

    // will update base on the uniquesness
    // It updates an existing post in the database using the given slug as the document id.
    async updatePost(slug,{title,content,featuredImage,status}){
        try{
            return await this.databases.updateDocument(
                config.appwriteDatabase,
                config.appwriteCollection,
                slug,
                 {
                    title,
                    content,
                    featuredImage,
                    status,
                }
            )
        }catch(error){
            console.log("Appwrite service :: updatePost :: error",error)
        }
    }

   // This function deletes a document (post) from the database using its slug as the id, and returns true on success or false on failure.
    async deletePost(slug){
       try{
         await this.databases.deleteDocument(
            config.appwriteDatabase,
            config.appwriteCollection,
            slug
        )
     return true  // if success
       }catch(error){
          console.log("Appwrite serive :: deletePost :: error", error);
          return false // if error
       }
    }

    //It fetches one post from the database using the slug (document id).
    async getPost(slug){
        try{
          return await this.databases.getDocument(
            config.appwriteDatabase,
            config.appwriteCollection,
            slug
          )
        }catch(error){
             console.log("Appwrite serive :: getPost :: error", error);
          return false
        }
    }

    // will fetch the multiple rows 
    async getPosts(queries = [Query.equal("status","active")]){
       // Declares a function that accepts an optional queries array.
       // By default, it filters posts where status = "active".
        try{
            return await this.databases.listDocuments(
            config.appwriteDatabase,
            config.appwriteCollection,
            queries,
            )

        }catch(error){
            console.log("Appwrite serive :: getPosts :: error", error)
            return false
        }
    }


    // file upload services will upload the files 
    // Storage services (Image)


    // This function uploads a given file to an Appwrite storage bucket with a unique ID and returns its metadata on success.
   async uploadFile(file, userId) {
    try {
        return await this.bucket.createFile(
            config.appwriteBucket,
            ID.unique(),
            file,
            [
                Permission.read(Role.any()),   // ✅ anyone can view
                Permission.write(Role.user(userId)) // optional: only owner can delete/update
            ]
        );
    } catch (error) {
        console.log("Appwrite service :: uploadFile :: error", error);
        return false;
    }
   }
   // will parmanently delete the file using the fileId
    async deleteFile(fileId){
        try{
            await this.bucket.deleteFile(
                config.appwriteBucket,
                fileId  // will delete the file based on the fileId 
            )

        }catch(error){
            console.log("Appwrite serive :: deleteFile :: error", error);
            return false
        }
    }


//     Takes fileId.
// Calls this.bucket.getFilePreview(config.appwriteBucket, fileId).
// This generates a preview URL (often used for images, thumbnails, or documents).
// You can use this URL in <img src="..."/> or anywhere else to display the file directly.
// No try/catch here since it usually just constructs a URL (not an async operation).
//  In short: returns a preview link for a stored file so you can display it in your app.
    

// will display the img 
        getFilePreview(fileId){
            return this.bucket.getFileView(
                config.appwriteBucket,
                fileId
            )
        }
}

const service = new Services();
export default service;