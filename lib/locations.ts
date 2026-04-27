export interface Hospital {
  name: string
  type: string
  address?: string
}

export interface Location {
  slug: string
  name: string
  county: string
  distance: string
  population?: string
  seniorPopulation?: string
  description: string
  longDescription: string
  services: string[]
  nearbyHospitals: Hospital[]
  seniorCenters?: string[]
  keyNeighborhoods?: string[]
  zipCodes?: string[]
}

export const locations: Location[] = [
  {
    slug: "chicago",
    name: "Chicago",
    county: "Cook County",
    distance: "City Center",
    population: "2.7 million",
    seniorPopulation: "Over 350,000 residents 65+",
    description: "Comprehensive senior and medical transportation throughout Chicago's neighborhoods.",
    longDescription: "As Chicago's trusted transportation provider, we serve all 77 neighborhoods with door-to-door medical and senior transport. From the Loop to the Far South Side, our certified drivers know the city's hospitals, clinics, and senior centers. We navigate Chicago traffic so you can focus on your health.",
    services: ["Senior Medical Transport", "Senior Transportation", "Airport Pickups", "Private Events"],
    nearbyHospitals: [
      { name: "Northwestern Memorial Hospital", type: "Level I Trauma Center", address: "251 E Huron St, Chicago, IL 60611" },
      { name: "Rush University Medical Center", type: "Academic Medical Center", address: "1653 W Congress Pkwy, Chicago, IL 60612" },
      { name: "University of Chicago Medical Center", type: "Academic Medical Center", address: "5841 S Maryland Ave, Chicago, IL 60637" },
      { name: "Advocate Illinois Masonic Medical Center", type: "Full-Service Hospital", address: "836 W Wellington Ave, Chicago, IL 60657" },
      { name: "Stroger Hospital of Cook County", type: "Public Hospital", address: "1969 W Ogden Ave, Chicago, IL 60612" },
      { name: "Mount Sinai Hospital", type: "Community Hospital", address: "1500 S Fairfield Ave, Chicago, IL 60608" },
    ],
    seniorCenters: [
      "Chicago Department of Family and Support Services Senior Centers",
      "Catholic Charities Senior Services",
      "CJE SeniorLife",
      "Korean American Senior Center",
    ],
    keyNeighborhoods: [
      "Loop", "Lincoln Park", "Lakeview", "Hyde Park", "Rogers Park", 
      "Bridgeport", "Pilsen", "Chinatown", "Bronzeville", "Edgewater"
    ],
    zipCodes: ["60601", "60602", "60603", "60604", "60605", "60606", "60607", "60608", "60609", "60610"],
  },
  {
    slug: "naperville",
    name: "Naperville",
    county: "DuPage County",
    distance: "30 miles west",
    population: "150,000+",
    seniorPopulation: "Growing 55+ community",
    description: "Serving Naperville seniors and families with reliable medical and personal transportation.",
    longDescription: "Naperville consistently ranks among America's best places to live, and our transportation services help seniors maintain their independence in this vibrant community. We provide regular service to Edward Hospital, local dialysis centers, and specialty clinics throughout DuPage County. Many Naperville families trust us for recurring medical appointments.",
    services: ["Senior Medical Transport", "Senior Transportation", "Airport Pickups", "Private Events"],
    nearbyHospitals: [
      { name: "Edward Hospital", type: "Full-Service Hospital", address: "801 S Washington St, Naperville, IL 60540" },
      { name: "Edward-Elmhurst Health Naperville", type: "Outpatient Center", address: "801 S Washington St, Naperville, IL 60540" },
      { name: "DuPage Medical Group", type: "Multi-Specialty Clinic" },
      { name: "Linden Oaks Behavioral Health", type: "Mental Health Facility", address: "852 S West St, Naperville, IL 60540" },
      { name: "Northwestern Medicine Central DuPage Hospital", type: "Regional Medical Center", address: "25 N Winfield Rd, Winfield, IL 60190" },
    ],
    seniorCenters: [
      "Naperville Senior Center at 95th Street",
      "Ride Assist Naperville (RAN)",
      "DuPage Senior Citizens Council",
      "YMCA Active Older Adults Program",
    ],
    keyNeighborhoods: [
      "Downtown Naperville", "North Naperville", "South Naperville", 
      "Naperville Crossings", "Ashbury", "Cress Creek"
    ],
    zipCodes: ["60540", "60563", "60564", "60565"],
  },
  {
    slug: "oak-park",
    name: "Oak Park",
    county: "Cook County",
    distance: "10 miles west",
    population: "52,000+",
    seniorPopulation: "Median age 40.6",
    description: "Oak Park's trusted transportation service for medical appointments and senior care.",
    longDescription: "Oak Park's historic neighborhoods deserve transportation that respects their character. Our drivers provide careful, unhurried service perfect for the village's senior residents. We regularly serve Rush Oak Park Hospital, nearby Loyola facilities, and the many specialist offices along Lake Street and Oak Park Avenue.",
    services: ["Senior Medical Transport", "Senior Transportation", "Private Events"],
    nearbyHospitals: [
      { name: "Rush Oak Park Hospital", type: "Community Hospital", address: "520 S Maple Ave, Oak Park, IL 60302" },
      { name: "West Suburban Medical Center", type: "Full-Service Hospital", address: "3 Erie Ct, Oak Park, IL 60302" },
      { name: "Loyola Medicine", type: "Academic Medical Center", address: "2160 S 1st Ave, Maywood, IL 60153" },
      { name: "MacNeal Hospital", type: "Community Hospital", address: "3249 S Oak Park Ave, Berwyn, IL 60402" },
    ],
    seniorCenters: [
      "Oak Park Township Senior Services",
      "Mills Park Senior Center",
      "Oak Park Arms Retirement Community",
      "West Suburban Medical Center Senior Ride Program",
    ],
    keyNeighborhoods: [
      "Downtown Oak Park", "Frank Lloyd Wright Historic District", 
      "North Oak Park", "South Oak Park", "Ridgeland Common"
    ],
    zipCodes: ["60301", "60302", "60303", "60304"],
  },
  {
    slug: "evanston",
    name: "Evanston",
    county: "Cook County",
    distance: "12 miles north",
    population: "78,000+",
    seniorPopulation: "Median age 38, significant 65+ population",
    description: "Reliable senior and medical transportation serving Evanston and the North Shore.",
    longDescription: "Home to Northwestern University and NorthShore University HealthSystem, Evanston offers world-class medical facilities that we help connect with patients across the North Shore. Our Evanston service includes regular trips to NorthShore Evanston Hospital, Kellogg Cancer Center, and the many specialists serving this educated, health-conscious community.",
    services: ["Senior Medical Transport", "Senior Transportation", "Airport Pickups"],
    nearbyHospitals: [
      { name: "NorthShore University HealthSystem - Evanston Hospital", type: "Teaching Hospital", address: "2650 Ridge Ave, Evanston, IL 60201" },
      { name: "Kellogg Cancer Center", type: "Specialty Cancer Center", address: "2650 Ridge Ave, Evanston, IL 60201" },
      { name: "NorthShore Neurological Institute", type: "Specialty Center", address: "2650 Ridge Ave, Evanston, IL 60201" },
      { name: "Presence Saint Francis Hospital", type: "Community Hospital", address: "355 Ridge Ave, Evanston, IL 60202" },
    ],
    seniorCenters: [
      "Evanston/North Shore Senior Services",
      "Levy Senior Center",
      "Mather LifeWays",
      "Three Crowns Park",
    ],
    keyNeighborhoods: [
      "Downtown Evanston", "Central Evanston", "South Evanston", 
      "North Evanston", "Northwestern University Area"
    ],
    zipCodes: ["60201", "60202", "60203", "60204", "60208"],
  },
  {
    slug: "schaumburg",
    name: "Schaumburg",
    county: "Cook County",
    distance: "25 miles northwest",
    population: "78,000+",
    seniorPopulation: "16.7% aged 65+",
    description: "Professional transportation services for Schaumburg residents and visitors.",
    longDescription: "Schaumburg's central location in the northwest suburbs makes it a hub for medical appointments and senior services. With nearly 17% of residents over 65, reliable medical transportation is essential. We provide regular service to AMITA Health Alexian Brothers, Northwest Community Hospital, and the many medical offices in the Woodfield corridor.",
    services: ["Senior Medical Transport", "Senior Transportation", "Airport Pickups", "Private Events"],
    nearbyHospitals: [
      { name: "AMITA Health Alexian Brothers Medical Center", type: "Full-Service Hospital", address: "800 Biesterfield Rd, Elk Grove Village, IL 60007" },
      { name: "Northwest Community Hospital", type: "Regional Medical Center", address: "800 W Central Rd, Arlington Heights, IL 60005" },
      { name: "AMITA Health Alexian Brothers Behavioral Health", type: "Mental Health Facility", address: "1650 Moon Lake Blvd, Hoffman Estates, IL 60169" },
      { name: "Advocate Good Shepherd Hospital", type: "Community Hospital", address: "450 W Highway 22, Barrington, IL 60010" },
    ],
    seniorCenters: [
      "Schaumburg Township Senior Services",
      "Schaumburg Park District Active Adults",
      "Friendship Village of Schaumburg",
      "The Moorings of Arlington Heights",
    ],
    keyNeighborhoods: [
      "Woodfield Area", "Downtown Schaumburg", "North Schaumburg", 
      "South Schaumburg", "Olde Schaumburg Centre"
    ],
    zipCodes: ["60159", "60168", "60173", "60193", "60194", "60195", "60196"],
  },
  {
    slug: "aurora",
    name: "Aurora",
    county: "Kane County",
    distance: "40 miles west",
    population: "180,000+",
    seniorPopulation: "Growing senior population",
    description: "Aurora's dependable senior and medical transport with certified, caring drivers.",
    longDescription: "As Illinois' second-largest city, Aurora has diverse medical transportation needs. Our Aurora service connects residents to Rush Copley Medical Center, Ascension Mercy Medical Center, and specialty providers throughout Kane County. We understand Aurora's neighborhoods and provide efficient routes that minimize travel time for medical appointments.",
    services: ["Senior Medical Transport", "Senior Transportation", "Private Events"],
    nearbyHospitals: [
      { name: "Rush Copley Medical Center", type: "Full-Service Hospital", address: "2000 Ogden Ave, Aurora, IL 60504" },
      { name: "Ascension Mercy Medical Center", type: "Community Hospital", address: "1325 N Highland Ave, Aurora, IL 60506" },
      { name: "Northwestern Medicine Delnor Hospital", type: "Full-Service Hospital", address: "300 Randall Rd, Geneva, IL 60134" },
      { name: "Ascension Alexian Brothers Health System", type: "Health Network" },
    ],
    seniorCenters: [
      "Aurora Township Senior Services",
      "Prisco Community Center Senior Programs",
      "Fox Valley Park District Active Adults",
      "Senior Services Associates",
    ],
    keyNeighborhoods: [
      "Downtown Aurora", "North Aurora", "West Aurora", 
      "Fox Valley", "Orchard Valley"
    ],
    zipCodes: ["60502", "60503", "60504", "60505", "60506", "60507", "60568"],
  },
  {
    slug: "joliet",
    name: "Joliet",
    county: "Will County",
    distance: "45 miles southwest",
    population: "150,000+",
    seniorPopulation: "Growing 65+ community",
    description: "Serving Joliet and Will County with safe, reliable transportation services.",
    longDescription: "Joliet anchors Will County's healthcare infrastructure, and our transportation service helps seniors access the area's excellent medical facilities. We provide regular service to AMITA Health Saint Joseph Medical Center—which features a Geriatric-Accredited Emergency Department—Silver Cross Hospital, and the many rehabilitation and specialty centers serving Will County seniors.",
    services: ["Senior Medical Transport", "Senior Transportation", "Airport Pickups"],
    nearbyHospitals: [
      { name: "AMITA Health Saint Joseph Medical Center", type: "Geriatric-Accredited ED", address: "333 N Madison St, Joliet, IL 60435" },
      { name: "Silver Cross Hospital", type: "Full-Service Hospital", address: "1900 Silver Cross Blvd, New Lenox, IL 60451" },
      { name: "Presence Villa Franciscan", type: "Rehabilitation Center" },
      { name: "Will County Community Health Center", type: "Community Health Center" },
    ],
    seniorCenters: [
      "Will County Senior Services",
      "Joliet Township Senior Services",
      "Our Lady of Angels Retirement Home",
      "Brookdale Joliet",
    ],
    keyNeighborhoods: [
      "Downtown Joliet", "West Joliet", "East Joliet", 
      "Shorewood", "Crest Hill", "Plainfield"
    ],
    zipCodes: ["60431", "60432", "60433", "60434", "60435", "60436"],
  },
  {
    slug: "waukegan",
    name: "Waukegan",
    county: "Lake County",
    distance: "40 miles north",
    population: "89,000+",
    seniorPopulation: "Diverse senior community",
    description: "Lake County's trusted transportation for seniors and medical appointments.",
    longDescription: "Waukegan serves as the Lake County seat and medical hub for northern suburbs. Our Waukegan service connects seniors to Vista Medical Center, Advocate Condell Medical Center in Libertyville, and specialty providers throughout Lake County. We understand the needs of Waukegan's diverse senior community and provide respectful, patient service.",
    services: ["Senior Medical Transport", "Senior Transportation"],
    nearbyHospitals: [
      { name: "Vista Medical Center East", type: "Full-Service Hospital", address: "1324 N Sheridan Rd, Waukegan, IL 60085" },
      { name: "Vista Medical Center West", type: "Outpatient Center", address: "2615 Washington St, Waukegan, IL 60085" },
      { name: "Advocate Condell Medical Center", type: "Regional Medical Center", address: "801 S Milwaukee Ave, Libertyville, IL 60048" },
      { name: "Lake Forest Hospital", type: "Community Hospital", address: "660 N Westmoreland Rd, Lake Forest, IL 60045" },
    ],
    seniorCenters: [
      "Waukegan Township Senior Services",
      "Lake County Senior Services",
      "Catholic Charities Lake County Senior Services",
      "Lake County Health Department",
    ],
    keyNeighborhoods: [
      "Downtown Waukegan", "North Chicago", "Gurnee", 
      "Beach Park", "Zion", "Libertyville"
    ],
    zipCodes: ["60079", "60085", "60087", "60099"],
  },
  {
    slug: "arlington-heights",
    name: "Arlington Heights",
    county: "Cook County",
    distance: "25 miles northwest",
    population: "76,000+",
    seniorPopulation: "AARP Age-Friendly Community",
    description: "Professional senior and medical transport serving Arlington Heights.",
    longDescription: "Arlington Heights is certified as an AARP Age-Friendly Community, recognizing its commitment to senior residents. The Arlington Heights Senior Center serves as a hub for 55+ residents, and our transportation service helps connect seniors to Northwest Community Hospital, Advocate Lutheran General, and medical specialists throughout the northwest suburbs.",
    services: ["Senior Medical Transport", "Senior Transportation", "Airport Pickups"],
    nearbyHospitals: [
      { name: "Northwest Community Hospital", type: "Regional Medical Center", address: "800 W Central Rd, Arlington Heights, IL 60005" },
      { name: "Advocate Lutheran General Hospital", type: "Level I Trauma Center", address: "1775 Dempster St, Park Ridge, IL 60068" },
      { name: "AMITA Health Center for Mental Health", type: "Mental Health Facility" },
      { name: "Alexian Brothers Rehabilitation Hospital", type: "Rehabilitation Center" },
    ],
    seniorCenters: [
      "Arlington Heights Senior Center",
      "Arlington Heights Memorial Library Senior Programs",
      "Arlington Heights Park District Senior Programs",
      "Northwest Community Healthcare Senior Services",
    ],
    keyNeighborhoods: [
      "Downtown Arlington Heights", "North Arlington Heights", 
      "South Arlington Heights", "Rolling Meadows", "Mount Prospect"
    ],
    zipCodes: ["60004", "60005", "60006"],
  },
  {
    slug: "skokie",
    name: "Skokie",
    county: "Cook County",
    distance: "15 miles north",
    population: "67,000+",
    seniorPopulation: "Large senior population",
    description: "Trusted senior and medical transportation serving Skokie and surrounding communities.",
    longDescription: "Skokie's diverse community includes a significant senior population with varied medical needs. We provide regular service to NorthShore Skokie Hospital, the many specialist offices along Old Orchard Road, and Chicago medical centers easily accessed from Skokie. Our drivers are experienced with the needs of Skokie's multicultural senior community.",
    services: ["Senior Medical Transport", "Senior Transportation", "Airport Pickups"],
    nearbyHospitals: [
      { name: "NorthShore Skokie Hospital", type: "Community Hospital", address: "9600 Gross Point Rd, Skokie, IL 60076" },
      { name: "Rush North Shore Medical Center", type: "Full-Service Hospital", address: "9600 Gross Point Rd, Skokie, IL 60076" },
      { name: "Glenbrook Hospital", type: "Community Hospital", address: "2100 Pfingsten Rd, Glenview, IL 60026" },
      { name: "Advocate Lutheran General Hospital", type: "Level I Trauma Center", address: "1775 Dempster St, Park Ridge, IL 60068" },
    ],
    seniorCenters: [
      "Skokie Senior Services",
      "Council for Jewish Elderly (CJE)",
      "Lieberman Center",
      "North Shore Senior Center",
    ],
    keyNeighborhoods: [
      "Downtown Skokie", "Old Orchard", "West Skokie", 
      "East Skokie", "Lincolnwood"
    ],
    zipCodes: ["60076", "60077"],
  },
  {
    slug: "cicero",
    name: "Cicero",
    county: "Cook County",
    distance: "8 miles west",
    population: "81,000+",
    seniorPopulation: "Growing Hispanic senior community",
    description: "Bilingual senior and medical transportation serving Cicero and Berwyn.",
    longDescription: "Cicero and neighboring Berwyn have vibrant communities with growing senior populations. Our bilingual drivers understand the needs of Spanish-speaking seniors and provide comfortable, respectful service. We connect residents to MacNeal Hospital, Loyola facilities, and the many Spanish-speaking medical providers serving the community.",
    services: ["Senior Medical Transport", "Senior Transportation", "Private Events"],
    nearbyHospitals: [
      { name: "MacNeal Hospital", type: "Full-Service Hospital", address: "3249 S Oak Park Ave, Berwyn, IL 60402" },
      { name: "Loyola University Medical Center", type: "Academic Medical Center", address: "2160 S 1st Ave, Maywood, IL 60153" },
      { name: "West Suburban Medical Center", type: "Community Hospital", address: "3 Erie Ct, Oak Park, IL 60302" },
      { name: "Gottlieb Memorial Hospital", type: "Community Hospital", address: "701 W North Ave, Melrose Park, IL 60160" },
    ],
    seniorCenters: [
      "Cicero Senior Center",
      "Cicero Township Senior Services",
      "Berwyn Senior Center",
      "Latino Aging Services",
    ],
    keyNeighborhoods: [
      "Downtown Cicero", "North Cicero", "South Cicero", 
      "Berwyn", "Stickney"
    ],
    zipCodes: ["60804", "60650"],
  },
  {
    slug: "orland-park",
    name: "Orland Park",
    county: "Cook County",
    distance: "25 miles southwest",
    population: "60,000+",
    seniorPopulation: "Growing 55+ community",
    description: "Southwest suburban senior and medical transportation with professional service.",
    longDescription: "Orland Park serves as a medical hub for the southwest suburbs, home to Advocate Christ Medical Center—one of the region's largest hospitals. Our service connects seniors to Christ Medical Center, Silver Cross Hospital, and the extensive network of specialists serving this growing community. We also serve neighboring Tinley Park and Oak Lawn.",
    services: ["Senior Medical Transport", "Senior Transportation", "Airport Pickups"],
    nearbyHospitals: [
      { name: "Advocate Christ Medical Center", type: "Level I Trauma Center", address: "4440 W 95th St, Oak Lawn, IL 60453" },
      { name: "Silver Cross Hospital", type: "Full-Service Hospital", address: "1900 Silver Cross Blvd, New Lenox, IL 60451" },
      { name: "Palos Health", type: "Community Hospital", address: "12251 S 80th Ave, Palos Heights, IL 60463" },
      { name: "Advocate South Suburban Hospital", type: "Community Hospital", address: "17800 S Kedzie Ave, Hazel Crest, IL 60429" },
    ],
    seniorCenters: [
      "Orland Township Senior Services",
      "Orland Park Recreation Senior Programs",
      "Tinley Park Senior Center",
      "Oak Lawn Senior Services",
    ],
    keyNeighborhoods: [
      "Downtown Orland Park", "Orland Hills", "Tinley Park", 
      "Oak Lawn", "Palos Heights", "Homer Glen"
    ],
    zipCodes: ["60462", "60467", "60477"],
  },
]

