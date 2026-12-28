const express = require("express");
const cors = require("cors");
const { connectDb, isDbConnected } = require("./db/mongodb");
const { ensureSeedData } = require("./data/seed");
const routesrs = require("./routes/servicereqStatus.route");
const routers = require("./routes/servicedept.route");
const serdeptperson = require("./routes/serviceDeptPerson.route");
const serviceType = require("./routes/serviceType.route");
const serviceReqType = require("./routes/serviceReqType");
const serReqTypeWise = require("./routes/serviceReqTypeWisePerson.route");
const servicereq = require("./routes/servicereq.route");
const serviceReqReply = require("./routes/serviceReqReply.route");
const fdata = require("./routes/fdata.route");
const masterRoute = require("./routes/master.route");

const app = express();
const PORT = process.env.PORT || 5000;

const allowedOrigins = (process.env.CORS_ORIGIN || "")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins.length > 0 ? allowedOrigins : true,
    credentials: true,
  })
);
app.use(express.json({ limit: "1mb" }));

let initPromise = null;
async function initializeApp() {
  if (!initPromise) {
    initPromise = (async () => {
      await connectDb();
      await ensureSeedData();
    })();
  }
  return initPromise;
}

initializeApp().catch((err) => console.error("Init error:", err));

app.use(async (req, res, next) => {
  await initializeApp();
  next();
});

app.get("/", (req, res) => {
  res.json({
    ok: true,
    service: "Service Request Management System API",
    version: "1.0.0",
    storageMode: isDbConnected() ? "mongodb" : "local-json",
    endpoints: {
      health: "/health",
      auth: "/serviceReqTypeWisePerson/login | /register | /me",
      requests: "/req/getdata | /req/fdata | /req/status/:id",
      masters: "/masters/:type",
    },
  });
});

app.get("/health", (req, res) => {
  res.json({
    ok: true,
    port: Number(PORT),
    dbConnected: isDbConnected(),
    storageMode: isDbConnected() ? "mongodb" : "local-json",
    timestamp: new Date().toISOString(),
  });
});

app.use("/servicereqStatus", routesrs);
app.use("/servicereqdept", routers);
app.use("/servicereqdeptPerson", serdeptperson);
app.use("/serviceType", serviceType);
app.use("/serviceReqType", serviceReqType);
app.use("/serviceReqTypeWisePerson", serReqTypeWise);
app.use("/serviceRequest", servicereq);
app.use("/serviceRequestReply", serviceReqReply);
app.use("/req", fdata);
app.use("/masters", masterRoute);

app.use((req, res) => {
  res.status(404).json({
    error: true,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

app.use((err, req, res, next) => {
  if (err && err.type === "entity.parse.failed") {
    return res
      .status(400)
      .json({ error: true, message: "Invalid JSON payload." });
  }
  console.error("Unhandled server error:", err);
  res.status(500).json({ error: true, message: "Internal server error." });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Service Request API listening on port ${PORT}`);
  });
}

module.exports = app;
