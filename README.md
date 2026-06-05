# 🌍 iXluda Country Flags

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![NPM Version](https://img.shields.io/npm/v/ixluda-country-flags.svg)](https://www.npmjs.com/package/ixluda-country-flags)

A modern, interactive country flags gallery and data hub. This project provides high-quality SVG and PNG renders of all countries' flags, paired with a sleek React-based web application for browsing and discovery.

Managed and maintained by **iXluda-Tech**.

---

## 🚀 Web Application Features

- **Interactive Gallery:** Browse flags in a responsive, high-performance grid.
- **Real-time Search:** Instantly filter countries by name or ISO 3166-1 alpha-2 code.
- **Dark Mode Support:** Toggle between light and dark themes for the best viewing experience.
- **Developer Friendly:** Copy ISO codes or download assets directly from the UI.
- **Public Domain Assets:** All flag icons are sourced from Wikipedia and are in the public domain.

---

## 🛠 Installation & Usage

### 1. Run the Web Application Locally

To start the interactive gallery on your machine:

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`.

### 2. Use as an NPM Module

You can integrate these flags into your own project programmatically:

```bash
npm install ixluda-country-flags
```

### 3. Direct Asset Access

The flags are organized by their 2-letter ISO-3166 country code:

- **SVG:** `/svg/*.svg`
- **PNG (100px):** `/png100px/*.png`
- **PNG (250px):** `/png250px/*.png`
- **PNG (1000px):** `/png1000px/*.png`

*Special Cases:* 
- Constituent countries of Great Britain use 6-letter codes (e.g., `gb-eng.svg`, `gb-sct.svg`).
- Kosovo is included as `kosovo.svg`.

---

## ⚙️ Generating Custom PNG Sizes

If you need flags in a specific dimension not provided by default, you can use the built-in generator script.

### Prerequisites
You must have `svgexport` and `imagemin-cli` installed globally:

```bash
npm install -g svgexport imagemin-cli
```

### Running the Generator
Use the `build-pngs` command with a width or height parameter:

```bash
# Generate PNGs with 500px width
npm run build-pngs -- 500:

# Generate PNGs with 300px height
npm run build-pngs -- :300
```

---

## 📄 Data Structure

The project includes a `countries.json` file that maps ISO codes to full country names:

```json
{
  "AD": "Andorra",
  "AE": "United Arab Emirates",
  "AF": "Afghanistan",
  ...
}
```

---

## 🤝 Contributing

Contributions are welcome! If you find a bug or have a feature request, please open an issue or submit a pull request on our GitHub repository.

## ⚖️ License

This project is licensed under the **MIT License**. The flag assets themselves are in the **Public Domain**.

---

Built with ❤️ by [iXluda-Tech]()
https://github.com/jehubx = ixluda-tech