export const serviceTypes = [
  {
    slug: "senior-medical-transport",
    name: "Senior Medical Transport",
    description: "Non-emergency medical transportation with door-to-door assistance for dialysis, chemotherapy, rehabilitation, and routine appointments.",
  },
  {
    slug: "senior-transportation",
    name: "Senior Transportation",
    description: "Caring, reliable rides for seniors with trained drivers for shopping, social visits, and personal errands.",
  },
  {
    slug: "airport-pickup",
    name: "Airport Pickup",
    description: "Professional O'Hare and Midway airport transportation with flight tracking and meet-and-greet service.",
  },
  {
    slug: "private-events",
    name: "Private Events",
    description: "Group transportation for family gatherings, company outings, and special occasions.",
  },
]

export function getLocation(slug: string): Location | undefined {
  return locations.find(loc => loc.slug === slug)
}

export function getAllLocationSlugs(): string[] {
  return locations.map(loc => loc.slug)
}

export function getPopularDestinations(): Location[] {
  const popularSlugs = ["chicago", "naperville", "oak-park", "evanston", "schaumburg", "airport-pickup"]
  // Note: "airport-pickup" might be a service, but let's see if it's in locations.
  // Actually, let's just pick the first 6 from locations for now if slugs don't match.
  return locations.slice(0, 6)
}
