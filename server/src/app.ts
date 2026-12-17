import express, { type Express, type Request, type Response } from "express";

const app: Express = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/health", (req: Request, res: Response) => {
    let lalu;
    const harsh = 123;
    return res.json({
        success: "true",
        message: "server running healthily",
        uptime: process.uptime(), // sends the duration from when the process is running...
    });
});

app.get("/:id", (req: Request, res: Response) => {
    const { id } = req.params as {
        id: string;
    };

    if (id == "harsh") console.log("boom");

    console.log(id);

    return res.json({
        success: true,
        message: `message received from ${id}!`,
    });
});

export default app;
