import { Page } from "@playwright/test";
import { HomePage } from "./HomePage";
import { RegistrationPage } from "./RegistrationPage";
import { LogingPage } from "./LoginPage"; 

 export  class POManager
 {
           private page:Page
           private homepage:HomePage
           private registerpage:RegistrationPage
           private loginpage:LogingPage

            constructor(page:Page)
            {
                 this.page=page
                 this.homepage=new HomePage(this.page)
                  this.registerpage=new RegistrationPage(this.page)
                  this.loginpage=new LogingPage(this.page)
            }

            getHomePage():HomePage
            {
                 return this.homepage
            }

            getRegistrationPage():RegistrationPage
            {
                  return this.registerpage
            }

            getLoginPage():LogingPage
            {
                  return this.loginpage
            }
 }