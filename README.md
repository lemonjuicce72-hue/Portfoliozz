# Portfolio Creator

## Overview

This project provides a web-based portfolio builder that allows users to create and edit a personal portfolio page. The application includes an editor interface, a view mode, and Firebase integration for data persistence.

## Features

- Create portfolio pages with text, image, and link elements.
- Drag and position items on the canvas.
- Save portfolio data to Firebase Firestore.
- Edit existing portfolio entries with a private edit key.
- Display the number of active users on the landing page.

## Requirements

- Modern web browser with JavaScript enabled.
- Firebase project with Firestore and anonymous authentication enabled.

## Firebase Setup

1. Create a Firebase project.
2. Enable Firestore in the project.
3. Enable anonymous authentication in the Authentication settings.
4. Update `firebase-config.js` with the Firebase SDK configuration from your Firebase console.
5. Verify Firestore security rules to allow authenticated anonymous users to read and write the required collections.

## Installation

1. Clone the repository or copy the project files to a local folder.
2. Place the project on a web server or open the files using a local development environment.
3. Ensure the `firebase-config.js` file is present and configured correctly.

## Usage

### Create a portfolio

1. Open `index.html` in a browser.
2. Enter a title for the portfolio.
3. Use the template selector to choose a visual style.
4. Add text, image, and link items using the editor controls.
5. Save the portfolio.
6. Copy and share the generated view or edit links.

### Edit a portfolio

1. Open `view.html` with the portfolio `id` query parameter (the editor is integrated in the view page).
2. Use the editor panel to add or modify elements.
3. Save changes to update the portfolio in Firebase.

## Active User Counter

The home page includes an active user counter that tracks anonymous authenticated sessions using Firestore. This counter updates periodically and displays the number of active users in the last 70 seconds.

## File Structure

- `index.html`: Main page for portfolio creation.
- `view.html`: Public view mode page with integrated editor.
- `script.js`: Main application logic for the creation page.
- `firebase-config.js`: Firebase configuration and helper functions.
- `styles.css`: Global styles for the site.

## Deployment

The project can be deployed to any static hosting service that supports static HTML, CSS, and JavaScript, such as GitHub Pages, Firebase Hosting, or any standard web server.

## Notes

- The application depends on Firestore and anonymous authentication.
- The active user counter relies on Firestore collection updates and may require appropriate Firestore rules.
