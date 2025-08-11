# Elysia.js BTC Trading Microservice

This project is an AI-powered microservice for Bitcoin trading analysis, built with Elysia.js, Sequelize, MariaDB, and MindsDB.

## Architecture

The application is designed with a modular and service-oriented architecture:

- **`src/controllers`**: Handle incoming HTTP requests and call services.
- **`src/services`**: Contain the core business logic.
- **`src/models`**: Define the database schema using Sequelize.
- **`src/cron`**: Manage scheduled tasks for data synchronization and model training.
- **`src/strategies`**: Implement different trading strategies.
- **`src/config`**: Configure database and MindsDB connections.
- **`src/utils`**: Shared utility functions.

## Getting Started

### Prerequisites

- Docker
- Docker Compose

### Installation

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/your-username/elysia-btc-trader.git
    cd elysia-btc-trader
    ```

2.  **Create a `.env` file** from the example:

    ```bash
    cp .env.example .env
    ```

3.  **Update the `.env` file** with your database credentials and other configurations.

4.  **Build and run the services** using Docker Compose:

    ```bash
    docker-compose up --build
    ```

    This will start the Elysia.js application, the MariaDB database, and the MindsDB AI server.

## API Endpoints

- `GET /prices`: Get the latest Bitcoin prices.
- `POST /train`: Manually trigger the training of the MindsDB model.
- `POST /predict`: Manually trigger a price prediction.
- `GET /signal`: Get the latest trading signal.
- `POST /sync`: Manually synchronize data from the external API to the database.

## How It Works

1.  **Data Synchronization**: A cron job runs every hour to fetch the latest Bitcoin price from an external API (e.g., CoinGecko) and stores it in the `btc_prices` table.

2.  **Model Training**: After syncing new data, the application retrains a forecasting model in MindsDB using the historical price data.

3.  **Prediction**: The trained model predicts the next hour's Bitcoin price.

4.  **Signal Generation**: Based on the prediction and various trading strategies (e.g., Moving Average, RSI), a trading signal (BUY, SELL, or HOLD) is generated and stored in the `signals` table.

5.  **Logging**: All significant events, such as data sync, training, prediction, and signal generation, are logged to the console.