# Product Guidelines - Lorescape Map Admin

## Tone & Voice
- **Friendly & Accessible**: The interface should use approachable language that feels helpful and guiding, rather than strictly clinical or technical. Error messages should be informative and encouraging.

## Visual Identity (Derived from admin.html)
- **Primary Aesthetic**: Clean, modern, and professional with a focus on high information clarity.
- **Color Palette**:
    - **Primary**: `#10b981` (Emerald Green) used for actions and branding.
    - **Danger**: `#ef4444` for destructive actions.
    - **Warning**: `#f59e0b` for cautionary alerts.
    - **Neutral Backgrounds**: A mix of white (`#ffffff`) and light greys (`#f9fafb`, `#f3f4f6`) for a layered look.
- **Theme Support**: Must support both Light and Dark modes using the CSS variable structure established in the original project.
- **Typography**: Clean system sans-serif font stack (Apple System, BlinkMacSystemFont, Segoe UI, Roboto).
- **Components**:
    - **Stats Bar**: Large, bold values with uppercase labels.
    - **Data Tables**: Clean layouts with subtle hover states and clear status badges.
    - **Modals**: Centered overlays with backdrop blurring for focus.
    - **Toasts**: Floating notifications for immediate action feedback.
- **Iconography**: Font Awesome 6.4.0 integration.

## Design Principles
- **Clarity over Complexity**: Every screen should have a clear purpose and primary action.
- **Responsive Layout**: Maximum container width of 1400px, ensuring usability on both desktop and tablet resolutions.
- **Safe Destructive Actions**: All deletions must be gated by confirmation modals to prevent accidental data loss.
