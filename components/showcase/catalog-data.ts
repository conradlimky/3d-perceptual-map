// Registries this project knows about. "shadcn" is the built-in default
// registry (no @namespace, no components.json entry needed). The others
// are custom registries wired up in components.json → registries.
//
// Titles and descriptions below come from each registry's own registry.json
// (see the per-section source notes) — they are not invented here. Anything
// without a description links out instead. Per-component preview URLs and
// which registries allow iframe embedding live in ./preview-url.ts.
export type RegistryKey =
  | "shadcn"
  | "kokonutui"
  | "magicui"
  | "watermelon"
  | "motion-primitives"
  | "bklit"
  | "animejs"

export const REGISTRIES: Record<
  RegistryKey,
  { label: string; namespace: string | null; homepage: string }
> = {
  shadcn: {
    label: "shadcn/ui",
    namespace: null,
    homepage: "https://ui.shadcn.com",
  },
  kokonutui: {
    label: "kokonutui",
    namespace: "@kokonutui",
    homepage: "https://kokonutui.com",
  },
  magicui: {
    label: "Magic UI",
    namespace: "@magicui",
    homepage: "https://magicui.design",
  },
  watermelon: {
    label: "Watermelon UI",
    namespace: "@watermelon",
    homepage: "https://ui.watermelon.sh",
  },
  "motion-primitives": {
    label: "Motion-Primitives",
    namespace: "@motion-primitives",
    homepage: "https://motion-primitives.com",
  },
  bklit: {
    label: "Bklit UI",
    namespace: "@bklit",
    homepage: "https://ui.bklit.com",
  },
  // Not a shadcn registry: an animation engine already installed as an npm
  // dependency. Catalogued by its API surface, with no install command.
  animejs: {
    label: "anime.js",
    namespace: null,
    homepage: "https://animejs.com",
  },
}

export type CatalogCategory =
  | "Buttons"
  | "Texts"
  | "Cards"
  | "Backgrounds"
  | "AI"
  | "Navigation"
  | "Inputs"
  | "Layout"
  | "Data"
  | "Feedback"
  | "Animation"
  | "Other"
  | "Hooks"
  | "Utility"

export interface CatalogItem {
  slug: string
  registry: RegistryKey
  category: CatalogCategory
  /** Human-readable name from the registry, e.g. "Border Trail". */
  title?: string
  /** What the component actually is, straight from the registry metadata. */
  description?: string
}

/** True for registries you actually install from with the shadcn CLI. */
export function isInstallable(item: CatalogItem): boolean {
  return item.registry !== "animejs"
}

export function installCommand(item: CatalogItem): string {
  const ns = REGISTRIES[item.registry].namespace
  const address = ns ? `${ns}/${item.slug}` : item.slug
  return `npx shadcn@latest add ${address}`
}

type RawItem = Omit<CatalogItem, "registry">

function withRegistry(items: RawItem[], registry: RegistryKey): CatalogItem[] {
  return items.map((i) => ({ ...i, registry }))
}

