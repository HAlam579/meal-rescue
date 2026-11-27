# AI Usage Log

## 1. PWA Implementation

- **Manifest Configuration:** I used ChatGPT and DeepSeek to help with the initial `manifest.json` setup. I then made sure the configuration included our app name, icons and branding.

- **Vite PWA Plugin:** I used the tools to help me understand and configure `vite-plugin-pwa` for our React and Vite project. I adapted the suggested setup to suit our application, including the `autoUpdate` setting.

- **Service Worker and Caching:** I used ChatGPT and DeepSeek to help me understand how `vite-plugin-pwa` handles service worker generation and caching. The plugin uses its default `generateSW` strategy, so I didn't need to write a separate service worker myself.

## 2. CSS and Accessibility

- **CSS Custom Properties:** I used ChatGPT and DeepSeek to help structure the CSS custom properties in `:root`, using our Figma colour palette as a reference (for example, `--terracotta-700` and `--aubergine-900`). This made it easier to reuse colours consistently across the application.

- **Text Scaling:** I used AI to help work out the CSS syntax needed to scale text proportionally when users change their text size preference. This included using `calc(1rem * var(--reading-scale))` for headings and body text.

- **Text and Background Colour Options:** I used AI to help implement the logic that restricts text colour options based on the selected background. For example, when a user selects a dark background, only lighter text colours, such as white or light grey, are available. I organised the colour options into JavaScript objects to manage these combinations.

- **Preferences and localStorage:** I used AI to help implement the `useEffect` hook that saves accessibility preferences to `localStorage`. This allows the user's font size and theme choices to remain in place after refreshing the page.

## 3. Recipe Content Generation

- **Recipe Ideas and Content:** I used AI to help create the initial recipe content for our Supabase database, which included 50 recipes from different cuisines and with a variety of dietary tags.

- **Reviewing and Adapting:** I checked the recipes and made changes where needed to ensure the ingredients, instructions and dietary tags were consistent. I also formatted the recipes as PostgreSQL arrays for the seed data and checked that the `cuisine` and `dietary tags` matched the filter options in our application.

## 4. Debugging and Problem-Solving

- **Investigating Errors:** When we encountered `permission denied` errors from Supabase, I used ChatGPT and DeepSeek to help me understand the issue with our Row Level Security (RLS) policies and database permissions. I then applied the necessary fixes across our tables.

- **Troubleshooting Imports:** I used AI to help debug why imported recipes disappeared after refreshing the page. This helped me realise that I needed to save the imported recipe to the database through a POST request rather than only updating the React state. I then updated the backend controller to insert the recipe into Supabase.

- **Authentication and Database Queries:** I used AI to help structure the `requireAuth` middleware, which checks the bearer token sent with a request. I also used AI to understand when to use `.maybeSingle()` instead of `.single()`. This helped fix errors in the Profile and Rating features when a user had not yet created a profile or rated a recipe.

## 5. Icon Generation

- **App Icons:** Claude Code was used to help generate additional icons for the application. Some icons had already been created, and the tool was then used to expand the icon set while maintaining a consistent visual style.
