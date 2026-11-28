# 🍱 Meal Rescue

**Fridge-to-Recipe Matcher & Expiration Tracker**
*Created for the Tech Sisters Hackathon 4.0 (November 2026) by Team 2 (Fridge Fighters).*

Meal Rescue is a web application that helps you make better use of the food you already have. It matches your kitchen ingredients with recipes, keeps an eye on items approaching their expiry dates, and helps you reduce avoidable food waste. It is built to answer the question we all ask at 6pm: "What can I actually cook right now?"

## 🌐 Live Application

**Access Meal Rescue:** [https://meal-rescue.onrender.com](https://meal-rescue.onrender.com)

The application is deployed and accessible online.

## Table of Contents

- [🍱 Meal Rescue](#-meal-rescue)
  - [🌐 Live Application](#-live-application)
  - [Table of Contents](#table-of-contents)
  - [Abbreviations and Terms](#abbreviations-and-terms)
  - [The Problem](#the-problem)
  - [Target Audience](#target-audience)
  - [Implemented Features](#implemented-features)
    - [Mocked Features (Hackathon Prototypes)](#mocked-features-hackathon-prototypes)
  - [Tech Stack and Architecture](#tech-stack-and-architecture)
    - [Frontend](#frontend)
    - [Backend](#backend)
    - [Database](#database)
  - [🚀 Installation and Setup](#-installation-and-setup)
    - [Prerequisites](#prerequisites)
    - [Setup Instructions](#setup-instructions)
  - [🧪 Testing](#-testing)
    - [Running the API Tests](#running-the-api-tests)
  - [📸 Application Screenshots](#-application-screenshots)
    - [Home Dashboard](#home-dashboard)
    - [Fridge-to-Recipe Matcher](#fridge-to-recipe-matcher)
    - [Pantry and Expiry Tracker](#pantry-and-expiry-tracker)
    - [Shopping List](#shopping-list)
    - [Accessibility Settings](#accessibility-settings)
    - [Recipe Details](#recipe-details)
  - [Future Improvements](#future-improvements)
  - [Team (Fridge Fighters)](#team-fridge-fighters)
  - [Tools and Acknowledgements](#tools-and-acknowledgements)

## Abbreviations and Terms

| Abbreviation | Full Term | Description |
|---|---|---|
| API | Application Programming Interface | Allows different software components to communicate with each other |
| AI | Artificial Intelligence | Technology that enables computers to perform tasks that typically require human intelligence |
| JWT | JSON Web Token | A compact token used to securely transmit authentication information |
| LLM | Large Language Model | An AI model trained to understand and generate human language |
| localStorage | Local Storage | Browser storage used to save information on a user's device between sessions |
| OCR | Optical Character Recognition | Technology used to extract text from images, such as shopping receipts |
| PWA | Progressive Web App | A web application that can be installed and accessed like a native application |
| REST | Representational State Transfer | An architectural style used to design web APIs |
| RLS | Row Level Security | A database security feature that controls which rows users can access or modify |
| WCAG | Web Content Accessibility Guidelines | Guidelines for making web content more accessible to people with disabilities |

## The Problem

Food waste is a common problem in many households. Food often gets thrown away because we forget what we have in the fridge, ingredients expire before we can use them, or we struggle to decide what to cook with what is available. Buying ingredients we already have at home can also lead to unnecessary spending.

Meal Rescue aims to make this easier by giving users a clear view of their pantry and helping them find recipes that make use of the food they already have.

## Target Audience

Meal Rescue is designed for busy students, young professionals, families and people living in shared housing who want to reduce food waste, save money, and make better use of their groceries. It is particularly useful for people who struggle to keep track of shared fridge contents or lack the confidence to create meals from the ingredients they already have.

## Implemented Features

- **Fridge-to-Recipe Matcher:** Users can select ingredients from a range of options, and our custom matching algorithm finds recipes that use the ingredients they have. Results are sorted by the number of matching ingredients, so the most relevant recipes appear first.
  
  *(How it works: Selected ingredients are sent to the `/api/recipes/match` endpoint as a comma-separated query. The backend normalises ingredients, accounting for common plurals and UK/US aliases (for example, "aubergine" and "eggplant"), before identifying and ranking matching recipes.)*

- **"Eat Me First" Expiration Tracker:** Users can record expiry dates for pantry ingredients. The Home dashboard automatically highlights items expiring within three days, helping users prioritise ingredients before they expire.

- **Pantry Management:** Users can add, edit and delete pantry ingredients, including updating ingredient names and expiry dates.

- **Recipe Management:** Browse 50 preloaded recipes, search by recipe name or cuisine, filter by dietary requirements, and add custom recipes.

- **Favourites and Ratings:** Users can save recipes and leave 1-5 star ratings. The app calculates an average rating for each recipe.

- **Shopping List:** Add ingredients with optional quantities, mark items as bought, and remove items when no longer needed. Items are organised into “To buy” and “Bought” sections.

- **Home Quick Actions:** A set of shortcuts on the Home dashboard provides quick access to the receipt scanner, recipe creation, social media importer and shopping list.

- **Accessibility Suite:** Users can customise the reading experience with four text sizes, six background colour themes and adjustable text colours. This includes dark mode options, with text colour choices adapted to the selected background. Preferences are saved automatically to `localStorage` so they persist between sessions.

- **Secure Authentication:** Email/password and Google Login via Supabase Auth. Protected backend APIs validate JWTs before granting access to user-specific data. RLS ensures users can only access their own private records, while recipes uploaded by users remain publicly viewable.

- **Progressive Web App (PWA):** The application can be installed on supported devices, providing an app-like experience.

### Mocked Features (Hackathon Prototypes)

These features have been implemented as hackathon prototypes, with simulated functionality in place of actual data extraction:

- **Mock Receipt Scanner:** The scanner currently uses simulated results rather than actual image recognition. After a short loading period, it displays four sample ingredients that users can add to their pantry. A future version could integrate receipt recognition to identify ingredients automatically.

- **Social Media Importer:** Users can paste a TikTok or Instagram link to simulate importing a recipe. The backend currently returns a predefined recipe rather than extracting information from the original post. The simulated recipe is saved to the database and can be viewed in the application. A future version could use web scraping or an LLM to extract recipe information from social media posts.

## Tech Stack and Architecture

### Frontend
- React (Vite)
- React Router for navigation
- Context API for accessibility preferences
- PWA enabled (installable on mobile home screens)
- Custom brand system (aubergine palette, typography scale, and utility classes)

### Backend
- Node.js and Express
- JWT Authentication Middleware (`requireAuth`)
- RESTful API organised into `config`, `controllers`, `routes` and `middleware` directories

### Database
- **Database:** PostgreSQL (hosted on Supabase)
- **Authentication:** Supabase Auth
- **Security:** RLS for user-specific data access

The database contains six main tables:

- `profiles` (User profile information and preferences)
- `recipes` (Recipe details and ingredients)
- `pantry` (User inventory and expiry dates)
- `shopping_list` (Shopping items, quantities and checked/bought status)
- `favourites` (Recipes saved by users)
- `ratings` (User ratings for recipes)

The database schema, including table definitions, constraints, indexes and RLS policies, is provided in `supabase/schema.sql`.

Recipes and ratings are publicly viewable, while user-specific records are protected by RLS policies. This ensures users can only access their own private data.

## 🚀 Installation and Setup

### Prerequisites
- Node.js 22.12 or higher
- npm
- Git
- A Supabase account and project

### Setup Instructions

1. **Clone the repository:**

   ```bash
   git clone https://github.com/Tech-Sisters/hackathon26-team2.git
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Configure environment variables:**

   Copy the example files to create your local environment files.

   - **macOS / Linux:**
     ```bash
     cp .env.local.example .env.local
     cp backend/.env.example backend/.env
     ```

   - **Windows (PowerShell):**
     ```powershell
     Copy-Item .env.local.example .env.local
     Copy-Item backend/.env.example backend/.env
     ```

   Open both files and configure the following variables:

   - **`.env.local`:**
     - `VITE_SUPABASE_URL`
     - `VITE_SUPABASE_PUBLISHABLE_KEY`

   - **`backend/.env`:**
     - `PORT=5000`
     - `SUPABASE_URL`
     - `SUPABASE_PUBLISHABLE_KEY`

   Use your Supabase project URL and publishable key from your Supabase dashboard. Do not commit your environment files to GitHub.

4. **Set up the database:**

   These database scripts are intended for a fresh Supabase project.
   - Create a new Supabase project.
   - Open the Supabase SQL Editor and run `supabase/schema.sql` to create the tables, constraints, indexes and RLS policies.
   - Run `supabase/seed_recipes.sql` to insert the 50 preloaded recipes.

5. **Configure Google authentication:**

   Enable Google as an authentication provider in your Supabase project. Configure the required Google OAuth credentials and redirect URLs in Supabase Authentication settings.

6. **Start both servers:**

   - Open one terminal and run `npm run server` to start the Express backend.
   - Open a second terminal and run `npm run dev` to start the Vite frontend.

   Both servers must be running at the same time for the application to work.

7. **Open the application:**

   Navigate to `http://localhost:5173` in your browser.


## 🧪 Testing

A Postman collection is included in `backend/tests/postman_tests.json`. It contains 34 collection items: 33 API requests and one prerequisite request to obtain a Supabase authentication token.

The collection covers:

- Recipe browsing and filtering
- Pantry management and expiry checks
- Favourites and ratings
- Ingredient matching algorithm
- Mock social media importer
- Shopping list operations and validation

The collection includes 32 test scripts and 22 assertions, checking expected HTTP response status codes and validating responses for selected endpoints.

### Running the API Tests

API tests can be run using Newman, which is included as a development dependency.

1. Make sure your environment variables are configured in `.env.local`.
2. Start the Express backend in a terminal:

   ```bash
   npm run server
   ```

3. Open a second terminal and run:

   ```bash
   npm run test:api
   ```

The test script runs the Postman collection using Newman and automatically supplies the local API URL and Supabase configuration from `.env.local`.

The receipt scanner was also tested through the web application, including the simulated scanning process and adding the resulting ingredients to the pantry.

## 📸 Application Screenshots

The following screenshots showcase the main features and user interface of Meal Rescue.

### Home Dashboard

<p align="center">
  <img src="screenshots/home-dashboard.png" alt="Meal Rescue Home Dashboard showing pantry expiry warnings and recipe suggestions" width="800">
</p>

<p align="center">
  <em>Keep track of ingredients and discover recipes from your pantry.</em>
</p>

### Fridge-to-Recipe Matcher

<p align="center">
  <img src="screenshots/recipe-matcher.png" alt="Fridge-to-Recipe Matcher displaying recipes matched to selected ingredients" width="800">
</p>

<p align="center">
  <em>Find recipes using ingredients you already have.</em>
</p>

### Pantry and Expiry Tracker

<p align="center">
  <img src="screenshots/pantry-tracker.png" alt="Meal Rescue Pantry showing ingredients and expiry dates" width="800">
</p>

<p align="center">
  <em>Manage pantry ingredients and prioritise items approaching expiry.</em>
</p>

### Shopping List

<p align="center">
  <img src="screenshots/shopping-list.png" alt="Meal Rescue Shopping List showing items to buy and bought items" width="800">
</p>

<p align="center">
  <em>Organise ingredients and keep track of shopping progress.</em>
</p>

### Accessibility Settings

<p align="center">
  <img src="screenshots/accessibility-settings.png" alt="Meal Rescue accessibility settings for text size, background theme and text colour" width="800">
</p>

<p align="center">
  <em>Customise text size, background themes and text colours.</em>
</p>

### Recipe Details

<p align="center">
  <img src="screenshots/recipe-details.png" alt="Meal Rescue recipe details showing ingredients and cooking instructions" width="800">
</p>

<p align="center">
  <em>Follow recipe instructions, check ingredients and add items to your shopping list.</em>
</p>


## Future Improvements

- **Receipt Recognition:** Implement image recognition to identify ingredients from uploaded shopping receipts and automatically add them to the pantry.

- **Full Social Media Recipe Importer:** Develop the mocked social media importer to extract recipe information directly from TikTok and Instagram links, including ingredients, instructions, and images.

- **Enhanced Accessibility:** Expand the accessibility features by introducing Text-to-Speech, allowing users to listen to recipe instructions, and Speech-to-Text, allowing users to enter information using their voice.

- **Meal Planning:** Generate weekly meal plans using ingredients approaching their expiry dates.

- **Enhanced Shopping Lists:** Organise shopping list items into categories to make shopping easier and more efficient.

- **Enhanced Recipe Discovery:** Expand recipe browsing with additional sorting and filtering options, such as popularity and user ratings, to help users discover recipes shared by the community.

- **Budget-Friendly Recipes:** Allow users to set a budget per serving, filter recipes by estimated cost, and discover cheaper ingredient alternatives.

## Team (Fridge Fighters)

- **[Humairah](https://www.linkedin.com/in/humairahalam):** Lead Engineer (Frontend and Backend)
- **[Sumayya](https://www.linkedin.com/in/sumayyatsabitah):** Lead Designer (Brand System and Figma)

## Tools and Acknowledgements

- Built with React, Vite, Express, and Supabase.
- The accessibility theme system was inspired by WCAG contrast guidelines.
- AI tools were used to assist with code scaffolding, debugging, problem-solving, accessibility improvements and icon generation. Suggestions were reviewed, adapted and integrated during development. Testing was carried out throughout the project.
- For more details, see the [AI Usage Log](AI_Log.md).
