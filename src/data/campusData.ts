export interface CampusInfo {
  category: string;
  data: Record<string, any>;
}

export const campusData: CampusInfo[] = [
  {
    category: "schedule",
    data: {
      classSchedule: [
        { course: "CS 101", time: "9:00 AM - 10:30 AM", location: "Tech Building 201", days: ["Monday", "Wednesday", "Friday"] },
        { course: "Math 201", time: "11:00 AM - 12:30 PM", location: "Science Hall 150", days: ["Tuesday", "Thursday"] },
        { course: "English 102", time: "2:00 PM - 3:30 PM", location: "Liberal Arts 305", days: ["Monday", "Wednesday", "Friday"] },
      ],
      examSchedule: [
        { course: "CS 101", date: "2024-12-15", time: "9:00 AM", location: "Tech Building 201" },
        { course: "Math 201", date: "2024-12-17", time: "2:00 PM", location: "Science Hall 150" },
      ],
    },
  },
  {
    category: "dining",
    data: {
      diningHalls: [
        {
          name: "Central Dining Hall",
          hours: "7:00 AM - 10:00 PM",
          location: "Student Union Building",
          menu: ["Pizza", "Burgers", "Salad Bar", "Vegetarian Options"],
        },
        {
          name: "Cafe Express",
          hours: "7:00 AM - 7:00 PM",
          location: "Library Ground Floor",
          menu: ["Coffee", "Sandwiches", "Pastries", "Light Snacks"],
        },
        {
          name: "Food Court",
          hours: "11:00 AM - 9:00 PM",
          location: "Recreation Center",
          menu: ["Asian Cuisine", "Mexican Food", "Italian", "Grill"],
        },
      ],
    },
  },
  {
    category: "library",
    data: {
      mainLibrary: {
        name: "University Main Library",
        hours: "24/7 during semester",
        services: [
          "Book lending",
          "Research assistance",
          "Computer lab",
          "Study rooms",
          "Printing services",
          "Interlibrary loans",
        ],
        floors: {
          "Ground Floor": "Information desk, computer lab, cafe",
          "Second Floor": "General collection, study areas",
          "Third Floor": "Research collections, quiet study",
          "Fourth Floor": "Special collections, group study rooms",
        },
      },
      departmentalLibraries: [
        { name: "Science Library", location: "Science Building", hours: "8:00 AM - 11:00 PM" },
        { name: "Law Library", location: "Law School", hours: "6:00 AM - 12:00 AM" },
      ],
    },
  },
  {
    category: "facilities",
    data: {
      academicBuildings: [
        { name: "Technology Building", departments: ["Computer Science", "Engineering"], rooms: "100-400" },
        { name: "Science Hall", departments: ["Biology", "Chemistry", "Physics"], rooms: "100-300" },
        { name: "Liberal Arts Building", departments: ["English", "History", "Philosophy"], rooms: "200-500" },
      ],
      recreation: {
        gym: {
          name: "Campus Recreation Center",
          hours: "5:00 AM - 11:00 PM",
          facilities: ["Weight room", "Cardio equipment", "Basketball courts", "Swimming pool", "Rock climbing wall"],
        },
        sportsFields: ["Football field", "Soccer field", "Tennis courts", "Track and field"],
      },
      parking: [
        { lot: "Student Lot A", location: "Near dormitories", spaces: 200, cost: "$50/semester" },
        { lot: "Faculty Lot B", location: "Academic buildings", spaces: 100, cost: "$100/semester" },
        { lot: "Visitor Parking", location: "Administration building", cost: "$2/hour" },
      ],
    },
  },
  {
    category: "administrative",
    data: {
      registrar: {
        location: "Administration Building, Room 101",
        hours: "8:00 AM - 5:00 PM",
        services: ["Course registration", "Transcripts", "Grade changes", "Graduation verification"],
      },
      financialAid: {
        location: "Student Services Building, Room 205",
        hours: "9:00 AM - 4:00 PM",
        services: ["FAFSA assistance", "Scholarship information", "Loan counseling", "Work-study programs"],
      },
      studentServices: {
        location: "Student Union, Second Floor",
        hours: "8:00 AM - 6:00 PM",
        services: ["ID card services", "Housing assistance", "Health services", "Counseling"],
      },
    },
  },
];

