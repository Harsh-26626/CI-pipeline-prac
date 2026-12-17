import express, { type Express, type Request, type Response } from "express";

const app: Express = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/health", (_req: Request, res: Response) => {
    const harsh = 1234;
    return res.json({
        success: "true",
        message: `server running healthily ${harsh}`,
        uptime: process.uptime(), // sends the duration from when the process is running...
    });
});

app.get("/namashkaram", (req: Request, res: Response) => {
    const name =
        typeof req.query.name === "string" ? req.query.name.trim() : "";
    const ageQuery =
        typeof req.query.age === "string" ? req.query.age.trim() : "";
    const age = ageQuery ? Number(ageQuery) : NaN;
    const role =
        typeof req.query.role === "string" ? req.query.role.trim() : "";
    const hasAge = Number.isFinite(age);

    const missing = [!name && "name", !hasAge && "age", !role && "role"].filter(
        Boolean
    );
    const status = missing.length
        ? `${missing.join(" & ")} missing`
        : "Includes all details";
    const ageMessage = hasAge ? `you're ${age} years old` : "";
    const roleMessage = role
        ? `  Happy to know that you work as a ${role}!`
        : "";

    return res.json({
        success: true,
        status,
        message: `Hello, ${name || "Guest"}! ${ageMessage}:)${roleMessage}`,
    });
});

app.get("/:id", (req: Request, res: Response) => {
    const { id } = req.params as {
        id: string;
    };

    if (id === "harsh") console.log("boom");

    console.log(id);

    return res.json({ success: true, message: `message received from ${id}!` });
});

export default app;
