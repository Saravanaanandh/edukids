export type Language = "en" | "ta";

export const TRANSLATIONS = {
    // General
    GREETING: {
        en: "Hello friend! Let's play math!",
        ta: "வணக்கம் நண்பா! கணிதம் விளையாடலாம்!",
    },
    CORRECT: {
        en: "Yay! That is correct!",
        ta: "சரி! அது சரியான விடை!",
    },
    TRY_AGAIN: {
        en: "Oops, try again!",
        ta: "அச்சச்சோ, மீண்டும் முயற்சி செய்!",
    },
    HOME: {
        en: "Home",
        ta: "முகப்பு",
    },
    RESET: {
        en: "Reset",
        ta: "திரும்பவும்",
    },

    // Counting
    COUNT_INSTRUCTION: {
        en: "Tap the screen to count apples!",
        ta: "ஆப்பிள்களை எண்ண திரையைத் தொடவும்!",
    },
    COUNT_SUCCESS: {
        en: "Great job! You counted them all!",
        ta: "சிறப்பு! நீங்கள் அனைத்தையும் எண்ணிவிட்டீர்கள்!",
    },
    APPLES: {
        en: "Apples",
        ta: "ஆப்பிள்கள்",
    },

    // Shapes
    FIND_SHAPE: {
        en: "Find the ",
        ta: "கண்டுபிடி: ",
    },
    SHAPE_BOX: { en: "Box", ta: "பெட்டி" },
    SHAPE_SPHERE: { en: "Ball", ta: "பந்து" },
    SHAPE_CONE: { en: "Cone", ta: "கூம்பு" },
    COLOR_RED: { en: "Red", ta: "சிவப்பு" },
    COLOR_BLUE: { en: "Blue", ta: "நீலம்" },
    COLOR_GREEN: { en: "Green", ta: "பச்சை" },
    COLOR_YELLOW: { en: "Yellow", ta: "மஞ்சள்" },

    // Compare
    COMPARE_INSTRUCTION: {
        en: "Tap the ",
        ta: "தொடவும்: ",
    },
    // Numbers
    NUMBERS: {
        1: { en: "One", ta: "ஒன்று" },
        2: { en: "Two", ta: "இரண்டு" },
        3: { en: "Three", ta: "மூன்று" },
        4: { en: "Four", ta: "நான்கு" },
        5: { en: "Five", ta: "ஐந்து" },
        6: { en: "Six", ta: "ஆறு" },
        7: { en: "Seven", ta: "ஏழு" },
        8: { en: "Eight", ta: "எட்டு" },
        9: { en: "Nine", ta: "ஒன்பது" },
        10: { en: "Ten", ta: "பத்து" },
    },
    BIGGER: { en: "Bigger", ta: "பெரிய" },
    SMALLER: { en: "Smaller", ta: "சிறிய" },
    ONE: { en: " one!", ta: "!" }, // Suffix often not needed in Tamil adjacency or handled differently

    // Home Page
    TITLE: { en: "Math Playground!", ta: "கணித விளையாட்டு மைதானம்!" },
    SUBTITLE: { en: "Let's play and learn together!", ta: "ஒன்றாக விளையாடி கற்போம்!" },
    GAME_COUNTING: { en: "Counting", ta: "எண்ணுதல்" },
    GAME_SHAPES: { en: "Shapes", ta: "வடிவங்கள்" },
    GAME_COMPARE: { en: "Big vs Small", ta: "பெரியது vs சிறியது" },
};

/**
 * Helper to get text. 
 * If key doesn't exist, returns key.
 */
export function getTrans(key: keyof typeof TRANSLATIONS, lang: Language): string {
    // @ts-ignore
    return TRANSLATIONS[key]?.[lang] || key;
}
