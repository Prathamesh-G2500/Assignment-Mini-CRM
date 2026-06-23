const router = require("express").Router();

const protect = require("../middleware/authMiddleware");

const {
  createOpportunity,
  getAllOpportunities,
  getOpportunity,
  updateOpportunity,
  deleteOpportunity
} = require("../controllers/opportunityController");

router.use(protect);

router.post("/", createOpportunity);
router.get("/", getAllOpportunities);
router.get("/:id", getOpportunity);
router.put("/:id", updateOpportunity);
router.delete("/:id", deleteOpportunity);

module.exports = router;