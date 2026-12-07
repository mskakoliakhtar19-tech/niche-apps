// NICHE APPS
// Bangladesh All 64 Districts

const districts = [

    // Dhaka Division
    {id: 1, division: "Dhaka", name: "ঢাকা"},
    {id: 2, division: "Dhaka", name: "ফরিদপুর"},
    {id: 3, division: "Dhaka", name: "গাজীপুর"},
    {id: 4, division: "Dhaka", name: "গোপালগঞ্জ"},
    {id: 5, division: "Dhaka", name: "কিশোরগঞ্জ"},
    {id: 6, division: "Dhaka", name: "মাদারীপুর"},
    {id: 7, division: "Dhaka", name: "মানিকগঞ্জ"},
    {id: 8, division: "Dhaka", name: "মুন্সীগঞ্জ"},
    {id: 9, division: "Dhaka", name: "নারায়ণগঞ্জ"},
    {id: 10, division: "Dhaka", name: "নরসিংদী"},
    {id: 11, division: "Dhaka", name: "রাজবাড়ী"},
    {id: 12, division: "Dhaka", name: "শরীয়তপুর"},
    {id: 13, division: "Dhaka", name: "টাঙ্গাইল"},

    // Chattogram Division
    {id: 14, division: "Chattogram", name: "চট্টগ্রাম"},
    {id: 15, division: "Chattogram", name: "কক্সবাজার"},
    {id: 16, division: "Chattogram", name: "কুমিল্লা"},
    {id: 17, division: "Chattogram", name: "ব্রাহ্মণবাড়িয়া"},
    {id: 18, division: "Chattogram", name: "চাঁদপুর"},
    {id: 19, division: "Chattogram", name: "ফেনী"},
    {id: 20, division: "Chattogram", name: "লক্ষ্মীপুর"},
    {id: 21, division: "Chattogram", name: "নোয়াখালী"},
    {id: 22, division: "Chattogram", name: "রাঙ্গামাটি"},
    {id: 23, division: "Chattogram", name: "খাগড়াছড়ি"},
    {id: 24, division: "Chattogram", name: "বান্দরবান"},

    // Rajshahi Division
    {id: 25, division: "Rajshahi", name: "রাজশাহী"},
    {id: 26, division: "Rajshahi", name: "বগুড়া"},
    {id: 27, division: "Rajshahi", name: "জয়পুরহাট"},
    {id: 28, division: "Rajshahi", name: "নওগাঁ"},
    {id: 29, division: "Rajshahi", name: "নাটোর"},
    {id: 30, division: "Rajshahi", name: "চাঁপাইনবাবগঞ্জ"},
    {id: 31, division: "Rajshahi", name: "পাবনা"},
    {id: 32, division: "Rajshahi", name: "সিরাজগঞ্জ"},

    // Khulna Division
    {id: 33, division: "Khulna", name: "খুলনা"},
    {id: 34, division: "Khulna", name: "বাগেরহাট"},
    {id: 35, division: "Khulna", name: "চুয়াডাঙ্গা"},
    {id: 36, division: "Khulna", name: "যশোর"},
    {id: 37, division: "Khulna", name: "ঝিনাইদহ"},
    {id: 38, division: "Khulna", name: "কুষ্টিয়া"},
    {id: 39, division: "Khulna", name: "মাগুরা"},
    {id: 40, division: "Khulna", name: "মেহেরপুর"},
    {id: 41, division: "Khulna", name: "নড়াইল"},
    {id: 42, division: "Khulna", name: "সাতক্ষীরা"},

    // Barishal Division
    {id: 43, division: "Barishal", name: "বরিশাল"},
    {id: 44, division: "Barishal", name: "বরগুনা"},
    {id: 45, division: "Barishal", name: "ভোলা"},
    {id: 46, division: "Barishal", name: "ঝালকাঠি"},
    {id: 47, division: "Barishal", name: "পটুয়াখালী"},
    {id: 48, division: "Barishal", name: "পিরোজপুর"},

    // Sylhet Division
    {id: 49, division: "Sylhet", name: "সিলেট"},
    {id: 50, division: "Sylhet", name: "হবিগঞ্জ"},
    {id: 51, division: "Sylhet", name: "মৌলভীবাজার"},
    {id: 52, division: "Sylhet", name: "সুনামগঞ্জ"},

    // Rangpur Division
    {id: 53, division: "Rangpur", name: "রংপুর"},
    {id: 54, division: "Rangpur", name: "দিনাজপুর"},
    {id: 55, division: "Rangpur", name: "গাইবান্ধা"},
    {id: 56, division: "Rangpur", name: "কুড়িগ্রাম"},
    {id: 57, division: "Rangpur", name: "লালমনিরহাট"},
    {id: 58, division: "Rangpur", name: "নীলফামারী"},
    {id: 59, division: "Rangpur", name: "পঞ্চগড়"},
    {id: 60, division: "Rangpur", name: "ঠাকুরগাঁও"},

    // Mymensingh Division
    {id: 61, division: "Mymensingh", name: "ময়মনসিংহ"},
    {id: 62, division: "Mymensingh", name: "জামালপুর"},
    {id: 63, division: "Mymensingh", name: "নেত্রকোনা"},
    {id: 64, division: "Mymensingh", name: "শেরপুর"}

];

// Export district data
if (typeof module !== "undefined") {
    module.exports = districts;
}
