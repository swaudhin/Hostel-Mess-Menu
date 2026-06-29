// menu.js — Full weekly mess menu data for ITER Boys Hostel Summer 2026

const MENU = {
  MON: {
    breakfast: ["Chole Bhature (2 pcs)", "Coffee"],
    lunch:     ["Rice", "Roti", "Pakhal", "Dalma", "Aloo Karela Chips", "Dahi Salad", "Badi Chura"],
    snacks:    ["Dahi Vada (2 nos)", "Aludum", "Onion", "And Seu", "Tea"],
    dinner:    ["Rice", "Roti", "Dal", "Egg Masala / Chana Masala", "Jeera Aloo Bhaja", "Sweet Curd", "Salad"]
  },
  TUE: {
    breakfast: ["Idli (2 pc big) + Bada (2 pc big)", "Ghuguni", "Coconut & Ground Nut Chutney", "Tea"],
    lunch:     ["Rice", "Roti", "Pakhal", "Dal", "Chicken Aloo Kasa / Paneer Capsicum Masala", "Dahi Kadhi with Pakodi", "Allo Tomato Bharata"],
    snacks:    ["Pampdi Chat", "Seu", "Dahi Pudina Chutney", "Onion", "Coffee"],
    dinner:    ["Rice", "Roti", "Dal", "Egg Do Piza / Jack-Fruit Aloo Masala", "Vendi Bhaja", "Salad", "Rasagola"]
  },
  WED: {
    breakfast: ["Masala Upma", "Guguni", "Coconut & Ground Nut Chutney", "Tea"],
    lunch:     ["Rice", "Roti", "Pakhal", "Dal", "Fish Kalia / Mushroom & Green Peas Masala", "Kalera Aloo Bhaja", "Raw Mango Chutney / Amba Khata / Dahi Ambula Rai"],
    snacks:    ["Creambun with Milkshake"],
    dinner:    ["Chicken (2 pcs @150gm) Dum Biriyani", "Raita", "Lassi 1 Pkt 150ml", "— OR —", "Veg Dum Biriyani with Kadai Paneer", "Raita", "Lassi 1 Pkt 150ml"]
  },
  THS: {
    breakfast: ["Idli (2 pc big) + Bada (2 pc big)", "Ghuguni", "Coconut & Ground Nut Chutney", "Coffee"],
    lunch:     ["Rice", "Roti", "Pakhal", "Moong Dal", "Egg Curry / Aloo Baigana", "Drumstick Badi Besara", "Jhudunga Bhaja", "Dahi Salad"],
    snacks:    ["Vada Pav", "Fried Chilli", "Pudina Chutney", "Tea"],
    dinner:    ["Rice", "Roti", "Dal", "Fish Masala / Potal Paneer Khruma", "Finger Chips", "Rice Khiri", "Salad"]
  },
  FRI: {
    breakfast: ["Bread (4 pcs)", "Boiled Egg 1 pcs / 1 Pkt Banana", "Jam (1 Pkt)", "Coffee"],
    lunch:     ["Rice", "Roti", "Pakhal", "Dal", "Chicken Home Style with Aloo / Kadie Veg with Paneer and Mushroom", "Allo Kalera Bhaja", "Dahi Salad"],
    snacks:    ["Allochop (4 pcs)", "Tomato Ketchup 1 Pkt", "Tea"],
    dinner:    ["Rice", "Roti", "Dal", "Egg Curry / Veg Kofta", "Chilli Soya", "Papad", "Gulabjamun"]
  },
  SAT: {
    breakfast: ["Poha", "Dry Guguni", "Sew and Onion", "1 pcs Banana", "Coffee"],
    lunch:     ["Rice", "Roti", "Pakhal", "Alu Fish Besera / Potal Kasa", "Dahi Vendi / Baigana", "Salad"],
    snacks:    ["Aloo Samosha (2 pcs)", "Pudina Chutney", "Tea"],
    dinner:    ["Rice", "Roti", "Dal", "Hyderabadi Chicken / Mushroom Do Pizza", "Dry Kala Chana", "Papad", "Semei Khiri"]
  },
  SUN: {
    breakfast: ["Onion Masala Dosa (1 pc)", "Sambar", "Coconut & Ground Nut Chutney", "Tea"],
    lunch:     ["Chicken (2 pcs @150gm) Dum Biriyani with 1 pc Allo", "Raita", "Papad", "— OR —", "Veg Dum Biriyani with 1 pc Allo", "Chili Paneer", "Raita", "Papad"],
    snacks:    ["Oreo Biscuits", "Coffee"],
    dinner:    ["Rice", "Roti", "Dal", "Egg Curry / Veg Kofta", "Dry Rajma", "Salad", "Icecream", "— SPECIAL (2nd & 4th Week) —", "Rice Puri-4 pcs", "Dalfry", "Dahibara", "Dry Rajma", "Egg Manchurian / Egg Chili / Veg Manchurian (6 pcs)", "Salad", "Icecream"]
  }
};

// Day keys in order
const DAYS_ORDER = ["MON", "TUE", "WED", "THS", "FRI", "SAT", "SUN"];
const DAY_NAMES  = {
  MON: "Monday",
  TUE: "Tuesday",
  WED: "Wednesday",
  THS: "Thursday",
  FRI: "Friday",
  SAT: "Saturday",
  SUN: "Sunday"
};

// Meal time windows: [startHour*60+startMin, endHour*60+endMin]
// Breakfast ends at 9:30 on Sunday, 9:15 on all other days
const isSunday = new Date().getDay() === 0;
const MEAL_WINDOWS = [
  { key: "breakfast", label: "Breakfast", icon: "🌅", start:  7*60+30,   end: isSunday ? 9*60+30 : 9*60+15  },
  { key: "lunch",     label: "Lunch",     icon: "☀️",  start: 12*60+30,   end: 14*60+30  },
  { key: "snacks",    label: "Snacks",    icon: "🍵",  start: 17*60+30,   end: 19*60+45  },
  { key: "dinner",    label: "Dinner",    icon: "🌙",  start: 20*60+30,   end: 22*60     }
];
