import express, { type Express } from "express";
import cors from "cors";
import pinoHttp from "pino-http";
import path from "path";
import router from "./routes";
import { logger } from "./lib/logger";

const app: Express = express();

app.use(
  pinoHttp({
    logger,
    serializers: {
      req(req) {
        return {
          id: req.id,
          method: req.method,
          url: req.url?.split("?")[0],
        };
      },
      res(res) {
        return {
          statusCode: res.statusCode,
        };
      },
    },
  }),
);
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", router);

// Serve the static HTML/CSS/JS website from the site/ folder at the root path
// process.cwd() is the artifact directory; go up two levels to the workspace root
const siteDir = path.join(process.cwd(), "../../site");
app.use(express.static(siteDir));

// Fallback: serve index.html for any unmatched route so direct URL access works
app.use((_req, res) => {
  res.sendFile(path.join(siteDir, "index.html"));
});

export default app;
