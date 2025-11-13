const User = require('./user.model');
const Organization = require('./organization.model');
const Productivity = require('./productivity.model');
const PDCA = require('./pdca.model');

// Define relationships
User.belongsTo(Organization, { foreignKey: 'organizationId', as: 'organization' });
Organization.hasMany(User, { foreignKey: 'organizationId', as: 'users' });

Productivity.belongsTo(Organization, { foreignKey: 'organizationId', as: 'organization' });
Productivity.belongsTo(User, { foreignKey: 'calculatedBy', as: 'calculator' });
Organization.hasMany(Productivity, { foreignKey: 'organizationId', as: 'productivityRecords' });

PDCA.belongsTo(Organization, { foreignKey: 'organizationId', as: 'organization' });
PDCA.belongsTo(User, { foreignKey: 'createdBy', as: 'creator' });
Organization.hasMany(PDCA, { foreignKey: 'organizationId', as: 'pdcaCycles' });

module.exports = {
  User,
  Organization,
  Productivity,
  PDCA
};
