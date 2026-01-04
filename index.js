import express from "express";
import axios from "axios";

const app=express();
const port=3000;
app.use(express.static("public"));
app.set("view engine", "ejs");
app.get("/",(req,res)=>{
    res.render("index.ejs",{recipe:null,error:null});
});
app.post("/get-cocktail",async(req,res)=>{
    try{
        const response=await axios.get("https://www.thecocktaildb.com/api/json/v1/1/random.php");
        const drinkData =response.data.drinks[0];
        console.log(drinkData.strDrink);
        res.render("index.ejs",{recipe:drinkData,error:null});
    }catch(error){
        console.error("Error fetching cocktail:", error.message);
        res.render("index.ejs",{recipe:null,error:"Could not fetch a drink. Try again!"});
    }
});
app.listen(port,()=>{
    console.log(`Server running on port ${port}.`);
});