# Production Quantity Calculator

A web application by CDC Printers Private Limited that calculates production quantity based on the formula:

```
Production Qty = Total Qty - ((Wastage Wt / Wt of 20 Forms) * 20)
```

© 2023 CDC Printers Private Limited. All rights reserved.

## How to Use

1. Visit the deployed application URL
2. Enter the required values:
   - Total Quantity
   - Wastage Weight
   - Weight of 20 Forms
3. Click the "Calculate" button to see the result

## Files

- `index.html` - The main HTML structure
- `styles.css` - CSS styling for the application
- `script.js` - JavaScript code for calculations and interactivity
- `server.js` - Express server for hosting the application
- `package.json` - Project configuration and dependencies

## Local Development

1. Clone the repository
2. Install dependencies: `npm install`
3. Start the development server: `npm run dev`
4. Open `http://localhost:3000` in your browser

## Deployment on Render

1. Create a new Web Service on Render
2. Connect your GitHub repository
3. Use the following settings:
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Environment: Node
4. Deploy the service