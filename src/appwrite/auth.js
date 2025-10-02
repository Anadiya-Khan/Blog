// login part 
import config from "../config/config";
import {Client,Account,ID} from "appwrite"; // appwite client tools 
//Client = class projectId and endpoit
// Account = for user login and signup
// id = unique Id

export class AuthService{
    client = new Client();  // created an object 
    // this will tell which project you want to connect
    account; // will store the Account object
  // auto run the code 
    constructor(){
      this.client
         .setEndpoint(config. appwriteEndpointUrl)  // endpoint where the server is running 
         .setProject(config.appwriteProject)
      this.account = new Account(this.client);   // account will knows how to talk to login / signup 
    }
 
    // use for creating an account 
    async createAccount({ email, password, name }) {
    try {
      const userAccount = await this.account.create(
        ID.unique(),
        email,
        password,
        name
      );
      if (userAccount) {
        // auto login after signup
        return this.login({ email, password });
      }
      return userAccount;
    } catch (error) {
      console.error("Appwrite service :: createAccount :: error", error);
      throw error;
    }
  }

    async login({email,password}){
        try{ // createEmailSession
        return await this.account.createEmailPasswordSession(email,password);  // check if the email and password are correct
        }catch(error){
            console.log(error)
            throw error
        }
    }

    async getCurrentUser(){
        try{ // get the login user data 
         return await this.account.get();  // where ever we will call this function this will return the current user data 
        }catch(error){
            // return null
            console.log("Appwrite Service :: error",error)
        }
    }

    async logout(){
        try{ // will ogout the user all sessions 
       return await this.account.deleteSessions();
        }catch(error){
            console.log("Appwrite service :: Logout :: error",error)
        }
    }

}
// created object
const authService = new AuthService();

export default authService;