// --- shadcn (63 items, 55 with descriptions) ---
// Source: shadcn-ui/ui → apps/v4/public/r/index.json (63 registry:ui items). Descriptions hand-written for the components whose behaviour is stable and well documented; the newer ones are left blank rather than guessed — `npm run generate:catalogs` fills them from the live registry.
const SHADCN_DEFAULT: CatalogItem[] = withRegistry(
  [
    { slug: "accordion", category: "Layout", title: "Accordion", description: "A vertically stacked set of interactive headings that each reveal a section of content." },
    { slug: "alert", category: "Feedback", title: "Alert", description: "Displays a callout for user attention." },
    { slug: "alert-dialog", category: "Feedback", title: "Alert Dialog", description: "A modal dialog that interrupts the user with important content and expects a response." },
    { slug: "aspect-ratio", category: "Layout", title: "Aspect Ratio", description: "Displays content within a desired ratio." },
    { slug: "attachment", category: "Other", title: "Attachment" },
    { slug: "avatar", category: "Other", title: "Avatar", description: "An image element with a fallback for representing the user." },
    { slug: "badge", category: "Other", title: "Badge", description: "Displays a badge or a component that looks like a badge." },
    { slug: "breadcrumb", category: "Navigation", title: "Breadcrumb", description: "Displays the path to the current resource using a hierarchy of links." },
    { slug: "bubble", category: "Other", title: "Bubble" },
    { slug: "button", category: "Buttons", title: "Button", description: "Displays a button or a component that looks like a button." },
    { slug: "button-group", category: "Buttons", title: "Button Group", description: "Groups related buttons together with shared borders and rounded outer corners." },
    { slug: "calendar", category: "Inputs", title: "Calendar", description: "A date field component that allows users to enter and edit dates." },
    { slug: "card", category: "Layout", title: "Card", description: "Displays a card with header, content, and footer." },
    { slug: "carousel", category: "Layout", title: "Carousel", description: "A carousel with motion and swipe, built using Embla." },
    { slug: "chart", category: "Data", title: "Chart", description: "Composable chart components built on top of Recharts." },
    { slug: "checkbox", category: "Inputs", title: "Checkbox", description: "A control that allows the user to toggle between checked and not checked." },
    { slug: "collapsible", category: "Layout", title: "Collapsible", description: "An interactive component which expands and collapses a panel." },
    { slug: "combobox", category: "Inputs", title: "Combobox", description: "Autocomplete input and command palette with a list of suggestions." },
    { slug: "command", category: "Navigation", title: "Command", description: "Fast, composable, unstyled command menu." },
    { slug: "context-menu", category: "Navigation", title: "Context Menu", description: "Displays a menu of actions triggered by a right click." },
    { slug: "dialog", category: "Feedback", title: "Dialog", description: "A window overlaid on the primary window, rendering the content underneath inert." },
    { slug: "direction", category: "Other", title: "Direction" },
    { slug: "drawer", category: "Feedback", title: "Drawer", description: "A drawer component that slides in from the edge of the screen." },
    { slug: "dropdown-menu", category: "Navigation", title: "Dropdown Menu", description: "Displays a menu of actions triggered by a button." },
    { slug: "empty", category: "Feedback", title: "Empty", description: "An empty state for when there is no data to display." },
    { slug: "field", category: "Inputs", title: "Field", description: "Pairs a form control with its label, description, and validation message." },
    { slug: "form", category: "Inputs", title: "Form", description: "Building forms with React Hook Form and Zod." },
    { slug: "hover-card", category: "Feedback", title: "Hover Card", description: "Lets sighted users preview content available behind a link." },
    { slug: "input", category: "Inputs", title: "Input", description: "Displays a form input field or a component that looks like an input field." },
    { slug: "input-group", category: "Inputs", title: "Input Group", description: "Groups an input with add-ons such as icons, text, or buttons." },
    { slug: "input-otp", category: "Inputs", title: "Input Otp", description: "Accessible one-time-password input with copy-paste functionality." },
    { slug: "item", category: "Layout", title: "Item" },
    { slug: "kbd", category: "Other", title: "Kbd", description: "Displays a keyboard key or shortcut." },
    { slug: "label", category: "Inputs", title: "Label", description: "Renders an accessible label associated with a control." },
    { slug: "marker", category: "Data", title: "Marker" },
    { slug: "menubar", category: "Navigation", title: "Menubar", description: "A persistent desktop-style menu giving quick access to a consistent set of commands." },
    { slug: "message", category: "Other", title: "Message" },
    { slug: "message-scroller", category: "Other", title: "Message Scroller" },
    { slug: "native-select", category: "Inputs", title: "Native Select", description: "A select control built on the native HTML select element." },
    { slug: "navigation-menu", category: "Navigation", title: "Navigation Menu", description: "A collection of links for navigating websites." },
    { slug: "pagination", category: "Navigation", title: "Pagination", description: "Pagination with page navigation, next and previous links." },
    { slug: "popover", category: "Feedback", title: "Popover", description: "Displays rich content in a portal, triggered by a button." },
    { slug: "progress", category: "Feedback", title: "Progress", description: "Displays an indicator showing the completion progress of a task." },
    { slug: "questionnaire", category: "Other", title: "Questionnaire" },
    { slug: "radio-group", category: "Inputs", title: "Radio Group", description: "A set of checkable buttons where no more than one can be checked at a time." },
    { slug: "resizable", category: "Layout", title: "Resizable", description: "Accessible resizable panel groups and layouts with keyboard support." },
    { slug: "scroll-area", category: "Layout", title: "Scroll Area", description: "Augments native scroll functionality for custom, cross-browser styling." },
    { slug: "select", category: "Inputs", title: "Select", description: "Displays a list of options for the user to pick from, triggered by a button." },
    { slug: "separator", category: "Layout", title: "Separator", description: "Visually or semantically separates content." },
    { slug: "sheet", category: "Feedback", title: "Sheet", description: "Extends the Dialog component to display content complementing the main screen." },
    { slug: "sidebar", category: "Navigation", title: "Sidebar", description: "A composable, themeable and customizable sidebar component." },
    { slug: "skeleton", category: "Feedback", title: "Skeleton", description: "Shows a placeholder while content is loading." },
    { slug: "slider", category: "Inputs", title: "Slider", description: "An input where the user selects a value from within a given range." },
    { slug: "sonner", category: "Feedback", title: "Sonner", description: "An opinionated toast component for React." },
    { slug: "spinner", category: "Feedback", title: "Spinner", description: "An indeterminate loading indicator." },
    { slug: "switch", category: "Inputs", title: "Switch", description: "A control that allows the user to toggle between checked and not checked." },
    { slug: "table", category: "Data", title: "Table", description: "A responsive table component." },
    { slug: "tabs", category: "Navigation", title: "Tabs", description: "Layered sections of content, known as tab panels, displayed one at a time." },
    { slug: "textarea", category: "Inputs", title: "Textarea", description: "Displays a form textarea or a component that looks like a textarea." },
    { slug: "toast", category: "Feedback", title: "Toast", description: "A succinct message that is displayed temporarily." },
    { slug: "toggle", category: "Inputs", title: "Toggle", description: "A two-state button that can be either on or off." },
    { slug: "toggle-group", category: "Inputs", title: "Toggle Group", description: "A set of two-state buttons that can be toggled on or off." },
    { slug: "tooltip", category: "Feedback", title: "Tooltip", description: "A popup displaying information about an element on hover or focus." },
  ],
  "shadcn"
)

