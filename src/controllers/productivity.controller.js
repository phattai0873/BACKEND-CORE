const { Productivity, Organization } = require('../models');
const { Op } = require('sequelize');

exports.create = async (req, res) => {
  try {
    const {
      organizationId,
      period,
      periodType,
      revenue,
      intermediateCost,
      laborHours,
      laborCost,
      capitalCost,
      sectorIndicators
    } = req.body;

    // Calculate indicators (triggers will auto-calculate in DB)
    const va = revenue - intermediateCost;
    const laborProductivity = va / laborHours;
    const tfp = va / (laborCost + capitalCost);

    const productivity = await Productivity.create({
      organizationId,
      period,
      periodType,
      revenue,
      intermediateCost,
      laborHours,
      laborCost,
      capitalCost,
      va,
      laborProductivity,
      tfp,
      sectorIndicators,
      calculatedBy: req.user.id
    });

    res.status(201).json({
      success: true,
      message: 'Tạo chỉ số năng suất thành công',
      data: productivity
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Lỗi tạo productivity',
      error: error.message
    });
  }
};

exports.getAll = async (req, res) => {
  try {
    const { organizationId, periodType, startPeriod, endPeriod } = req.query;
    const where = {};

    if (organizationId) where.organizationId = organizationId;
    if (periodType) where.periodType = periodType;
    if (startPeriod && endPeriod) {
      where.period = { [Op.between]: [startPeriod, endPeriod] };
    }

    // Filter by organization for non-admin users
    if (!['admin', 'provincial_manager'].includes(req.user.role)) {
      where.organizationId = req.user.organizationId;
    }

    const productivityList = await Productivity.findAll({
      where,
      include: [
        { model: Organization, as: 'organization', attributes: ['id', 'name', 'sector'] }
      ],
      order: [['period', 'DESC']]
    });

    res.json({
      success: true,
      data: productivityList,
      count: productivityList.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Lỗi lấy danh sách productivity',
      error: error.message
    });
  }
};

exports.getById = async (req, res) => {
  try {
    const { id } = req.params;

    const productivity = await Productivity.findByPk(id, {
      include: [
        { model: Organization, as: 'organization' }
      ]
    });

    if (!productivity) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy productivity'
      });
    }

    // Check permission
    if (!['admin', 'provincial_manager'].includes(req.user.role) &&
        productivity.organizationId !== req.user.organizationId) {
      return res.status(403).json({
        success: false,
        message: 'Không có quyền truy cập'
      });
    }

    res.json({
      success: true,
      data: productivity
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Lỗi lấy productivity',
      error: error.message
    });
  }
};

exports.getTrends = async (req, res) => {
  try {
    const { organizationId } = req.params;
    const { limit = 12 } = req.query;

    const trends = await Productivity.findAll({
      where: { organizationId },
      order: [['period', 'ASC']],
      limit: parseInt(limit)
    });

    // Calculate trends
    const data = {
      periods: trends.map(p => p.period),
      va: trends.map(p => parseFloat(p.va)),
      laborProductivity: trends.map(p => parseFloat(p.laborProductivity)),
      tfp: trends.map(p => parseFloat(p.tfp)),
      growthRate: trends.map(p => parseFloat(p.growthRate) || 0)
    };

    res.json({
      success: true,
      data
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Lỗi lấy trends',
      error: error.message
    });
  }
};

exports.compare = async (req, res) => {
  try {
    const { organizationIds, period } = req.body;

    const comparisons = await Productivity.findAll({
      where: {
        organizationId: organizationIds,
        period
      },
      include: [
        { model: Organization, as: 'organization', attributes: ['id', 'name', 'sector'] }
      ]
    });

    res.json({
      success: true,
      data: comparisons
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Lỗi so sánh productivity',
      error: error.message
    });
  }
};
