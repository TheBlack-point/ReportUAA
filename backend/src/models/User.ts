import { Model, DataTypes } from 'sequelize';
import sequelizeConnection from '../config/sequelize_connection.ts';

const sequelize = sequelizeConnection.getSequelize();

interface IUser extends Model {
  idUser: number;
  name: string;
  email: string;
  password: string;
  role: 'admin' | 'areaManager' | 'technician' | 'reporter';
  isActive: boolean;
}

const User = sequelize.define<IUser>(
  'User',
  {
    idUser: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING(150),
      allowNull: false,
      unique: true,
      validate: { isEmail: true },
    },
    password: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    role: {
        type: DataTypes.ENUM(
            'admin',
            'areaManager',
            'technician',
            'reporter'
        ),
        allowNull: false,
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    }
  },
  { tableName: 'User', timestamps: false }
);

export default User;