// --- kokonutui (51 items, 51 with descriptions) ---
// Source: kokonut-labs/kokonutui → registry.json. Titles and descriptions are the registry's own.
const KOKONUTUI: CatalogItem[] = withRegistry(
  [
    { slug: "ai-prompt", category: "AI", title: "AI Input Selector", description: "Animated AI chat input with model selection dropdown, file attachment and auto-resizing textarea. Built with React, Tailwind CSS and Motion." },
    { slug: "command-button", category: "Buttons", title: "Command Button", description: "Keyboard shortcut button with a Command icon, hover shimmer sweep, and smooth CSS transitions, built with React and Tailwind CSS." },
    { slug: "card-flip", category: "Cards", title: "Card Flip", description: "Interactive card that flips in 3D on hover to reveal features and a call to action, built with React and Tailwind CSS transforms and transitions." },
    { slug: "smooth-drawer", category: "Other", title: "Smooth Drawer", description: "Bottom drawer with spring-based slide-in and staggered content reveal, built on Vaul with React, Motion, and Tailwind CSS." },
    { slug: "shape-hero", category: "Other", title: "Shapes Hero", description: "Hero section with translucent geometric shapes that drop in and float over a gradient backdrop. Built with React, Tailwind CSS and Motion." },
    { slug: "ai-text-loading", category: "AI", title: "AI Text Loading", description: "Animated AI thinking indicator that cycles status messages with a shimmering gradient text effect. Built with React, Tailwind CSS and Motion." },
    { slug: "shimmer-text", category: "Texts", title: "Shimmer Text", description: "Animated shimmer text with a looping gradient sweep across the letters, built with React, Tailwind CSS gradients and Motion animations." },
    { slug: "carousel-cards", category: "Other", title: "Carousel Cards", description: "Horizontally scrolling card carousel with ratings, badges and arrow navigation, built with React, Tailwind CSS and shadcn/ui primitives." },
    { slug: "file-upload", category: "Inputs", title: "File Upload", description: "Drag and drop file upload with animated progress, file validation and error states. Built with React, Tailwind CSS and Motion animations." },
    { slug: "action-search-bar", category: "Inputs", title: "Action Search Bar", description: "Search bar with debounced input, shortcut hints, and an animated action suggestions dropdown, built with React, Motion, and Tailwind CSS." },
    { slug: "ai-input-search", category: "AI", title: "AI Input Search", description: "AI search chat input with toggleable web search mode, file attachment and auto-resizing textarea. Built with React, Tailwind CSS and Motion." },
    { slug: "currency-transfer", category: "Inputs", title: "Currency Transfer", description: "Multi-step currency exchange card with animated progress and SVG checkmark confirmation, built with React, Tailwind CSS and Motion animations." },
    { slug: "background-paths", category: "Backgrounds", title: "Background Paths", description: "Animated background of flowing SVG line paths drawn across the hero section. Built with React, Tailwind CSS and Motion path animations." },
    { slug: "mouse-effect-card", category: "Cards", title: "Mouse Effect Card", description: "Interactive card with an animated dot pattern that repels away from the cursor, powered by React, Tailwind CSS and Motion spring physics." },
    { slug: "beams-background", category: "Backgrounds", title: "Beams Background", description: "Animated background of drifting light beams rendered on an HTML canvas with configurable intensity. Built with React, Tailwind CSS and Motion." },
    { slug: "flow-field", category: "Backgrounds", title: "Flow Field", description: "Canvas particle flow field background with noise-driven streams of glowing light, color themes and density options. Built with React and Motion." },
    { slug: "apple-activity-card", category: "Cards", title: "Apple Activity Card", description: "Animated activity rings card inspired by the Apple Fitness app, with progress circles built in React using Tailwind CSS and Motion animations." },
    { slug: "ai-voice", category: "AI", title: "AI Voice", description: "AI voice input button with recording timer, pulsing waveform bars and listening state. Built with React and animated Tailwind CSS styles." },
    { slug: "smooth-tab", category: "Navigation", title: "Smooth Tab", description: "Animated tab switcher with a sliding active indicator and smooth card content transitions, built with React, Motion, and Tailwind CSS." },
    { slug: "team-selector", category: "Navigation", title: "Team Selector", description: "Animated team size selector with stacked overlapping avatars, spring transitions and increment controls. Built with React, Tailwind CSS and Motion." },
    { slug: "switch-button", category: "Buttons", title: "Switch Button", description: "Light and dark theme toggle button with a rotating sun icon and shimmer hover effect, built with React, next-themes, and Tailwind CSS." },
    { slug: "bento-grid", category: "Layout", title: "Bento Grid", description: "Responsive bento grid of feature cards with animated charts, counters and timelines, built with React, Tailwind CSS and Motion animations." },
    { slug: "social-button", category: "Buttons", title: "Social Button", description: "Share button that expands into a row of social icon buttons with staggered Motion animations on hover, built with React and Tailwind CSS." },
    { slug: "hold-button", category: "Buttons", title: "Hold Button", description: "Press-and-hold confirmation button with an animated progress fill, configurable hold duration, and color variants, built with React and Motion." },
    { slug: "attract-button", category: "Buttons", title: "Magnet Button", description: "Magnetic button that pulls floating particles to its center on hover using Motion spring animations, built with React and Tailwind CSS." },
    { slug: "gradient-button", category: "Buttons", title: "Gradient Button", description: "Layered gradient button with emerald, purple, and orange variants, soft inner glow, and hover overlay, styled entirely with Tailwind CSS in React." },
    { slug: "v0-button", category: "Buttons", title: "V0 Button", description: "Open in v0 button that sends a component registry JSON to v0.dev for instant editing, built with React, the shadcn Button, and Tailwind CSS." },
    { slug: "toolbar", category: "Navigation", title: "Toolbar", description: "Figma-inspired toolbar where the selected tool expands to reveal its label with spring animations, built with React, Motion, and Tailwind CSS." },
    { slug: "ai-loading", category: "AI", title: "AI State Loading", description: "Animated AI loading state cycling task statuses through a scrolling code-style log with an SVG progress spinner. Built with React and Tailwind CSS." },
    { slug: "card-stack", category: "Cards", title: "Stack", description: "Stack of product cards that expands on click to reveal details and specs, animated with Motion and styled with React and Tailwind CSS." },
    { slug: "avatar-picker", category: "Inputs", title: "Avatar Picker", description: "Animated avatar picker with SVG avatar options, colored selection ring and username input. Built with React, Tailwind CSS and Motion." },
    { slug: "type-writer", category: "Texts", title: "Typing Text", description: "Typewriter text animation that types and deletes multiple sequences with a blinking cursor and auto loop, built with React and Motion." },
    { slug: "swoosh-text", category: "Texts", title: "Swoosh Text", description: "Hover text effect with layered colorful shadows that snap flat on mouseover, built with React, Tailwind CSS and Motion hover animations." },
    { slug: "sliced-text", category: "Texts", title: "Sliced Text", description: "Text effect that splits into two offset slices and merges together on hover using clip-path, built with React, Tailwind CSS and Motion animations." },
    { slug: "glitch-text", category: "Texts", title: "Glitch Text", description: "Customizable glitch text effect with adjustable intensity, colors and sizes, animated in React with Motion and styled with Tailwind CSS." },
    { slug: "matrix-text", category: "Texts", title: "Matrix Text", description: "Matrix-style text effect where letters scramble through binary characters before revealing, built with React, Tailwind CSS and Motion animations." },
    { slug: "dynamic-text", category: "Texts", title: "Dynamic Text", description: "Animated text switcher that cycles through greetings in multiple languages, built with React, Tailwind CSS and Motion enter and exit transitions." },
    { slug: "particle-button", category: "Buttons", title: "Particle Button", description: "Button that bursts animated particles from its center on click with a quick scale press effect, built with React, Motion, and Tailwind CSS." },
    { slug: "tweet-card", category: "Cards", title: "X Card", description: "X (Twitter) style post card with author details, verified badge, reply thread and hover gradient, built with React and Tailwind CSS." },
    { slug: "scroll-text", category: "Texts", title: "Scroll Text", description: "Scroll-driven text list that highlights the active word as you scroll, using IntersectionObserver with React, Tailwind CSS and Motion animations." },
    { slug: "liquid-glass-card", category: "Cards", title: "Liquid Glass", description: "Apple-inspired liquid glass card and buttons using SVG displacement filters for a refractive effect, built with React and Tailwind CSS." },
    { slug: "profile-dropdown", category: "Navigation", title: "Profile Dropdown", description: "User profile dropdown menu with avatar, subscription and model details, and quick action links, built with React, shadcn/ui, and Tailwind CSS." },
    { slug: "loader", category: "Other", title: "Loader", description: "Animated loading indicator with rotating gradient rings, size variants and customizable title text. Built with React, Tailwind CSS and Motion." },
    { slug: "slide-text-button", category: "Buttons", title: "Slide Text Button", description: "Animated link button with a vertical text slide on hover and default and ghost variants, built with React, Motion, and Tailwind CSS." },
    { slug: "morphic-navbar", category: "Navigation", title: "Morphic Navbar", description: "Navigation bar whose active link morphs into a rounded pill with smooth CSS transitions, built with React, Next.js Link, and Tailwind CSS." },
    { slug: "spotlight-cards", category: "Cards", title: "Spotlight Cards", description: "Feature card grid with ambient aurora glow, magnetic 3D tilt and focus dimming on hover, built with React, Tailwind CSS and Motion springs." },
    { slug: "use-auto-resize-textarea", category: "Hooks", title: "Use Auto Resize Textarea", description: "React hook that auto-resizes a textarea to fit its content between a min and max height." },
    { slug: "use-click-outside", category: "Hooks", title: "Use Click Outside", description: "React hook that runs a callback when the user clicks outside the referenced element." },
    { slug: "use-copy-to-clipboard", category: "Hooks", title: "Use Copy To Clipboard", description: "React hook that copies text to the clipboard and exposes a copied state with a reset timeout." },
    { slug: "use-mobile", category: "Hooks", title: "Use Mobile", description: "React hook that reports whether the viewport is below the 768px mobile breakpoint." },
    { slug: "utils", category: "Utility", title: "Utils", description: "The cn utility for merging Tailwind CSS classes, built on clsx and tailwind-merge." },
  ],
  "kokonutui"
)

