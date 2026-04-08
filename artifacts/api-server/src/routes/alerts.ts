import { Router, type IRouter } from "express";
import { GetAlertsResponse } from "@workspace/api-zod";

const router: IRouter = Router();

// Dummy alerts data
// AI integration point: Replace with real-time alerts from monitoring systems and ML anomaly detection
const alertsData = [
  {
    id: "1",
    type: "error" as const,
    title: "High Defect Rate Detected",
    message: "Batch BATCH-2024-005 exceeded the maximum defect threshold of 10%. Current rate: 14.35%.",
    timestamp: new Date(Date.now() - 3600000 * 2).toISOString(),
    read: false,
  },
  {
    id: "2",
    type: "warning" as const,
    title: "Machine Calibration Required",
    message: "Inspection camera on Line 2 has not been calibrated in 30 days. Accuracy may be degraded.",
    timestamp: new Date(Date.now() - 3600000 * 5).toISOString(),
    read: false,
  },
  {
    id: "3",
    type: "warning" as const,
    title: "Surface Scratch Spike",
    message: "Surface scratch defects increased by 35% in the last 4 hours. Review handling procedures on Line 3.",
    timestamp: new Date(Date.now() - 3600000 * 6).toISOString(),
    read: false,
  },
  {
    id: "4",
    type: "info" as const,
    title: "New Batch Started",
    message: "Batch BATCH-2024-004 with 1000 items has been queued for inspection.",
    timestamp: new Date(Date.now() - 3600000 * 8).toISOString(),
    read: true,
  },
  {
    id: "5",
    type: "warning" as const,
    title: "Temperature Variance Detected",
    message: "Coating furnace temperature variance exceeded ±2°C tolerance. Potential color deviation risk.",
    timestamp: new Date(Date.now() - 86400000).toISOString(),
    read: false,
  },
  {
    id: "6",
    type: "success" as const,
    title: "Batch Completed Successfully",
    message: "Batch BATCH-2024-002 completed with 98.13% pass rate. All items processed.",
    timestamp: new Date(Date.now() - 86400000 * 2).toISOString(),
    read: true,
  },
  {
    id: "7",
    type: "error" as const,
    title: "Sensor Malfunction",
    message: "Dimensional measurement sensor DS-07 reported invalid readings. Maintenance team notified.",
    timestamp: new Date(Date.now() - 86400000 * 3).toISOString(),
    read: false,
  },
];

// GET /alerts - Returns list of system alerts and notifications
router.get("/alerts", (req, res) => {
  const unreadCount = alertsData.filter((a) => !a.read).length;

  const data = GetAlertsResponse.parse({
    alerts: alertsData,
    unreadCount,
  });

  res.json(data);
});

export default router;
