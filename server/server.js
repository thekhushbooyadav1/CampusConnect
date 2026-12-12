const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");
const app = express();
const opportunityRoutes = require("./routes/opportunityRoutes");
const authRoutes = require("./routes/authRoutes");
const applicationRoutes = require("./routes/applicationRoutes");
const savedOpportunityRoutes = require("./routes/savedOpportunityRoutes");
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/opportunities", opportunityRoutes); 
app.use("/api/applications", applicationRoutes);
app.use("/api/saved-opportunities", savedOpportunityRoutes);
app.get("/", (req, res) => {
    res.send("CampusConnect API is running!");
});


const PORT = process.env.PORT || 5000;
      const startServer=async()=>{
        await connectDB();
        app.listen(PORT,()=>{
            console.log(`server running on port${PORT}`);

        });
    
    

};
startServer();