const { PDCA, Organization, User } = require('../models');
const { Op } = require('sequelize');

exports.create = async (req, res) => {
  try {
    const {
      organizationId,
      title,
      description,
      category,
      targetDate,
      planGoal,
      planAnalysis,
      planActions,
      planMetrics
    } = req.body;

    const pdca = await PDCA.create({
      organizationId,
      title,
      description,
      status: 'planning',
      category,
      targetDate,
      planGoal,
      planAnalysis,
      planActions,
      planMetrics,
      createdBy: req.user.id
    });

    res.status(201).json({
      success: true,
      message: 'Tạo PDCA thành công',
      data: pdca
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Lỗi tạo PDCA',
      error: error.message
    });
  }
};

exports.getAll = async (req, res) => {
  try {
    const { organizationId, status, category } = req.query;
    const where = {};

    if (organizationId) where.organizationId = organizationId;
    if (status) where.status = status;
    if (category) where.category = category;

    // Filter by organization for non-admin users
    if (!['admin', 'provincial_manager'].includes(req.user.role)) {
      where.organizationId = req.user.organizationId;
    }

    const pdcaList = await PDCA.findAll({
      where,
      include: [
        { model: Organization, as: 'organization', attributes: ['id', 'name'] },
        { model: User, as: 'creator', attributes: ['id', 'fullName'] }
      ],
      order: [['createdAt', 'DESC']]
    });

    res.json({
      success: true,
      data: pdcaList,
      count: pdcaList.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Lỗi lấy danh sách PDCA',
      error: error.message
    });
  }
};

exports.getById = async (req, res) => {
  try {
    const { id } = req.params;

    const pdca = await PDCA.findByPk(id, {
      include: [
        { model: Organization, as: 'organization' },
        { model: User, as: 'creator', attributes: ['id', 'fullName', 'email'] }
      ]
    });

    if (!pdca) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy PDCA'
      });
    }

    // Check permission
    if (!['admin', 'provincial_manager'].includes(req.user.role) &&
        pdca.organizationId !== req.user.organizationId) {
      return res.status(403).json({
        success: false,
        message: 'Không có quyền truy cập'
      });
    }

    res.json({
      success: true,
      data: pdca
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Lỗi lấy PDCA',
      error: error.message
    });
  }
};

exports.update = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const pdca = await PDCA.findByPk(id);

    if (!pdca) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy PDCA'
      });
    }

    // Check permission
    if (!['admin', 'provincial_manager'].includes(req.user.role) &&
        pdca.organizationId !== req.user.organizationId) {
      return res.status(403).json({
        success: false,
        message: 'Không có quyền chỉnh sửa'
      });
    }

    await pdca.update(updateData);

    res.json({
      success: true,
      message: 'Cập nhật PDCA thành công',
      data: pdca
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Lỗi cập nhật PDCA',
      error: error.message
    });
  }
};

exports.updateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, phaseData } = req.body;

    const pdca = await PDCA.findByPk(id);

    if (!pdca) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy PDCA'
      });
    }

    // Update status and phase data
    await pdca.update({
      status,
      ...phaseData
    });

    res.json({
      success: true,
      message: 'Cập nhật trạng thái PDCA thành công',
      data: pdca
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Lỗi cập nhật trạng thái',
      error: error.message
    });
  }
};

exports.delete = async (req, res) => {
  try {
    const { id } = req.params;

    const pdca = await PDCA.findByPk(id);

    if (!pdca) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy PDCA'
      });
    }

    // Check permission
    if (!['admin', 'provincial_manager'].includes(req.user.role) &&
        pdca.organizationId !== req.user.organizationId) {
      return res.status(403).json({
        success: false,
        message: 'Không có quyền xóa'
      });
    }

    await pdca.destroy();

    res.json({
      success: true,
      message: 'Xóa PDCA thành công'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Lỗi xóa PDCA',
      error: error.message
    });
  }
};

exports.getStatistics = async (req, res) => {
  try {
    const { organizationId } = req.params;

    const stats = await PDCA.findAll({
      where: { organizationId },
      attributes: [
        'status',
        [PDCA.sequelize.fn('COUNT', PDCA.sequelize.col('id')), 'count']
      ],
      group: ['status']
    });

    const result = {
      planning: 0,
      doing: 0,
      checking: 0,
      acting: 0,
      completed: 0
    };

    stats.forEach(stat => {
      result[stat.status] = parseInt(stat.get('count'));
    });

    result.total = Object.values(result).reduce((a, b) => a + b, 0);
    result.active = result.planning + result.doing + result.checking + result.acting;

    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Lỗi lấy thống kê PDCA',
      error: error.message
    });
  }
};