// --- magicui (75 items, 74 with descriptions) ---
// Source: magicuidesign/magicui → registry.json, registry:ui items only (its registry:example demo pages and style entry are excluded). Titles and descriptions are the registry's own.
const MAGICUI: CatalogItem[] = withRegistry(
  [
    { slug: "magic-card", category: "Cards", title: "Magic Card", description: "A spotlight effect that follows your mouse cursor and highlights borders on hover." },
    { slug: "android", category: "Other", title: "Android", description: "A mockup of an Android device." },
    { slug: "warp-background", category: "Backgrounds", title: "Warp Background", description: "A card with a time warping background effect." },
    { slug: "line-shadow-text", category: "Texts", title: "Line Shadow Text", description: "A text component with a moving line shadow." },
    { slug: "aurora-text", category: "Texts", title: "Aurora Text", description: "A beautiful aurora text effect" },
    { slug: "morphing-text", category: "Texts", title: "Morphing Text", description: "A dynamic text morphing component for Magic UI." },
    { slug: "scroll-progress", category: "Feedback", title: "Scroll Progress", description: "Animated Scroll Progress for your pages" },
    { slug: "lens", category: "Other", title: "Lens", description: "A interactive component that enables zooming into images, videos and other elements." },
    { slug: "pointer", category: "Other", title: "Pointer", description: "A component that displays a pointer when hovering over an element" },
    { slug: "smooth-cursor", category: "Other", description: "A customizable, physics-based smooth cursor animation component with spring animations and rotation effects" },
    { slug: "progressive-blur", category: "Backgrounds", title: "Progressive Blur", description: "The Progressive Blur component adds a smooth blur gradient effect to scrollable content, indicating more content below or above." },
    { slug: "neon-gradient-card", category: "Cards", title: "Neon Gradient Card", description: "A beautiful neon card effect" },
    { slug: "meteors", category: "Backgrounds", title: "Meteors", description: "A meteor shower effect." },
    { slug: "grid-pattern", category: "Backgrounds", title: "Grid Pattern", description: "A background grid pattern made with SVGs, fully customizable using Tailwind CSS." },
    { slug: "striped-pattern", category: "Backgrounds", title: "Striped Pattern", description: "A background striped pattern made with SVGs, fully customizable using Tailwind CSS." },
    { slug: "interactive-grid-pattern", category: "Backgrounds", title: "Interactive Grid Pattern", description: "A interactive background grid pattern made with SVGs, fully customizable using Tailwind CSS." },
    { slug: "dot-pattern", category: "Backgrounds", title: "Dot Pattern", description: "A background dot pattern made with SVGs, fully customizable using Tailwind CSS." },
    { slug: "flickering-grid", category: "Backgrounds", title: "Flickering Grid", description: "A flickering grid background made with SVGs, fully customizable using Tailwind CSS." },
    { slug: "hero-video-dialog", category: "Other", title: "Hero Video Dialog", description: "A hero video dialog component." },
    { slug: "code-comparison", category: "Data", title: "Code Comparison", description: "A component which compares two code snippets." },
    { slug: "script-copy-btn", category: "Buttons", title: "Script Copy Button", description: "Copy code to clipboard" },
    { slug: "marquee", category: "Other", title: "Marquee", description: "An infinite scrolling component that can be used to display text, images, or videos." },
    { slug: "glyph-matrix", category: "Texts", title: "Glyph Matrix", description: "An animated grid of subtly shifting glyphs with fade effect and theme support." },
    { slug: "globe", category: "Other", title: "Globe", description: "An autorotating, interactive, and highly performant globe made using WebGL." },
    { slug: "shimmer-button", category: "Buttons", title: "Shimmer Button", description: "A button with a shimmering light which travels around the perimeter." },
    { slug: "tweet-card", category: "Cards", title: "Tweet Card", description: "A card that displays a tweet with the author's name, handle, and profile picture." },
    { slug: "client-tweet-card", category: "Cards", title: "Client Tweet Card", description: "A client-side version of the tweet card that displays a tweet with the author's name, handle, and profile picture." },
    { slug: "bento-grid", category: "Layout", title: "Bento Grid", description: "Bento grid is a layout used to showcase the features of a product in a simple and elegant way." },
    { slug: "particles", category: "Backgrounds", title: "Particles", description: "Particles are a fun way to add some visual flair to your website. They can be used to create a sense of depth, movement, and interactivity." },
    { slug: "number-ticker", category: "Texts", title: "Number Ticker", description: "Animate numbers to count up or down to a target number" },
    { slug: "ripple", category: "Backgrounds", title: "Ripple", description: "An animated ripple effect typically used behind elements to emphasize them." },
    { slug: "retro-grid", category: "Backgrounds", title: "Retro Grid", description: "An animated scrolling retro grid effect" },
    { slug: "animated-list", category: "Other", title: "Animated List", description: "A list that animates each item in sequence with a delay. Used to showcase notifications or events on your landing page." },
    { slug: "animated-shiny-text", category: "Texts", title: "Animated Shiny Text", description: "A light glare effect which pans across text making it appear as if it is shimmering." },
    { slug: "animated-grid-pattern", category: "Backgrounds", title: "Animated Grid Pattern", description: "A animated background grid pattern made with SVGs, fully customizable using Tailwind CSS." },
    { slug: "border-beam", category: "Backgrounds", title: "Border Beam", description: "An animated beam of light which travels along the border of its container." },
    { slug: "animated-beam", category: "Backgrounds", title: "Animated Beam", description: "An animated beam of light which travels along a path. Useful for showcasing the integration features of a website." },
    { slug: "text-reveal", category: "Texts", title: "Text Reveal", description: "Fade in text as you scroll down the page." },
    { slug: "hyper-text", category: "Texts", title: "Hyper Text", description: "A text animation that scrambles letters before revealing the final text." },
    { slug: "animated-gradient-text", category: "Texts", title: "Animated Gradient Text", description: "An animated gradient background which transitions between colors for text." },
    { slug: "orbiting-circles", category: "Other", title: "Orbiting Circles", description: "A collection of circles which move in orbit along a circular path" },
    { slug: "dock", category: "Navigation", title: "Dock", description: "An implementation of the MacOS dock using react + tailwindcss + motion" },
    { slug: "word-rotate", category: "Texts", title: "Word Rotate", description: "A vertical rotation of words" },
    { slug: "avatar-circles", category: "Other", title: "Avatar Circles", description: "Overlapping circles of avatars." },
    { slug: "typing-animation", category: "Texts", title: "Typing Animation", description: "Characters appearing in typed animation" },
    { slug: "sparkles-text", category: "Texts", title: "Sparkles Text", description: "A dynamic text that generates continuous sparkles with smooth transitions, perfect for highlighting text with animated stars." },
    { slug: "spinning-text", category: "Texts", title: "Spinning Text", description: "The Spinning Text component animates text in a circular motion with customizable speed, direction, color, and transitions for dynamic and engaging effects." },
    { slug: "flip-text", category: "Texts", title: "Flip Text", description: "Text flipping character animation" },
    { slug: "comic-text", category: "Texts", title: "Comic Text", description: "Comic text animation" },
    { slug: "icon-cloud", category: "Other", title: "Icon Cloud", description: "An interactive 3D tag cloud component" },
    { slug: "text-animate", category: "Texts", title: "Text Animate", description: "A text animation component that animates text using a variety of different animations." },
    { slug: "scroll-based-velocity", category: "Texts", title: "Scroll Based Velocity", description: "Scrolling text whose speed changes based on scroll speed" },
    { slug: "scratch-to-reveal", category: "Other", title: "Scratch To Reveal", description: "The ScratchToReveal component creates an interactive scratch-off effect with customizable dimensions and animations, revealing hidden content beneath." },
    { slug: "shiny-button", category: "Buttons", title: "Shiny Button", description: "A shiny button component with dynamic styles in the dark mode or light mode." },
    { slug: "box-reveal", category: "Other", title: "Box Reveal Animation", description: "Sliding box animation that reveals text behind it." },
    { slug: "shine-border", category: "Backgrounds", title: "Shine Border", description: "Shine border is an animated background border effect." },
    { slug: "animated-circular-progress-bar", category: "Feedback", title: "Animated Circular Progress Bar", description: "Animated Circular Progress Bar is a component that displays a circular gauge with a percentage value." },
    { slug: "confetti", category: "Other", title: "Confetti", description: "Confetti animations are best used to delight your users when something special happens" },
    { slug: "animated-subscribe-button", category: "Buttons", title: "Animated Subscribe Button", description: "An animated subscribe button useful for showing a micro animation from intial to final result." },
    { slug: "cool-mode", category: "Other", title: "Cool Mode", description: "Cool mode effect for buttons, links, and other DOMs" },
    { slug: "pulsating-button", category: "Buttons", title: "Pulsating Button", description: "An animated pulsating button useful for capturing attention of users." },
    { slug: "ripple-button", category: "Buttons", title: "Ripple Button", description: "An animated button with ripple useful for user engagement." },
    { slug: "file-tree", category: "Data", title: "File Tree", description: "A component used to showcase the folder and file structure of a directory." },
    { slug: "blur-fade", category: "Other", title: "Blur Fade", description: "Blur fade in and out animation. Used to smoothly fade in and out content." },
    { slug: "safari", category: "Other", title: "Safari", description: "A safari browser mockup to showcase your website." },
    { slug: "iphone-15-pro", category: "Other", title: "iPhone 15 Pro", description: "A mockup of the iPhone 15 Pro" },
    { slug: "rainbow-button", category: "Buttons", title: "Rainbow Button", description: "An animated button with a rainbow effect." },
    { slug: "interactive-hover-button", category: "Buttons" },
    { slug: "terminal", category: "Other", title: "Terminal", description: "A terminal component" },
    { slug: "video-text", category: "Texts", title: "Video Text", description: "A component that displays text with a video playing in the background." },
    { slug: "pixel-image", category: "Other", title: "Pixel Image", description: "A component that displays an image with a pixelated effect, creating a retro aesthetic." },
    { slug: "highlighter", category: "Other", title: "Highlighter", description: "A text highlighter that mimics the effect of a human-drawn marker stroke." },
    { slug: "arc-timeline", category: "Other", title: "Arc Timeline", description: "A curved timeline that elegantly visualizes key milestones, perfect for Web3 and AI roadmaps." },
    { slug: "animated-theme-toggler", category: "Other", title: "Theme Toggler", description: "A component for theme changing animation." },
    { slug: "grid-beams", category: "Backgrounds", title: "Grid Beams", description: "A dynamic grid background with animated light beams rays and grid patterns." },
  ],
  "magicui"
)

