// ================================================================
// Certificate Model
// ================================================================

const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Certificate = sequelize.define('Certificate', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  organization_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'organizations',
      key: 'id'
    }
  },
  certificate_code: {
    type: DataTypes.STRING(100),
    unique: true,
    allowNull: false
  },
  certificate_type: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  certificate_name: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  issue_date: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  expiry_date: {
    type: DataTypes.DATEONLY,
    allowNull: true
  },
  issued_by: {
    type: DataTypes.STRING(255),
    allowNull: true
  },
  status: {
    type: DataTypes.ENUM('active', 'expired', 'revoked', 'pending'),
    defaultValue: 'active'
  },
  document_url: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  created_by: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'users',
      key: 'id'
    }
  }
}, {
  tableName: 'certificates',
  timestamps: true,
  underscored: true,
  indexes: [
    { fields: ['organization_id'] },
    { fields: ['certificate_code'] },
    { fields: ['certificate_type'] },
    { fields: ['expiry_date'] }
  ]
});

module.exports = Certificate;