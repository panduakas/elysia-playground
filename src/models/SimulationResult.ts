import {
  Model,
  DataTypes,
  InferAttributes,
  InferCreationAttributes,
  CreationOptional,
} from 'sequelize';
import sequelize from '../config/database';

class SimulationResult extends Model<
  InferAttributes<SimulationResult>,
  InferCreationAttributes<SimulationResult>
> {
  declare id: CreationOptional<number>;
  declare initialBalance: number;
  declare finalBalance: number;
  declare profit: number;
  declare trades: number;
  declare history: JSON;
}

SimulationResult.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    initialBalance: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    finalBalance: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    profit: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    trades: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    history: {
      type: DataTypes.JSON,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'simulation_results',
    timestamps: true,
  },
);

export default SimulationResult;
