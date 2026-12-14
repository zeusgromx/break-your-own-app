# Security and privacy

Run the CLI only against a trusted, disposable local test app. Use synthetic data. The runner launches its own temporary browser profile. It limits the target URL to loopback and intercepts page HTTP requests. This is a testing convenience, not a network sandbox. Page scripts may use WebSockets, workers, popups or same-origin GET requests with side effects.

Screenshots can show anything on the page. Keep the entire `byoa-reports/` directory private and remove it when finished. The CLI has no upload step.

Please avoid posting sensitive details in public issues. Use GitHub private vulnerability reporting if enabled, or request a private reporting channel from the maintainer without publishing sensitive information.
