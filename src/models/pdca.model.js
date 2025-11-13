const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const PDCA = sequelize.define('PDCA', {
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
  title: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM('planning', 'doing', 'checking', 'acting', 'completed'),
    defaultValue: 'planning'
  },
  category: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  targetDate: {
    type: DataTypes.DATE,
    field: 'target_date'
  },
  // PLAN
  planGoal: {
    type: DataTypes.TEXT,
    field: 'plan_goal'
  },
  planAnalysis: {
    type: DataTypes.TEXT,
    field: 'plan_analysis'
  },
  planActions: {
    type: DataTypes.TEXT,
    field: 'plan_actions'
  },
  planMetrics: {
    type: DataTypes.JSONB,
    field: 'plan_metrics'
  },
  // DO
  doImplementation: {
    type: DataTypes.TEXT,
    field: 'do_implementation'
  },
  doResponsible: {
    type: DataTypes.STRING(255),
    field: 'do_responsible'
  },
  doStartDate: {
    type: DataTypes.DATE,
    field: 'do_start_date'
  },
  doEndDate: {
    type: DataTypes.DATE,
    field: 'do_end_date'
  },
  doEvidence: {
    type: DataTypes.ARRAY(DataTypes.TEXT),
    field: 'do_evidence'
  },
  // CHECK
  checkResults: {
    type: DataTypes.TEXT,
    field: 'check_results'
  },
  checkActualMetrics: {
    type: DataTypes.JSONB,
    field: 'check_actual_metrics'
  },
  checkAnalysis: {
    type: DataTypes.TEXT,
    field: 'check_analysis'
  },
  checkSuccess: {
    type: DataTypes.BOOLEAN,
    field: 'check_success'
  },
  // ACT
  actConclusion: {
    type: DataTypes.TEXT,
    field: 'act_conclusion'
  },
  actStandardization: {
    type: DataTypes.TEXT,
    field: 'act_standardization'
  },
  actNextSteps: {
    type: DataTypes.TEXT,
    field: 'act_next_steps'
  },
  createdBy: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'created_by'
  }
}, {
  tableName: 'pdca',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at'
});

module.exports = PDCA;