// --- motion-primitives (33 items, 33 with descriptions) ---
// Source: ibelick/motion-primitives → public/c/registry.json. Titles and descriptions are the registry's own.
const MOTION_PRIMITIVES: CatalogItem[] = withRegistry(
  [
    { slug: "accordion", category: "Layout", title: "Accordion", description: "A collapsible content component with smooth animations for showing and hiding content." },
    { slug: "animated-background", category: "Backgrounds", title: "Animated Background", description: "A component that provides animated background effects for UI elements." },
    { slug: "animated-group", category: "Other", title: "Animated Group", description: "A container component that applies coordinated animations to a group of child elements." },
    { slug: "animated-number", category: "Texts", title: "Animated Number", description: "A component that animates number changes with smooth transitions." },
    { slug: "border-trail", category: "Backgrounds", title: "Border Trail", description: "An effect that creates animated border trails around elements on interaction." },
    { slug: "carousel", category: "Layout", title: "Carousel", description: "A component for cycling through elements with smooth transitions." },
    { slug: "cursor", category: "Other", title: "Cursor", description: "A custom cursor component with animated effects and interactions." },
    { slug: "dialog", category: "Feedback", title: "Dialog", description: "A modal dialog component with smooth entrance and exit animations." },
    { slug: "disclosure", category: "Other", title: "Disclosure", description: "A component that shows and hides content with animated transitions." },
    { slug: "in-view", category: "Other", title: "In View", description: "A component that triggers animations when elements enter the viewport." },
    { slug: "infinite-slider", category: "Other", title: "Infinite Slider", description: "A slider component that loops infinitely through its content." },
    { slug: "transition-panel", category: "Other", title: "Transition Panel", description: "A panel component with smooth transitions between different states." },
    { slug: "text-effect", category: "Texts", title: "Text Effect", description: "A component that applies animated effects to text content." },
    { slug: "text-loop", category: "Texts", title: "Text Loop", description: "A component that cycles through different text phrases with animations." },
    { slug: "text-morph", category: "Texts", title: "Text Morph", description: "A component that morphs between different text strings with smooth transitions." },
    { slug: "text-roll", category: "Texts", title: "Text Roll", description: "A component that animates text with a rolling effect." },
    { slug: "text-scramble", category: "Texts", title: "Text Scramble", description: "A component that creates a scrambling text effect during transitions." },
    { slug: "text-shimmer", category: "Texts", title: "Text Shimmer", description: "A component that applies a shimmering effect to text." },
    { slug: "text-shimmer-wave", category: "Texts", title: "Text Shimmer Wave", description: "A component that creates a wave-like shimmer effect on text." },
    { slug: "magnetic", category: "Other", title: "Magnetic", description: "A component that creates a magnetic attraction effect on hover." },
    { slug: "morphing-dialog", category: "Feedback", title: "Morphing Dialog", description: "A dialog that morphs from its trigger element with smooth transitions." },
    { slug: "morphing-popover", category: "Other", title: "Morphing Popover", description: "A popover component that morphs from its trigger with fluid animations." },
    { slug: "dock", category: "Navigation", title: "Dock", description: "A macOS-style dock component with scaling and movement effects." },
    { slug: "glow-effect", category: "Backgrounds", title: "Glow Effect", description: "A component that creates a glowing effect on elements based on cursor movement." },
    { slug: "image-comparison", category: "Other", title: "Image Comparison", description: "A component for comparing two images with an interactive slider." },
    { slug: "toolbar-dynamic", category: "Navigation", title: "Toolbar Dynamic", description: "A toolbar component with dynamic appearance based on user interaction." },
    { slug: "toolbar-expandable", category: "Navigation", title: "Toolbar Expandable", description: "An expandable toolbar that reveals additional options with animations." },
    { slug: "progressive-blur", category: "Backgrounds", title: "Progressive Blur", description: "A component that applies progressive blur effects to elements." },
    { slug: "scroll-progress", category: "Feedback", title: "Scroll Progress", description: "A component that visualizes scroll progress with animated indicators." },
    { slug: "sliding-number", category: "Texts", title: "Sliding Number", description: "A component that transitions between numbers with a sliding animation." },
    { slug: "spotlight", category: "Backgrounds", title: "Spotlight", description: "A component that creates a spotlight effect following cursor movement." },
    { slug: "spinning-text", category: "Texts", title: "Spinning Text", description: "A component that animates text with a spinning rotation effect." },
    { slug: "tilt", category: "Other", title: "Tilt", description: "A component that applies 3D tilt effects to elements based on cursor position." },
  ],
  "motion-primitives"
)

