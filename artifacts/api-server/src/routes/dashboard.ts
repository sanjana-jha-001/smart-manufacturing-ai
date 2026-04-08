import { Router, type IRouter } from "express";
import {
  GetDashboardStatsResponse,
  GetDashboardChartDataResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

// GET /dashboard - Returns dummy statistics for the dashboard
// AI integration point: Replace dummy data with real DB queries and ML model metrics
router.get("/dashboard", (req, res) => {
  const data = GetDashboardStatsResponse.parse({
    totalProducts: 12847,
    defects: 234,
    batches: 89,
    alerts: 7,
    defectRate: 1.82,
    passRate: 98.18,
  });
  res.json(data);
});

// GET /dashboard/chart-data - Returns time-series data for dashboard charts
// AI integration point: Replace with real aggregated data from DB and analytics engine
router.get("/dashboard/chart-data", (req, res) => {
  const data = GetDashboardChartDataResponse.parse({
    weekly: [
      { label: "Mon", passed: 1820, defects: 34 },
      { label: "Tue", passed: 1940, defects: 28 },
      { label: "Wed", passed: 1750, defects: 45 },
      { label: "Thu", passed: 2010, defects: 19 },
      { label: "Fri", passed: 1890, defects: 38 },
      { label: "Sat", passed: 1650, defects: 42 },
      { label: "Sun", passed: 980, defects: 18 },
    ],
    defectsByType: [
      { name: "Surface Scratch", count: 87 },
      { name: "Dimensional Error", count: 54 },
      { name: "Color Deviation", count: 43 },
      { name: "Missing Component", count: 31 },
      { name: "Weld Defect", count: 19 },
    ],
  });
  res.json(data);
});

export default router;
