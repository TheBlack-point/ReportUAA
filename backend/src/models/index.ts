import sequelize from '../config/sequelize_connection.ts';
import User from './User.ts';
import Reporter from './Reporter.ts';
import Technician from './Technician.ts';
import Area from './Area.ts';
import Location from './Location.ts';
import Report from './Report.ts';
import PhotoEvidence from './PhotoEvidence.ts';
import Item from './Item.ts'; //Use for simulate university db
import Notification from './Notification.ts';

//User 1:1 Reporter
User.hasOne(Reporter, { foreignKey: 'fk_idUser' });
Reporter.belongsTo(User, { foreignKey: 'fk_idUser' });

//User 1:1 Technician
User.hasOne(Technician, { foreignKey: 'fk_idUser' });
Technician.belongsTo(User, { foreignKey: 'fk_idUser' });

//Reporter 1:n Report
Reporter.hasMany(Report, { foreignKey: 'fk_idReporter', onDelete: 'RESTRICT' });
Report.belongsTo(Reporter, { foreignKey: 'fk_idReporter', onDelete: 'RESTRICT' });

//Technician 1:n Report (optional: a report may not have a technician)
Technician.hasMany(Report, { foreignKey: 'fk_idTechnician', onDelete: 'SET NULL' });
Report.belongsTo(Technician, { foreignKey: 'fk_idTechnician', onDelete: 'SET NULL' });

//Location 1:n Report
Location.hasMany(Report, { foreignKey: 'fk_idLocation', onDelete: 'RESTRICT' });
Report.belongsTo(Location, { foreignKey: 'fk_idLocation', onDelete: 'RESTRICT' });

//Area 1:n Report
Area.hasMany(Report, { foreignKey: 'fk_idArea', onDelete: 'RESTRICT' });
Report.belongsTo(Area, { foreignKey: 'fk_idArea', onDelete: 'RESTRICT' });

//Report 1:n PhotoEvidence (0 - 3 fotos)
Report.hasMany(PhotoEvidence, { foreignKey: 'fk_idReport', onDelete: 'CASCADE' });
PhotoEvidence.belongsTo(Report, { foreignKey: 'fk_idReport', onDelete: 'CASCADE' });

// User 1:1 Area (responsible of the area, optional)
User.hasOne(Area, { foreignKey: 'fk_idResponsible', onDelete: 'SET NULL' });
Area.belongsTo(User, { as: 'responsible', foreignKey: 'fk_idResponsible', onDelete: 'SET NULL' });

//Report 1:n Notification
Report.hasMany(Notification, { foreignKey: 'fk_idReport', onDelete: 'CASCADE' });
Notification.belongsTo(Report, { foreignKey: 'fk_idReport', onDelete: 'CASCADE' });

//Area 1:n Notification
Area.hasMany(Notification, { foreignKey: 'fk_idArea', onDelete: 'RESTRICT' });
Notification.belongsTo(Area, { foreignKey: 'fk_idArea', onDelete: 'RESTRICT' });

//User 1:n Notification (the responsible who receives it)
User.hasMany(Notification, { foreignKey: 'fk_idResponsible', onDelete: 'RESTRICT' });
Notification.belongsTo(User, { foreignKey: 'fk_idResponsible', onDelete: 'RESTRICT' });

export { sequelize, User, Reporter, Technician, Area, Location, Report, PhotoEvidence, Item, Notification };