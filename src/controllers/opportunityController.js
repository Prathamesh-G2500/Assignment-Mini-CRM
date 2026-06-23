const Opportunity = require("../models/Opportunity");

exports.createOpportunity = async (req, res) => {
  try {
    const opportunity =
      await Opportunity.create({
        ...req.body,
        owner: req.user.id
      });

    res.status(201).json(opportunity);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

exports.getAllOpportunities = async (req, res) => {
  const data = await Opportunity.find()
    .populate("owner", "name email")
    .sort({ createdAt: -1 });

  res.json(data);
};

exports.getOpportunity = async (req, res) => {
  const opportunity =
    await Opportunity.findById(req.params.id)
      .populate("owner", "name");

  res.json(opportunity);
};

exports.updateOpportunity = async (req, res) => {
  const opportunity =
    await Opportunity.findById(req.params.id);

  if (!opportunity)
    return res.status(404).json({
      message: "Not Found"
    });

  if (
    opportunity.owner.toString() !== req.user.id
  ) {
    return res.status(403).json({
      message: "Unauthorized"
    });
  }

  const updated =
    await Opportunity.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

  res.json(updated);
};

exports.deleteOpportunity = async (req, res) => {
  const opportunity =
    await Opportunity.findById(req.params.id);

  if (!opportunity)
    return res.status(404).json({
      message: "Not Found"
    });

  if (
    opportunity.owner.toString() !== req.user.id
  ) {
    return res.status(403).json({
      message: "Unauthorized"
    });
  }

  await opportunity.deleteOne();

  res.json({
    message: "Deleted Successfully"
  });
};