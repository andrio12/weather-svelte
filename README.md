# Weather & Air Quality App

A beautiful, modern weather and air quality application built with Svelte.

## Features

- 🌤️ Real-time weather information
- 🌬️ Air quality index (AQI) with detailed pollutant data
- 📍 Automatic location detection
- 🔍 City search functionality
- 📱 Responsive design for all devices
- 🎨 Modern, beautiful UI

## Getting Started

### Prerequisites

- Node.js (v20.19.0 or higher recommended)
- npm or yarn

### Installation

1. Clone or download this repository

2. Install dependencies:
```bash
npm install
```

3. Get a free API key from [OpenWeatherMap](https://openweathermap.org/api)

4. Create a `.env` file in the root directory:
```bash
cp .env.example .env
```

5. Add your API key to the `.env` file:
```
VITE_WEATHER_API_KEY=your_api_key_here
```

### Running the App

Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Usage

1. **Use My Location**: Click the "Use My Location" button to automatically detect your location and show weather/air quality data.

2. **Search for a City**: Type a city name in the search box and press Enter or click Search.

## API Information

This app uses the [OpenWeatherMap API](https://openweathermap.org/api) which provides:
- Current weather data
- Air pollution/quality data

The free tier includes:
- 60 calls/minute
- 1,000,000 calls/month

## Technologies Used

- [Svelte](https://svelte.dev/) - Reactive UI framework
- [Vite](https://vitejs.dev/) - Build tool and dev server
- OpenWeatherMap API - Weather and air quality data

## License

MIT
