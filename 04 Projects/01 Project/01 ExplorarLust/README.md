# ExplorarLust

## Run the app

Start MongoDB, then set an OpenRouter API key in the same terminal where you start the app:

```powershell
$env:OPENROUTER_API_KEY = "your-openrouter-api-key"
npm start
```

Open `http://localhost:8080/listings`. The travel buddy uses `openrouter/auto` by default. To choose another OpenRouter model, set `OPENROUTER_MODEL` before starting the server. The API key is only read by the server and must not be added to browser code.
