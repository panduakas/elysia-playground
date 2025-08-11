import { DataTypes, Model, Sequelize } from 'sequelize';
import sequelize from '../config/database';

class TradingSignal extends Model {
  public id!: number;
  public signal!: string;
  public predictedPrice!: number;
  public timestamp!: Date;
}

TradingSignal.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    signal: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    predictedPrice: {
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
    tableName: 'trading_signals',
    timestamps: false,
  },
);

export default TradingSignal;
