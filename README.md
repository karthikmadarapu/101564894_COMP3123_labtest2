# Weather Forecast App

COMP3123 Lab Test 2: a React app that shows the current weather for any city, using the [OpenWeatherMap](https://openweathermap.org/) API.

When the app opens it shows the weather for Toronto. Search for another city to see its temperature, conditions, how warm it feels, humidity and wind.

Built with React 19 and Vite.

## Prerequisites

- [Node.js](https://nodejs.org/) 20.19 or later (or 22.12 or later), which includes npm
- A free OpenWeatherMap API key: sign up at [openweathermap.org](https://home.openweathermap.org/users/sign_up) and copy your key from the **API keys** page

> A new API key can take up to a few hours to start working. Until then, the API rejects requests with a 401 error.

## Installation

1. Clone the repository and go into the project folder:

   ```bash
   git clone <repository-url>
   cd 101564894_comp3123_labtest2
   ```

2. Install the dependencies:

   ```bash
   npm install
   ```

3. Create a file named `.env` in the project root and add your API key:

   ```
   VITE_WEATHER_API_KEY=your_api_key_here
   ```

   The variable name must start with `VITE_`, or Vite won't pass it to the app. `.env` is listed in `.gitignore`, so your key won't be committed.

## Running the app

Start the development server:

```bash
npm run dev
```

Then open the address shown in the terminal (usually [http://localhost:5173](http://localhost:5173)).

If you change `.env` while the server is running, stop it with `Ctrl+C` and run `npm run dev` again. Vite only reads `.env` at startup.

## Other scripts

| Command           | What it does                                               |
| ----------------- | ---------------------------------------------------------- |
| `npm run build`   | Builds an optimized production version into `dist/`        |
| `npm run preview` | Serves the production build locally so you can check it    |

## Project structure

```
src/
├── App.jsx                  # Search form, fetches weather data from the API
├── App.css                  # App styles
├── main.jsx                 # Entry point
└── components/
    └── WeatherCard.jsx      # Shows the weather details for a city
```

## Troubleshooting

- **"City not found" for every search:** your API key is probably missing, wrong or not active yet. Check `.env`, restart the dev server, and look at the request's status code in the browser's **Network** tab (a 401 status code means a problem with the key).
- **CORS error in the console:** the request URL is probably wrong. Requests must go to `https://api.openweathermap.org/data/2.5/weather`, not to `openweathermap.org`.
