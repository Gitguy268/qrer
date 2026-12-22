# Contributing

Thanks for helping with qrer.

By taking part you agree to the [Code of Conduct](CODE_OF_CONDUCT.md). Report security problems privately: see [SECURITY.md](SECURITY.md).

## Check your change

```sh
npm ci
npx playwright install chromium
npm test
```

## Good to know

- The app must keep working offline. Do not add outside requests.
- Keep a pull request to one change and say why you made it.
