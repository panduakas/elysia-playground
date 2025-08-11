import { DataTypes, Model, Sequelize } from 'sequelize';
import sequelize from '../config/database';

class BtcPrice extends Model {
  public id!: number;
  public price!: number;
  public timestamp!: Date;
}

BtcPrice.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    price: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    timestamp: {
      type: DataTypes.DATE,
      defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
    },
  },
  {
    sequelize,
    tableName: 'btc_prices',
    timestamps: false,
  },
);

export default BtcPrice;
