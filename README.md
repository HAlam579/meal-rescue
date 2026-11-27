# 🍱 Meal Rescue

**Fridge-to-Recipe Matcher & Expiration Tracker**
*Created for the Tech Sisters Hackathon 4.0 (November 2026) by Team 2 (Fridge Fighters).*

Meal Rescue is a web application that helps you make better use of the food you already have. It matches your kitchen ingredients with recipes, keeps an eye on items approaching their expiry dates, and helps you reduce avoidable food waste. It is built to answer the question we all ask at 6pm: "What can I actually cook right now?"


## Table of Contents

- [🍱 Meal Rescue](#-meal-rescue)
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
  - [🧪 Testing](#-testing)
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
| CSS | Cascading Style Sheets | A language used to style and format web pages |
| HTTP | Hypertext Transfer Protocol | A protocol used for communication between web clients and servers |
| JSON | JavaScript Object Notation | A lightweight data format used to exchange information between systems |
| JWT | JSON Web Token | A compact token used to securely transmit authentication information |
| LLM | Large Language Model | An AI model trained to understand and generate human language |
| localStorage | Local Storage | Browser storage used to save information on a user's device between sessions |
| MVC | Model-View-Controller | A software architecture pattern that separates application responsibilities into three components |
| OCR | Optical Character Recognition | Technology used to extract text from images, such as shopping receipts |
| npm | Node Package Manager | A package manager used to install and manage JavaScript dependencies |
| PWA | Progressive Web App | A web application that can be installed and accessed like a native application |
| REST | Representational State Transfer | An architectural style used to design web APIs |
| RLS | Row Level Security | A database security feature that controls which rows users can access or modify |
| SQL | Structured Query Language | A language used to manage and query relational databases |
| UI | User Interface | The visual elements through which users interact with an application |
| URL | Uniform Resource Locator | The address used to locate a resource on the internet |
| UX | User Experience | The overall experience a person has when using a product or application |
| Vite | Vite | A frontend build tool and development server used in the project |
| WCAG | Web Content Accessibility Guidelines | Guidelines for making web content more accessible to people with disabilities |

## The Problem

Food waste is a common problem in most households. Food often gets thrown away because we forget what we have in the fridge, ingredients expire before we can use them, or we struggle to decide what to cook with what is available. Buying extra ingredients when suitable food is already at home also increases unnecessary spending.

Meal Rescue aims to make this easier by giving you a clear view of your pantry and finding recipes that use the food you already own.

## Target Audience

Meal Rescue is designed for busy students, young professionals, and families living in shared housing who want to reduce food waste, save money, and make better use of their groceries. It is particularly useful for people who struggle to track shared fridge contents or lack the confidence to invent meals from random ingredients.

## Implemented Features

- **Fridge-to-Recipe Matcher:** Select ingredients from a range of options, and our custom algorithm finds recipes that match your available ingredients. Results are sorted by the number of matching ingredients, so the most relevant recipes appear first.
  *(How it works: Users select individual ingredients through the frontend. These selections are combined into a comma-separated query string and sent to the `/api/recipes/match` endpoint. The backend normalises both the selected ingredients and recipe ingredients, accounting for common plurals and UK/US ingredient aliases (for example, "aubergine" and "eggplant"). It then identifies recipes containing at least one selected ingredient, calculates the number of matches and ranks the results by match count, with recipes matching the most ingredients appearing first.)*

- **"Eat Me First" Expiration Tracker:** You track expiry dates in your Pantry. The Home dashboard automatically surfaces warnings for items expiring within three days and suggests recipes that use them.

- **Recipe Management:** Browse 50 preloaded recipes, search by recipe name or cuisine, filter by dietary requirements, and add your own custom recipes.

- **Favourites and Ratings:** You can save recipes and leave 1-5 star ratings. The app calculates an average rating for each recipe.

- **Shopping List:** Add ingredients with optional quantities, mark items as bought, and remove items when no longer needed. Items are organised into “To buy” and “Bought” sections.

- **Accessibility Suite:** You can customise the reading experience with four text sizes, six background colour themes and adjustable text colours. This includes dark mode options, with text colour choices adapted to the selected background. Preferences are saved automatically to localStorage so they persist between sessions.

- **Secure Authentication:** Email/password and Google Login via Supabase Auth. Protected backend APIs validate JWTs before granting access to user-specific data. Row Level Security (RLS) ensures users can only access their own private records, while recipes uploaded by users remain publicly viewable.

### Mocked Features (Hackathon Prototypes)

These features have been implemented as hackathon prototypes, with simulated functionality in place of actual data extraction:

- **Mock Receipt Scanner:** The scanner currently uses simulated results rather than actual image recognition. After a short loading period, it displays four sample ingredients that you can add to your pantry. A future version could integrate receipt recognition to identify ingredients automatically.

- **Social Media Importer:** You can paste a TikTok or Instagram link to simulate importing a recipe. The backend currently returns a predefined recipe rather than extracting information from the original post. In production, this would use a web scraper or an LLM to parse the video data.

## Tech Stack and Architecture

### Frontend
- React (Vite)
- React Router for navigation
- Context API for accessibility preferences
- PWA enabled (installable on mobile home screens)
- Custom brand system (aubergine palette, typography scale, and utility classes)

### Backend
- Node.js and Express
- Supabase (PostgreSQL Database)
- JWT Authentication Middleware (`requireAuth`)
- RESTful API with full MVC structure (`config`, `controllers`, `routes`, `middleware`)

### Database

- **Database:** Supabase (PostgreSQL)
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

**Authentication setup:** Enable Google as an authentication provider in Supabase and configure the relevant Google OAuth credentials and redirect URLs.

## 🚀 Installation and Setup


**Prerequisites:**

- Node.js 22.12 or higher
- npm
- A Supabase account and project

1. Clone the repository:

   ```bash
   git clone https://github.com/Tech-Sisters/hackathon26-team2.git
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Set up your environment variables.

   Copy the example files to create your local environment files:

   - **macOS / Linux:** `cp .env.local.example .env.local` and `cp backend/.env.example backend/.env`
   - **Windows (PowerShell):** `Copy-Item .env.local.example .env.local` and `Copy-Item backend/.env.example backend/.env`

   Open both new files and fill in your Supabase project URL and publishable key. You can find these in your Supabase dashboard under the API settings.


4. Set up your database:

   These database scripts are intended for a fresh Supabase project.

   - Create a new Supabase project
   - Run `supabase/schema.sql` in the Supabase SQL Editor to create the tables, constraints, indexes and RLS policies
   - Run `supabase/seed_recipes.sql` to insert the 50 preloaded recipes

5. Start both servers:

   - Open one terminal and run `npm run server` to start the Express backend
   - Open a second terminal and run `npm run dev` to start the Vite frontend

   Both servers need to be running at the same time for the application to work.

6. Open `http://localhost:5173` in your browser.

## 🧪 Testing

A Postman collection is included in `backend/tests/postman_tests.json`. It contains 30 HTTP requests, including a prerequisite request for getting a Supabase authentication token.

The collection covers:

- Recipe browsing and filtering
- Pantry management and expiry checks
- Favourites and ratings
- Ingredient matching algorithm
- Mock social media importer
- Shopping List operations and validation

All requests were tested in Postman during development. 
The collection includes checks for expected HTTP response status codes, with additional response validation for selected endpoints.

The receipt scanner was tested through the web application, including the simulated scanning process and adding the resulting ingredients to the pantry.

## 📸 Application Screenshots

The following screenshots showcase the main features and user interface of Meal Rescue.

### Home Dashboard

The main dashboard displays pantry expiry warnings and recipe suggestions to help users make use of ingredients before they expire.

![Meal Rescue Home Dashboard](screenshots/home-dashboard.png)

### Fridge-to-Recipe Matcher

Users can select available ingredients and find recipes based on the ingredients they have.

![Fridge-to-Recipe Matcher](screenshots/recipe-matcher.png)

### Pantry and Expiry Tracker

Users can manage their pantry, record expiry dates and keep track of ingredients.

![Pantry and Expiry Tracker](screenshots/pantry-tracker.png)

### Shopping List


### Accessibility Settings

Users can customise text sizes, background themes and text colours to suit their preferences.

![Accessibility Settings](screenshots/accessibility-settings.png)

### Recipe Details

Users can view recipe ingredients and instructions, save favourites and rate recipes.

![Recipe Details](screenshots/recipe-details.png)

## Future Improvements

- **Receipt Recognition:** Implement image recognition to identify ingredients from uploaded shopping receipts and automatically add them to the pantry.

- **Full Social Media Recipe Importer:** Develop the mocked social media importer to extract recipe information directly from TikTok and Instagram links, including ingredients, instructions, and images.

- **Enhanced Accessibility:** Expand the accessibility features by introducing Text-to-Speech, allowing you to listen to recipe instructions, and Speech-to-Text, allowing you to enter information using your voice. These features were part of the original plans but were not completed within the hackathon timeframe.

- **Meal Planning:** Generate weekly meal plans using ingredients approaching their expiry dates.

- **Enhanced Shopping Lists:** Automatically generate shopping lists from ingredients missing from selected recipes, and organise items into categories.

- **Community Recipes:** Improve recipe discovery by allowing users to explore recipes shared by other users, with options to sort and filter by popularity and ratings.

- **Budget-Friendly Recipes:** Allow you to set a budget per serving, filter recipes by estimated cost, and discover cheaper ingredient alternatives.

## Team (Fridge Fighters)

- **[Humairah](www.linkedin.com/in/humairahalam):** Lead Engineer (Frontend and Backend)
- **[Sumayya](www.linkedin.com/in/sumayyatsabitah):** Lead Designer (Brand System and Figma)

## Tools and Acknowledgements

- Built with React, Vite, Express, and Supabase.
- Accessibility theme system inspired by common WCAG contrast guidelines.
- AI assistance was used to support code scaffolding, debugging and problem-solving. Generated suggestions were reviewed, adapted and integrated by the engineer. Testing was carried out throughout development.
