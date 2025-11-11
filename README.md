# NationVue – Your Gateway to the World

NationVue is a responsive web application that allows users to explore countries around the world. Users can search for countries by name, filter by region, and view detailed information about each country, including population, capital, languages, currencies, and more.

---

## Features

- Live search to find countries by name instantly
- Filter countries by region (Africa, Asia, Europe, Americas, Oceania)
- Detailed country pages showing official name, population, capital, region, sub-region, currencies, languages, and flag
- Smooth navigation using React Router for a seamless single-page application experience
- Responsive design that works well on both desktop and mobile devices
- Modern UI with gradients, animations, and reusable components for a clean look
- Data fetched efficiently using Axios from a public REST API

---

## Demo

- [https://nationvue.netlify.app/](https://nationvue.netlify.app/)

---

## Technology Stack

- **Frontend:** React.js, JavaScript, HTML, CSS  
- **Styling:** CSS3, Responsive Design  
- **API:** REST Countries API (https://restcountries.com/)  
- **HTTP Requests:** Axios  
- **Routing:** React Router

---

## Usage

- Use the search bar on the homepage to quickly find any country by name

- Filter countries by selecting a region from the dropdown menu

- Click on a country card to see detailed information about that country

- Navigate back and forth easily using React Router navigation links

---

## API

- NationVue uses the public REST Countries API to fetch country data:

- **BaseURL:** https://restcountries.com/v3.1
- **Endpoints Used:**
-  https://restcountries.com/v3.1/all?fields=name,capital,region,population,flags (fetches all countries data with required details)
-  https://restcountries.com/v3.1/name/${name}?fullText=true&fields=name,population,region,subregion,capital,tld,currencies,languages,borders,flags(fetches detailed data for a specific country)

**Why Axios?**
- Simplifies API calls with a cleaner syntax.
- Supports built-in error handling and interceptors.
- Automatically handles JSON response parsing.

---

## Project Structure

```
NationVue/
│
├── public/
│   ├── Images/               # Contains static images and assets
│   └── favicon.png           # App favicon
│
├── src/
│   ├── api/                  # Axios setup and API calls (REST Countries API)
│   ├── assets/               # Additional resources like icons or styles
│   ├── components/
│   │   ├── Layout/           # Page structure components (Navbar, Footer, etc.)
│   │   └── UI/               # Reusable UI elements (Loader, Cards, etc.)
│   ├── pages/                # Main route pages (Home, About, Contact, Country)
│   ├── App.jsx               # Main React component
│   ├── App.css               # App-level styling
│   ├── index.css             # Global styles
│   └── main.jsx              # Entry point rendering App component
│
├── index.html                # Root HTML template
├── package.json              # Dependencies and scripts
├── vite.config.js            # Vite configuration
├── .gitignore                # Ignored files for Git
└── README.md                 # Project documentation
```

---

## Contact
Santosh Ashok Naik — [GitHub](https://github.com/Santosh091002)
