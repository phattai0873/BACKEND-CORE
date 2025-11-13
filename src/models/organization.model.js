const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Organization = sequelize.define('Organization', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  taxCode: {
    type: DataTypes.STRING(20),
    unique: true,
    allowNull: false,
    field: 'tax_code'
  },
  sector: {
    type: DataTypes.ENUM('industry', 'agriculture', 'service'),
    allowNull: false
  },
  type: {
    type: DataTypes.ENUM('small', 'medium', 'large'),
    allowNull: false
  },
  province: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  district: {
    type: DataTypes.STRING(100)
  },
  address: {
    type: DataTypes.TEXT
  },
  phone: {
    type: DataTypes.STRING(20)
  },
  email: {
    type: DataTypes.STRING(255)
  },
  status: {
    type: DataTypes.ENUM('pending', 'verified', 'rejected', 'active', 'inactive', 'suspended'),
    defaultValue: 'pending'
  },
  verifiedAt: {
    type: DataTypes.DATE,
    field: 'verified_at'
  },
  verifiedBy: {
    type: DataTypes.INTEGER,
    field: 'verified_by'
  }
}, {
  tableName: 'organizations',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at'
});

module.exports = Organization;
