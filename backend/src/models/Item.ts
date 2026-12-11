import { Model, DataTypes } from 'sequelize';
import sequelizeConnection from '../config/sequelize_connection.ts';

const sequelize = sequelizeConnection.getSequelize();

interface IItem extends Model {
    uidItem: string;
    name: string;
    details: string;
}

const Item = sequelize.define<IItem>('Item', {
    uidItem: {
        type: DataTypes.UUID,
        primaryKey: true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    details: {
        type: DataTypes.STRING,
        allowNull: false,
    }
})

export default Item;