// --- bklit (37 items, 37 with descriptions) ---
// Source: bklit/bklit-ui → apps/web/public/r/registry.json, excluding its registry:example entries. Titles and descriptions are the registry's own.
const BKLIT: CatalogItem[] = withRegistry(
  [
    { slug: "utils", category: "Utility", title: "Utilities", description: "Utility functions for className merging with clsx and tailwind-merge" },
    { slug: "shimmering-text", category: "Texts", title: "Shimmering Text", description: "Per-character shimmer animation for loading labels and badges" },
    { slug: "chart-utils", category: "Utility", title: "Chart Utilities", description: "Shared Intl formatters, time-series decimation, and RAF tooltip scheduling for Bklit charts" },
    { slug: "chart-context", category: "Data", title: "Chart Context", description: "Shared context and hooks for Bklit chart components" },
    { slug: "chart-animation", category: "Data", title: "Chart Animation", description: "Shared motion helpers for chart enter transitions, clip reveals, and staggered animations" },
    { slug: "chart-series", category: "Data", title: "Chart Series Layer", description: "Shared line and area series rendering helpers (paths, markers, highlights, dash tails)" },
    { slug: "grid", category: "Data", title: "Chart Grid", description: "Grid lines for charts" },
    { slug: "reference-area", category: "Data", title: "Reference Area", description: "Shaded data-coordinate band for target ranges and thresholds on time-series charts" },
    { slug: "projection-line", category: "Data", title: "Projection Line", description: "Forecast segment extending a line series past the last data point" },
    { slug: "background", category: "Backgrounds", title: "Chart Background", description: "Pattern fill for the plot area when grid lines are hidden" },
    { slug: "x-axis", category: "Data", title: "X Axis", description: "X-axis component for time-series charts" },
    { slug: "y-axis", category: "Data", title: "Y Axis", description: "Y-axis component for value labels in line and area charts" },
    { slug: "chart-tooltip", category: "Data", title: "Chart Tooltip", description: "Composable tooltip components for charts" },
    { slug: "legend", category: "Data", title: "Chart Legend", description: "Composable legend components for charts" },
    { slug: "markers", category: "Data", title: "Chart Markers", description: "Marker components for highlighting data points on charts" },
    { slug: "area-chart", category: "Data", title: "Area Chart", description: "A composable area chart with gradient fills and animations" },
    { slug: "composed-chart", category: "Data", title: "Composed Chart", description: "Time-series chart composing Line, Area, and SeriesBar on one shared scale (Recharts ComposedChart-style)" },
    { slug: "bar-chart", category: "Data", title: "Bar Chart", description: "A composable bar chart with horizontal/vertical orientations and animations" },
    { slug: "line-chart", category: "Data", title: "Line Chart", description: "A composable line chart with multiple series support" },
    { slug: "profit-loss-line", category: "Other", title: "Profit/Loss Line", description: "Sign-colored line segments for profit and loss on LineChart" },
    { slug: "bar-depth", category: "Data", title: "Bar Depth", description: "3D depth and glossy glass surfaces for BarChart bars" },
    { slug: "scatter-chart", category: "Data", title: "Scatter Chart", description: "A composable time-series scatter chart with offset rings, hover dimming, and animated enter" },
    { slug: "live-line-chart", category: "Data", title: "Live Line Chart", description: "Real-time streaming line chart with smooth scrolling, crosshair, and animated axes" },
    { slug: "candlestick-chart", category: "Data", title: "Candlestick Chart", description: "A composable OHLC candlestick chart with gradients, patterns, tooltips, and hover interactions" },
    { slug: "pie-chart", category: "Data", title: "Pie Chart", description: "A composable pie chart with animations and customizable slices" },
    { slug: "radar-chart", category: "Data", title: "Radar Chart", description: "A composable radar/spider chart with multiple data series" },
    { slug: "ring-chart", category: "Data", title: "Ring Chart", description: "A composable donut/ring chart with progress indicators" },
    { slug: "gauge-chart", category: "Data", title: "Gauge", description: "Notch-based radial or linear gauge with optional center label, patterns, and optional gradients" },
    { slug: "heatmap-chart", category: "Data", title: "Heatmap Chart", description: "A contribution heatmap with animated cells and configurable level colors" },
    { slug: "choropleth-chart", category: "Data", title: "Choropleth Map", description: "A geographic map chart with zoom, pan, and data visualization" },
    { slug: "funnel-chart", category: "Data", title: "Funnel Chart", description: "An animated funnel chart with multi-layer halo rings, hover interactions, and staggered entrance animations" },
    { slug: "sankey-chart", category: "Data", title: "Sankey Diagram", description: "A flow diagram for visualizing data transfers between nodes" },
    { slug: "sunburst-chart", category: "Data", title: "Sunburst Chart", description: "A composable hierarchical sunburst chart with drill-down zoom and animated segments" },
    { slug: "chart-stat-flow", category: "Data", title: "Chart Stat Flow", description: "Animated stat value and label for chart overlays" },
    { slug: "stat-card-area-01", category: "Data", title: "Stat Card Area", description: "Revenue stat card with gradient area sparkline, NumberFlow, and trend badge" },
    { slug: "stat-card-line-01", category: "Data", title: "Stat Card Line", description: "Sessions stat card with line sparkline, overlaid NumberFlow, and trend badge" },
    { slug: "stat-card-choropleth-01", category: "Data", title: "Stat Card Choropleth", description: "Visitor map stat card with choropleth sparkline, NumberFlow, and trend badge" },
  ],
  "bklit"
)

export const COMPONENT_CATALOG: CatalogItem[] = [
  ...SHADCN_DEFAULT,
  ...KOKONUTUI,
  ...MAGICUI,
  ...MOTION_PRIMITIVES,
  ...BKLIT,
]
