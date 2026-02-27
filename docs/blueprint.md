# **App Name**: Madurai GreenRoutes

## Core Features:

- Secure Role-Based Authentication: Users (Household), Admins, and Garbage Collectors can register and log in via Firebase Authentication (Email/Phone + OTP). Redirection after login is based on their assigned role, which is stored in Firestore.
- Household Waste Collection Request: Household users can request garbage collection by selecting their location using Google Maps geo-location and specifying waste type (Wet, Dry, Plastic, Medical) before the daily cutoff time.
- Household Request Tracking & Notifications: Users can view the status of their collection requests (Pending, Assigned, Collected) and receive real-time push notifications via Firebase Cloud Messaging when a worker is nearby, garbage is collected, or a request is rejected.
- Worker Task Management & Proof: Garbage collectors can view their assigned tasks, mark waste as collected or 'Not Available' with a reason, and upload photo proof of collection, which is stored in Firebase Storage.
- Admin Dashboard & Task Assignment: Admins have a dashboard showing daily request summaries and statuses. They can manually assign tasks to workers based on area and manage collection timings and user request cutoff times.
- AI-Powered Route Optimization Tool: Leveraging Cloud Functions, this tool analyzes pending collection requests and worker locations to suggest optimized collection routes, improving efficiency for garbage collectors.
- Basic Complaint Management: Users can raise complaints directly within the application, and Admins can view and review these complaints.

## Style Guidelines:

- Color scheme is light, evoking freshness and environmental responsibility. Primary color: a deep, fresh green (#2C862C) for action and key elements. Background color: a very subtle, pale green (#D6E6D6) for a clean base. Accent color: a vibrant sky blue (#4EB3E6) to highlight important information and call-to-actions, representing clear skies and water.
- Headlines will use 'Space Grotesk', a proportional sans-serif, giving a techy, modern, and efficient feel suitable for a 'smart city' application. Body text and general content will use 'Inter', a grotesque-style sans-serif, for its clean, objective, and highly legible presentation across various screen sizes.
- Clean, line-style vector icons that represent waste types, locations, tasks, and alerts. Status indicators will use clear, color-coded icons (e.g., green for collected, red for pending, yellow for assigned). Floating action buttons and worker controls will feature large, intuitive icons for ease of use.
- Dashboard-style layouts for Admin and User portals featuring 'rounded cards' to present information clearly and attractively. The design will be mobile-first and fully responsive, ensuring optimal user experience across all devices. Each role will have a simple, intuitive navigation bar. The login page will incorporate imagery and design elements that promote city cleanliness and environmental care.
- Smooth, subtle animations for screen transitions, dashboard updates, and interactive elements. Micro-interactions will provide clear feedback to user actions, enhancing the overall fluidity and responsiveness of the application without being distracting.