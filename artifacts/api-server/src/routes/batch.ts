import { Router, type IRouter } from "express";
import { GetBatchesResponse, CreateBatchBody } from "@workspace/api-zod";

const router: IRouter = Router();

// In-memory store for batches (placeholder until DB integration)
// AI integration point: Replace with real DB queries to persistent storage
const batches = [
  {
    id: "1",
    batchId: "BATCH-2024-001",
    numberOfItems: 500,
    status: "completed",
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    defects: 8,
    passRate: 98.4,
  },
  {
    id: "2",
    batchId: "BATCH-2024-002",
    numberOfItems: 750,
    status: "completed",
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    defects: 14,
    passRate: 98.13,
  },
  {
    id: "3",
    batchId: "BATCH-2024-003",
    numberOfItems: 300,
    status: "processing",
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    defects: 3,
    passRate: 99.0,
  },
  {
    id: "4",
    batchId: "BATCH-2024-004",
    numberOfItems: 1000,
    status: "pending",
    createdAt: new Date().toISOString(),
    defects: 0,
    passRate: 100.0,
  },
  {
    id: "5",
    batchId: "BATCH-2024-005",
    numberOfItems: 425,
    status: "failed",
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    defects: 61,
    passRate: 85.65,
  },
];

// GET /batch - Returns list of all production batches
router.get("/batch", (req, res) => {
  const data = GetBatchesResponse.parse({
    batches,
    total: batches.length,
  });
  res.json(data);
});

// POST /batch - Creates a new production batch
// AI integration point: Trigger automated quality inspection on new batch creation
router.post("/batch", (req, res) => {
  const body = CreateBatchBody.parse(req.body);

  const newBatch = {
    id: String(batches.length + 1),
    batchId: `BATCH-2024-${String(batches.length + 1).padStart(3, "0")}`,
    numberOfItems: body.numberOfItems,
    status: "pending" as const,
    createdAt: new Date().toISOString(),
    defects: 0,
    passRate: 100.0,
  };

  batches.push(newBatch);
  req.log.info({ batchId: newBatch.batchId }, "New batch created");

  res.status(201).json(newBatch);
});

export default router;
