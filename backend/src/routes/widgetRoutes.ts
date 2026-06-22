import { Router } from "express";
import { MockDataFactory } from "../mock-engine/mockDataFactory.js";

const router = Router();

router.get("/:type", (req, res) => {
  const { type } = req.params;

  const data = MockDataFactory.generate(type);

  res.json(data);
});

export default router;