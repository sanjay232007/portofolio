import type { Project } from "@/types/portfolio";

const records: Project[] = [
  {
    slug: "movie-finder",
    title: "Movie Finder",
    category: "Full-stack web development",
    description: "A movie discovery app that pairs a searchable TMDB catalog with a trending list built from search activity.",
    tools: ["React", "Vite", "JavaScript", "TMDB API", "Appwrite"],
    illustration: "movie",
    publication: "published",
    status: "Source reviewed",
    repository: { url: "https://github.com/sanjay232007/movie_Finder", verification: "verified" },
    revision: "939434a092855f4e5fde6702dbaeaae7188c525a",
    problem: "Someone browsing popular films and someone typing a specific title need different results. Fetching on every keystroke also sends requests for unfinished titles.",
    goal: "Keep browsing and search in a single view, then give visitors a way to discover titles that people have searched for.",
    workflow: ["React search field", "Debounced query", "TMDB results", "Movie cards"],
    features: [
      { title: "Browse or search", detail: "An empty query requests popular movies from TMDB’s discovery endpoint. A title switches the request to movie search.", verification: "verified" },
      { title: "Request feedback", detail: "React tracks loading, results and error messages separately. The interface renders a spinner while the request is pending.", verification: "verified" },
      { title: "Trending searches", detail: "Appwrite stores search terms with the first matching movie. A repeat search increments the count. The trending query reads the five highest counts.", verification: "verified" },
    ],
    challenge: "A one-second debounce separates the text shown in the field from the query sent to TMDB. This reduces requests while typing, at the cost of a short wait after the last keystroke.",
    takeaway: "The input, the last submitted query and its results can all describe different moments. Giving each its own state makes the data flow easier to follow.",
    next: "Test overlapping requests under a slow connection and check how concurrent updates affect the search counts.",
  },
  {
    slug: "hand-gesture-cursor",
    title: "Hand Gesture Cursor",
    category: "Computer vision & automation",
    description: "A Python experiment that translates webcam hand landmarks into cursor movement, clicks, dragging and scrolling.",
    tools: ["Python", "OpenCV", "MediaPipe", "NumPy", "PyAutoGUI"],
    illustration: "gesture",
    publication: "published",
    status: "Source reviewed",
    repository: { url: "https://github.com/sanjay232007/hand_gestures", verification: "verified" },
    revision: "9fa77b7716b272b499b7d7ee8834ecc52fcdd49d",
    problem: "Small changes in fingertip position can make a pointer shake. A gesture held across several camera frames can also trigger repeated clicks.",
    goal: "Map a comfortable hand movement to the full screen while keeping pointer motion and intentional gestures distinct.",
    workflow: ["OpenCV frame", "MediaPipe landmarks", "Gesture rules", "PyAutoGUI action"],
    features: [
      { title: "Landmark tracking", detail: "OpenCV reads webcam frames. MediaPipe supplies hand landmarks, including the fingertips used by the controller.", verification: "verified" },
      { title: "Screen mapping", detail: "NumPy interpolates a camera region into display coordinates. The controller smooths the target and clamps it to screen bounds.", verification: "verified" },
      { title: "Gesture controls", detail: "Finger positions and distances select left click, right click, drag or scroll. The controller releases a held drag when tracking is lost.", verification: "verified" },
    ],
    challenge: "The cursor moves one fifth of the remaining distance toward each target. That damps small fluctuations but can introduce lag. Separate click and scroll cooldowns limit repeated events.",
    takeaway: "Motion is continuous, but a click is a discrete event. Smoothing coordinates and timing gesture events separately lets each behavior be tuned independently.",
    next: "Compare smoothing settings at different frame rates and test gesture thresholds across camera distances and lighting conditions.",
  },
];

export const projects = records.filter(project => project.publication === "published");
