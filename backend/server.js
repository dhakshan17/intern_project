const app = require("./app");
const userRoutes = require("./routes/userRoutes");

const PORT = process.env.PORT || 3001;

app.use("/api", userRoutes);

app.listen(PORT, () => {
    console.log(`Server Running On Port ${PORT}`);
});