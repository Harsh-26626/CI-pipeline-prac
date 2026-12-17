import "dotenv/config";
import app from "./app.js";

const PORT: number = Number(process.env.PORT) || 3000;

app.listen(PORT, (e: Error | undefined) => {
    if (e) {
        console.log(`Error while starting application: ${e.name}`);
        process.exit(1);
    }

    console.log(`Server running on port ${PORT}`);
});