export const findRelevantInfo = (query: string): string => {
  const lowerQuery = query.toLowerCase();
  
  // Schedule queries
  if (lowerQuery.includes("schedule") || lowerQuery.includes("class") || lowerQuery.includes("course")) {
    const scheduleData = campusData.find(d => d.category === "schedule")?.data;
    if (scheduleData?.classSchedule) {
      return `Here's your class schedule:\n\n${scheduleData.classSchedule
        .map((c: any) => `${c.course}: ${c.time} at ${c.location} (${c.days.join(", ")})`)
        .join("\n")}`;
    }
  }
  
  // Dining queries
  if (lowerQuery.includes("dining") || lowerQuery.includes("food") || lowerQuery.includes("eat") || lowerQuery.includes("meal")) {
    const diningData = campusData.find(d => d.category === "dining")?.data;
    if (diningData?.diningHalls) {
      return `Campus dining options:\n\n${diningData.diningHalls
        .map((hall: any) => `🍽️ ${hall.name}\n⏰ Hours: ${hall.hours}\n📍 Location: ${hall.location}\n🥘 Menu: ${hall.menu.join(", ")}`)
        .join("\n\n")}`;
    }
  }
  
  // Library queries
  if (lowerQuery.includes("library") || lowerQuery.includes("book") || lowerQuery.includes("study")) {
    const libraryData = campusData.find(d => d.category === "library")?.data;
    if (libraryData?.mainLibrary) {
      return `📚 ${libraryData.mainLibrary.name}\n⏰ Hours: ${libraryData.mainLibrary.hours}\n\n🔧 Services:\n${libraryData.mainLibrary.services.join("\n• ")}\n\n🏢 Floor Guide:\n${Object.entries(libraryData.mainLibrary.floors)
        .map(([floor, desc]) => `${floor}: ${desc}`)
        .join("\n")}`;
    }
  }
  
  // Facilities/Buildings queries
  if (lowerQuery.includes("building") || lowerQuery.includes("facility") || lowerQuery.includes("gym") || lowerQuery.includes("parking")) {
    const facilitiesData = campusData.find(d => d.category === "facilities")?.data;
    if (facilitiesData) {
      if (lowerQuery.includes("gym") || lowerQuery.includes("rec") || lowerQuery.includes("exercise")) {
        return `🏋️ ${facilitiesData.recreation.gym.name}\n⏰ Hours: ${facilitiesData.recreation.gym.hours}\n\n🏃 Facilities:\n• ${facilitiesData.recreation.gym.facilities.join("\n• ")}`;
      }
      if (lowerQuery.includes("parking")) {
        return `🚗 Campus Parking:\n\n${facilitiesData.parking
          .map((lot: any) => `${lot.lot}\n📍 ${lot.location}\n🚙 ${lot.spaces ? `${lot.spaces} spaces` : ""}\n💰 ${lot.cost}`)
          .join("\n\n")}`;
      }
      return `🏢 Academic Buildings:\n\n${facilitiesData.academicBuildings
        .map((building: any) => `${building.name}\n📚 Departments: ${building.departments.join(", ")}\n🚪 Rooms: ${building.rooms}`)
        .join("\n\n")}`;
    }
  }
  
  // Administrative queries
  if (lowerQuery.includes("admin") || lowerQuery.includes("register") || lowerQuery.includes("financial") || lowerQuery.includes("transcript")) {
    const adminData = campusData.find(d => d.category === "administrative")?.data;
    if (adminData) {
      return `🏛️ Administrative Services:\n\n📋 Registrar's Office\n📍 ${adminData.registrar.location}\n⏰ ${adminData.registrar.hours}\n🔧 Services: ${adminData.registrar.services.join(", ")}\n\n💰 Financial Aid\n📍 ${adminData.financialAid.location}\n⏰ ${adminData.financialAid.hours}\n🔧 Services: ${adminData.financialAid.services.join(", ")}\n\n🎓 Student Services\n📍 ${adminData.studentServices.location}\n⏰ ${adminData.studentServices.hours}\n🔧 Services: ${adminData.studentServices.services.join(", ")}`;
    }
  }
  
  // Default response
  return "I can help you with information about class schedules, dining halls, library services, campus facilities, and administrative procedures. What would you like to know?";
};