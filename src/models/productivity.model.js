const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Productivity = sequelize.define('Productivity', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  organizationId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'organization_id'
  },
  previousPeriodId: {
    type: DataTypes.INTEGER,
    field: 'previous_period_id'
  },
  period: {
    type: DataTypes.STRING(20),
    allowNull: false
  },
  periodType: {
    type: DataTypes.ENUM('month', 'quarter', 'year'),
    allowNull: false,
    field: 'period_type'
  },
  revenue: {
    type: DataTypes.DECIMAL(18, 2),
    allowNull: false
  },
  intermediateCost: {
    type: DataTypes.DECIMAL(18, 2),
    allowNull: false,
    field: 'intermediate_cost'
  },
  laborHours: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'labor_hours'
  },
  laborCost: {
    type: DataTypes.DECIMAL(18, 2),
    allowNull: false,
    field: 'labor_cost'
  },
  capitalCost: {
    type: DataTypes.DECIMAL(18, 2),
    allowNull: false,
    field: 'capital_cost'
  },
  va: {
    type: DataTypes.DECIMAL(18, 2),
    allowNull: false
  },
  laborProductivity: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false,
    field: 'labor_productivity'
  },
  tfp: {
    type: DataTypes.DECIMAL(10, 4),
    allowNull: false
  },
  growthRate: {
    type: DataTypes.DECIMAL(10, 2),
    field: 'growth_rate'
  },
  sectorIndicators: {
    type: DataTypes.JSONB,
    field: 'sector_indicators'
  },
  alertLevels: {
    type: DataTypes.JSONB,
    field: 'alert_levels'
  },
  status: {
    type: DataTypes.STRING(20),
    defaultValue: 'active'
  },
  calculatedBy: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'calculated_by'
  },
  calculatedAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
    field: 'calculated_at'
  }
}, {
  tableName: 'productivity',
  timestamps: true,
  createdAt: false,
  updatedAt: 'updated_at'
});

module.exports = Productivity;
