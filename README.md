# Quality Auto Deal — project layout

```
qad/
├── index.html              HTML only (page structure)
├── css/
│   ├── login.css           colours, login/signup page, loading screen, navbar
│   └── marketplace.css     listing grid, cards, modals, sell form, payment
├── js/                     plain JavaScript
│   ├── api.js              backend base URL + fetch helper
│   └── auth.js             login/signup switching, validation, loader, nav buttons
└── jsx/                    React (JSX)
    ├── showroom-pulse.jsx  animated stat counters on the login page
    └── marketplace.jsx     browse + search + sell form + payment
```

## Run it
.jsx files are read by Babel through the network, so opening index.html by double-click
(file://) will NOT work. Use a local server:

- VS Code: install "Live Server", right-click index.html -> Open with Live Server
- or terminal, inside this folder:  python -m http.server 8000   then open http://localhost:8000
