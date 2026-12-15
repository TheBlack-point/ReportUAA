import { Model, DataTypes } from 'sequelize';
import sequelizeConnection from '../config/sequelize_connection.ts';

const sequelize = sequelizeConnection.getSequelize();

interface INotification extends Model {
  idNotification: number;
  message: string;
  status: 'Pendiente' | 'Leída';
  dateCreated: Date;
  fk_idReport: number;
  fk_idArea: number;
  fk_idResponsible: number;
}

const Notification = sequelize.define<INotification>(
  'Notification',
  {
    idNotification: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    message: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM('Pendiente', 'Leída'),
      allowNull: false,
      defaultValue: 'Pendiente',
    },
    dateCreated: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    fk_idReport: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    fk_idArea: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    fk_idResponsible: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  { tableName: 'Notification', timestamps: false }
);

export default Notification;
