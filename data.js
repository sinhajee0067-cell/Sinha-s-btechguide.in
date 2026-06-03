const collegeData = {
  colleges: [
    {
      id: "iit-bombay",
      name: "Indian Institute of Technology Bombay (IITB)",
      shortName: "IIT Bombay",
      type: "IIT",
      tier: "top",
      nirfRank: 3,
      location: "Mumbai, Maharashtra",
      fees: 230000,
      averagePackage: 23.5,
      highestPackage: 168.0,
      campusSize: "550 Acres",
      hostels: "17 Hostels, Gyms, High-speed Wi-Fi, lakeside views",
      topRecruiters: ["Google", "Microsoft", "Qualcomm", "TATA", "Intel", "Uber"],
      keySpecs: ["Lake-side Campus", "World-class Labs", "Society for Innovation (SINE)", "Techfest"],
      about: "Established in 1958, IIT Bombay is a global leader in engineering education and research. Located in Powai, Mumbai, it boasts a scenic campus and outstanding academic programs.",
      reviews: [
        {
          id: "r-iitb-1",
          reviewer: "Aditya Sharma",
          batch: "B.Tech CSE (Batch of 2025)",
          rating: 4.8,
          title: "Unmatched Academic and Coding Culture",
          academics: 5,
          placement: 5,
          infrastructure: 4,
          studentLife: 5,
          text: "IIT Bombay has the best coding culture in India. Professors are top-notch. Placements are stellar."
        }
      ]
    },
    {
      id: "iit-delhi",
      name: "Indian Institute of Technology Delhi (IITD)",
      shortName: "IIT Delhi",
      type: "IIT",
      tier: "top",
      nirfRank: 2,
      location: "New Delhi, Delhi",
      fees: 225000,
      averagePackage: 21.9,
      highestPackage: 150.0,
      campusSize: "320 Acres",
      hostels: "14 Hostels, Mess serving diverse food, Indoor Sports",
      topRecruiters: ["Google", "Microsoft", "Goldman Sachs", "Amazon", "Samsung", "Rubrik"],
      keySpecs: ["Heart of Capital City", "Supercomputing Facility", "FITT Startup Incubator", "Rendezvous Fest"],
      about: "IIT Delhi, located in Hauz Khas, is known for its excellent research ecosystem, proximity to startups and corporate headquarters, and high-impact placement statistics.",
      reviews: [
        {
          id: "r-iitd-1",
          reviewer: "Rohan Gupta",
          batch: "B.Tech Mathematics & Computing (Batch of 2025)",
          rating: 4.7,
          title: "Perfect Blend of Tech and Innovation",
          academics: 5,
          placement: 5,
          infrastructure: 4,
          studentLife: 5,
          text: "The campus is beautifully located in South Delhi. Placements are outstanding."
        }
      ]
    },
    {
      id: "iit-madras",
      name: "Indian Institute of Technology Madras (IITM)",
      shortName: "IIT Madras",
      type: "IIT",
      tier: "top",
      nirfRank: 1,
      location: "Chennai, Tamil Nadu",
      fees: 220000,
      averagePackage: 22.4,
      highestPackage: 131.0,
      campusSize: "630 Acres",
      hostels: "20 Hostels, Cycle-friendly forest campus, Vegetarian/Non-veg mess",
      topRecruiters: ["Microsoft", "Intel", "NVIDIA", "EXL Service", "Texas Instruments", "Citi"],
      keySpecs: ["IITM Research Park", "Lush Forest Campus", "Hyperloop Team Avishkar", "Shaastra Fest"],
      about: "Ranked #1 consistently by NIRF, IIT Madras is celebrated for its deep tech startups, extensive research park, and its beautiful, deer-filled forest campus.",
      reviews: [
        {
          id: "r-iitm-1",
          reviewer: "Sneha Ramachandran",
          batch: "B.Tech Aerospace Engg (Batch of 2024)",
          rating: 4.9,
          title: "The Ultimate Research Destination in India",
          academics: 5,
          placement: 5,
          infrastructure: 5,
          studentLife: 4,
          text: "IITM Research Park is a hub of actual industrial collaboration. Placements are great."
        }
      ]
    },
    {
      id: "iit-kanpur",
      name: "Indian Institute of Technology Kanpur (IITK)",
      shortName: "IIT Kanpur",
      type: "IIT",
      tier: "top",
      nirfRank: 4,
      location: "Kanpur, Uttar Pradesh",
      fees: 215000,
      averagePackage: 22.0,
      highestPackage: 190.0,
      campusSize: "1055 Acres",
      hostels: "13 Halls of Residence, Single occupancy options, Olympic pools",
      topRecruiters: ["Microsoft", "Google", "Goldman Sachs", "NVIDIA", "Qualcomm", "Jaguar"],
      keySpecs: ["Private Airstrip", "World-class Coding Culture", "National Wind Tunnel Facility", "Antaragni Fest"],
      about: "IIT Kanpur is globally recognized for its rigorous curriculum, computer science research, private airstrip for aerospace studies, and stellar coding culture.",
      reviews: [
        {
          id: "r-iitk-1",
          reviewer: "Amit Pathak",
          batch: "B.Tech CSE (Batch of 2025)",
          rating: 4.8,
          title: "Academically Challenging but Unmatched",
          academics: 5,
          placement: 5,
          infrastructure: 4.8,
          studentLife: 4.5,
          text: "Coding culture is top-notch. Placements are phenomenal, especially in tech and quant profiles."
        }
      ]
    },
    {
      id: "iit-kharagpur",
      name: "Indian Institute of Technology Kharagpur (IITKGP)",
      shortName: "IIT Kharagpur",
      type: "IIT",
      tier: "top",
      nirfRank: 6,
      location: "Kharagpur, West Bengal",
      fees: 223000,
      averagePackage: 20.5,
      highestPackage: 120.0,
      campusSize: "2100 Acres",
      hostels: "22 Halls of Residence, Gyms, Badminton courts, Central Messes",
      topRecruiters: ["Google", "Apple", "Microsoft", "Goldman Sachs", "ITC", "Rubrik"],
      keySpecs: ["Largest Campus in India", "Nehru Museum of Science", "STEP Tech Incubator", "Spring Fest"],
      about: "Established in 1951 as the first IIT, IIT Kharagpur has a massive campus, incredible alumni footprint, and a highly diverse set of academic branches.",
      reviews: [
        {
          id: "r-iitkgp-1",
          reviewer: "Debayan Basu",
          batch: "B.Tech Instrumentation (Batch of 2025)",
          rating: 4.6,
          title: "Massive Campus with Endless Opportunities",
          academics: 4,
          placement: 5,
          infrastructure: 4.5,
          studentLife: 5,
          text: "The campus is huge, and you absolutely need a bicycle. Placements are solid."
        }
      ]
    },
    {
      id: "iit-roorkee",
      name: "Indian Institute of Technology Roorkee (IITR)",
      shortName: "IIT Roorkee",
      type: "IIT",
      tier: "top",
      nirfRank: 5,
      location: "Roorkee, Uttarakhand",
      fees: 230000,
      averagePackage: 18.5,
      highestPackage: 130.0,
      campusSize: "365 Acres",
      hostels: "10 Bhawans, High speed LAN in rooms, Multi-cuisine Messes",
      topRecruiters: ["Google", "Microsoft", "Uber", "Qualcomm", "Paytm", "BCG"],
      keySpecs: ["Thomason College Heritage", "Himalayan Foothills Backdrop", "Supercomputing Center", "Cognizance Fest"],
      about: "IIT Roorkee, formerly Thomason College of Civil Engineering established in 1847, is the oldest technical institution in Asia, highly ranked for Civil and Hydroelectric Engineering.",
      reviews: [
        {
          id: "r-iitr-1",
          reviewer: "Aditi Pant",
          batch: "B.Tech Civil Engg (Batch of 2024)",
          rating: 4.7,
          title: "Rich Heritage and Modern Tech Infrastructure",
          academics: 5,
          placement: 4.5,
          infrastructure: 5,
          studentLife: 5,
          text: "The campus has a beautiful British-era heritage building. Placements are great."
        }
      ]
    },
    {
      id: "iit-guwahati",
      name: "Indian Institute of Technology Guwahati (IITG)",
      shortName: "IIT Guwahati",
      type: "IIT",
      tier: "top",
      nirfRank: 7,
      location: "Guwahati, Assam",
      fees: 220000,
      averagePackage: 19.8,
      highestPackage: 120.0,
      campusSize: "700 Acres",
      hostels: "12 Hostels, Scenic views, Single rooms for everyone",
      topRecruiters: ["Google", "Intel", "NVIDIA", "Amazon", "P&G", "Barclays"],
      keySpecs: ["Brahmaputra River Bank", "Scenic Hilly Campus", "Nanotechnology Center", "Alcheringa Fest"],
      about: "Located on the majestic banks of the Brahmaputra, IIT Guwahati has a stunning scenic campus and houses premier nanotechnology, biotechnology, and computer infrastructure.",
      reviews: [
        {
          id: "r-iitg-1",
          reviewer: "Himanshu Borah",
          batch: "B.Tech Biotech (Batch of 2025)",
          rating: 4.8,
          title: "The Most Scenic Campus in India",
          academics: 4,
          placement: 4.5,
          infrastructure: 5,
          studentLife: 5,
          text: "IIT Guwahati is beautiful. Placements are outstanding across branches."
        }
      ]
    },
    {
      id: "iit-patna",
      name: "Indian Institute of Technology Patna (IITP)",
      shortName: "IIT Patna",
      type: "IIT",
      tier: "top",
      nirfRank: 41,
      location: "Patna, Bihar",
      fees: 220000,
      averagePackage: 16.5,
      highestPackage: 82.0,
      campusSize: "501 Acres",
      hostels: "3 Large Hostels, high-speed Wi-Fi, gymnasium, dynamic mess menu",
      topRecruiters: ["Google", "Amazon", "Samsung", "Adobe", "TCS", "Cisco"],
      keySpecs: ["Incubation Center Patna", "Advanced Materials Research", "Modern Classrooms", "Anwesha Fest"],
      about: "Established in 2008, IIT Patna is a rapidly developing second-generation IIT located in Bihta, Patna, featuring robust placement stats and high-quality lab modules.",
      reviews: [
        {
          id: "r-iitp-1",
          reviewer: "Abhay Kumar",
          batch: "B.Tech CSE (Batch of 2025)",
          rating: 4.4,
          title: "Rapidly Growing Tech Infrastructure",
          academics: 4.5,
          placement: 4.5,
          infrastructure: 4.2,
          studentLife: 4.3,
          text: "Placements for CSE are brilliant. Hostel rooms are spacious."
        }
      ]
    },
    {
      id: "bits-pilani",
      name: "Birla Institute of Technology and Science (BITS Pilani)",
      shortName: "BITS Pilani",
      type: "Private",
      tier: "top",
      nirfRank: 20,
      location: "Pilani, Rajasthan",
      fees: 540000,
      averagePackage: 19.5,
      highestPackage: 60.7,
      campusSize: "328 Acres",
      hostels: "11 Bhavans (Hostels), Single rooms for seniors, 24/7 Common Rooms",
      topRecruiters: ["Apple", "Google", "J.P. Morgan", "Schlumberger", "Uber", "BCG"],
      keySpecs: ["No Attendance Policy (0%)", "Practice School (Internships)", "Strong Alumni Network", "Oasis Fest"],
      about: "BITS Pilani is India's premier private engineering university. Operating on a 'Zero Attendance' policy and offering a unique industry-aligned 'Practice School' internship system, it produces top founders and executives.",
      reviews: [
        {
          id: "r-bits-1",
          reviewer: "Kabir Mehta",
          batch: "B.Tech Mechanical Engg (Batch of 2025)",
          rating: 4.7,
          title: "Freedom to Learn and Grow",
          academics: 4,
          placement: 5,
          infrastructure: 5,
          studentLife: 5,
          text: "The zero attendance policy gives you the freedom to learn. The Practice School ensures you graduate with corporate experience."
        }
      ]
    },
    {
      id: "iiit-hyderabad",
      name: "International Institute of Information Technology Hyderabad (IIITH)",
      shortName: "IIIT Hyderabad",
      type: "IIIT",
      tier: "top",
      nirfRank: 15,
      location: "Gachibowli, Hyderabad, Telangana",
      fees: 360000,
      averagePackage: 30.2,
      highestPackage: 102.0,
      campusSize: "66 Acres",
      hostels: "4 Large Hostels, Fully Vegetarian Campus, Gyms, Football Field",
      topRecruiters: ["Apple", "Facebook", "Google", "Salesforce", "NVIDIA", "Microsoft"],
      keySpecs: ["Research-first UG Curriculum", "Kohli Center on Intelligent Systems", "Highest Average Package", "Felicity Fest"],
      about: "IIIT Hyderabad is a private-public partnership institute widely known for its research in AI, Computer Vision, and Robotics. Its undergraduate program offers unmatched computer science training.",
      reviews: [
        {
          id: "r-iiith-1",
          reviewer: "Varun Reddy",
          batch: "B.Tech CSE (Batch of 2024)",
          rating: 4.8,
          title: "Coding Paradise with Intense Academics",
          academics: 5,
          placement: 5,
          infrastructure: 4,
          studentLife: 3,
          text: "If you want computer science, this is the place. Placements are even better than most IITs."
        }
      ]
    },
    {
      id: "nit-trichy",
      name: "National Institute of Technology Tiruchirappalli (NITT)",
      shortName: "NIT Trichy",
      type: "NIT",
      tier: "top",
      nirfRank: 9,
      location: "Tiruchirappalli, Tamil Nadu",
      fees: 145000,
      averagePackage: 16.0,
      highestPackage: 52.8,
      campusSize: "800 Acres",
      hostels: "22 Hostels, Mega Mess complex, Sports Center",
      topRecruiters: ["Qualcomm", "Cisco", "Ford", "Goldman Sachs", "Texas Instruments", "L&T"],
      keySpecs: ["Largest NIT Campus", "Octagon Computer Center", "Excellent State Quota", "Festember"],
      about: "NIT Trichy is consistently ranked as the number one National Institute of Technology in India, known for its extensive research projects and exceptional placement rates in core and IT fields.",
      reviews: [
        {
          id: "r-nitt-1",
          reviewer: "Priya Pillai",
          batch: "B.Tech ECE (Batch of 2024)",
          rating: 4.5,
          title: "Top-Tier Public College Experience",
          academics: 4,
          placement: 5,
          infrastructure: 4,
          studentLife: 4,
          text: "NIT Trichy provides an IIT-equivalent platform at a lower fee. Coding and robotics clubs are very active."
        }
      ]
    },
    {
      id: "nit-surathkal",
      name: "National Institute of Technology Karnataka (NITK)",
      shortName: "NIT Surathkal",
      type: "NIT",
      tier: "top",
      nirfRank: 12,
      location: "Mangaluru, Karnataka",
      fees: 150000,
      averagePackage: 18.2,
      highestPackage: 54.7,
      campusSize: "295 Acres",
      hostels: "12 Hostels, Beachfront access, Multi-cuisine Messes",
      topRecruiters: ["Microsoft", "Amazon", "Wells Fargo", "Adobe", "BPCL", "ISRO"],
      keySpecs: ["Private Beach Access", "Central Library with digital labs", "Strong GSoC culture", "Incident Fest"],
      about: "Located on the coastal belt of Mangaluru, NIT Surathkal is famous for being the only engineering college in India with its own private beach and a strong open-source development culture.",
      reviews: [
        {
          id: "r-nitk-1",
          reviewer: "Karthik Gowda",
          batch: "B.Tech IT (Batch of 2025)",
          rating: 4.8,
          title: "Beach, Coding, and Outstanding Placements",
          academics: 4,
          placement: 5,
          infrastructure: 4,
          studentLife: 5,
          text: "The location is unparalleled - you can walk to the beach after classes! Placements for CS/IT/ECE are top-tier."
        }
      ]
    },
    {
      id: "nit-warangal",
      name: "National Institute of Technology Warangal (NITW)",
      shortName: "NIT Warangal",
      type: "NIT",
      tier: "top",
      nirfRank: 21,
      location: "Warangal, Telangana",
      fees: 145000,
      averagePackage: 17.2,
      highestPackage: 88.0,
      campusSize: "256 Acres",
      hostels: "Ultra-Mega Hostel (1.8k capacity), food courts, sports complex",
      topRecruiters: ["Microsoft", "Amazon", "Uber", "Qualcomm", "Oracle", "Goldman Sachs"],
      keySpecs: ["Premium Placement Records", "Advanced Materials Labs", "Innovation & Startups", "SpringSpree Fest"],
      about: "Established in 1959, NIT Warangal is highly prestigious, noted for its incredible placement statistics and rich engineering infrastructure.",
      reviews: [
        {
          id: "r-nitw-1",
          reviewer: "Sandeep Reddy",
          batch: "B.Tech CSE (Batch of 2024)",
          rating: 4.6,
          title: "Fantastic coding hub with great placement rates",
          academics: 4.2,
          placement: 4.9,
          infrastructure: 4.5,
          studentLife: 4.3,
          text: "NIT Warangal has an extremely supportive senior-junior coding ecosystem. Placements are top notch."
        }
      ]
    },
    {
      id: "nit-calicut",
      name: "National Institute of Technology Calicut (NITC)",
      shortName: "NIT Calicut",
      type: "NIT",
      tier: "top",
      nirfRank: 23,
      location: "Kozhikode, Kerala",
      fees: 145000,
      averagePackage: 14.2,
      highestPackage: 50.0,
      campusSize: "296 Acres",
      hostels: "11 Hostels, traditional architecture style, sports complex",
      topRecruiters: ["Intel", "Oracle", "Goldman Sachs", "Texas Instruments", "Bosch", "MRF"],
      keySpecs: ["Superb Core placements", "Technology Business Incubator (TBI)", "Lush Tropical Greenery", "Ragam Fest"],
      about: "NIT Calicut is one of India's leading NITs, featuring a highly-active Technology Business Incubator and placing highly in mechanical, electrical, and electronic domains.",
      reviews: [
        {
          id: "r-nitc-1",
          reviewer: "Rahul Krishnan",
          batch: "B.Tech EEE (Batch of 2024)",
          rating: 4.4,
          title: "Stellar Placement and Green Campus",
          academics: 4,
          placement: 4.6,
          infrastructure: 4,
          studentLife: 4.2,
          text: "NIT Calicut provides a perfect blend of campus life and placements. The Ragam festival is the biggest in Kerala."
        }
      ]
    },
    {
      id: "nit-rourkela",
      name: "National Institute of Technology Rourkela (NITR)",
      shortName: "NIT Rourkela",
      type: "NIT",
      tier: "top",
      nirfRank: 16,
      location: "Rourkela, Odisha",
      fees: 150000,
      averagePackage: 15.0,
      highestPackage: 54.0,
      campusSize: "1200 Acres",
      hostels: "9 Halls of Residence, Gym, Lake inside hostel complex",
      topRecruiters: ["Microsoft", "Amazon", "PwC", "Hindalco", "TATA Steel", "Shell"],
      keySpecs: ["Second Largest Campus", "High Performance Computing", "Top-tier Core & IT Placements", "Innovision Fest"],
      about: "NIT Rourkela has one of the largest engineering campuses in India. It is highly regarded for its chemical, mining, and metallurgical engineering laboratories, alongside top-tier IT placements.",
      reviews: [
        {
          id: "r-nitr-1",
          reviewer: "Siddharth Patnaik",
          batch: "B.Tech Chemical (Batch of 2025)",
          rating: 4.5,
          title: "Brilliant Laboratories and Huge Campus",
          academics: 4.5,
          placement: 4.6,
          infrastructure: 4.5,
          studentLife: 4,
          text: "Our labs are very well equipped, especially for chemical. Placements have been hitting record numbers."
        }
      ]
    },
    {
      id: "nit-silchar",
      name: "National Institute of Technology Silchar (NITS)",
      shortName: "NIT Silchar",
      type: "NIT",
      tier: "average",
      nirfRank: 40,
      location: "Silchar, Assam",
      fees: 138000,
      averagePackage: 11.8,
      highestPackage: 44.0,
      campusSize: "625 Acres",
      hostels: "10 Hostels, beautiful lakes inside, high-speed LAN",
      topRecruiters: ["Microsoft", "Amazon", "Oracle", "Goldman Sachs", "L&T", "BPCL"],
      keySpecs: ["Beautiful Lake Campus", "Asia's Largest Digital Library", "Great Startup culture", "Tecnoesis Fest"],
      about: "NIT Silchar has a scenic campus filled with tea gardens and lakes, hosting Asia's largest digital library and showcasing top placements in software development.",
      reviews: [
        {
          id: "r-nits-1",
          reviewer: "Ankur Dutta",
          batch: "B.Tech CSE (Batch of 2025)",
          rating: 4.4,
          title: "Brilliant Coding Hub and Digital Library",
          academics: 4,
          placement: 4.6,
          infrastructure: 4.5,
          studentLife: 4.2,
          text: "Our digital library has massive resources. Coding culture is solid, securing top tech roles."
        }
      ]
    },
    {
      id: "nit-patna",
      name: "National Institute of Technology Patna (NITP)",
      shortName: "NIT Patna",
      type: "NIT",
      tier: "average",
      nirfRank: 56,
      location: "Patna, Bihar",
      fees: 135000,
      averagePackage: 11.2,
      highestPackage: 52.0,
      campusSize: "40 Acres",
      hostels: "4 Hostels, Ganga riverfront views, sports grounds",
      topRecruiters: ["Amazon", "L&T", "Adobe", "Cognizant", "Wipro", "TCS"],
      keySpecs: ["Ganga Riverfront", "Strong State Presence", "High IT Placements", "Corona Fest"],
      about: "NIT Patna is a historic engineering college located on the banks of the River Ganges. It is highly valued in Bihar for government and private engineering roles.",
      reviews: [
        {
          id: "r-nitp-1",
          reviewer: "Rajeev Ranjan",
          batch: "B.Tech ECE (Batch of 2024)",
          rating: 4.2,
          title: "Beautiful Riverfront and Good IT Placements",
          academics: 4,
          placement: 4.3,
          infrastructure: 3.8,
          studentLife: 4.2,
          text: "The campus view is serene because it lies right next to the Ganga. Placements for ECE and CSE are very strong."
        }
      ]
    },
    {
      id: "nit-raipur",
      name: "National Institute of Technology Raipur (NITRR)",
      shortName: "NIT Raipur",
      type: "NIT",
      tier: "average",
      nirfRank: 70,
      location: "Raipur, Chhattisgarh",
      fees: 138000,
      averagePackage: 10.1,
      highestPackage: 55.0,
      campusSize: "100 Acres",
      hostels: "8 Hostels, Sports center, large library",
      topRecruiters: ["Adani Group", "Vedanta", "TCS", "Capgemini", "Wipro", "Infosys"],
      keySpecs: ["Core Sector Placement", "Chhattisgarh Quota", "Strong Technical Labs", "Eclectika Fest"],
      about: "Established in 1956, NIT Raipur is a premier technical institution of Chhattisgarh, recognized for core industrial placements and research modules.",
      reviews: [
        {
          id: "r-nitrr-1",
          reviewer: "Preeti Sahu",
          batch: "B.Tech Mining Engg (Batch of 2025)",
          rating: 4.0,
          title: "Excellent Core Mining/Metallurgy placements",
          academics: 4.2,
          placement: 4.1,
          infrastructure: 3.9,
          studentLife: 4,
          text: "Core placements for Mining and Metallurgy are excellent. The local alumni base is very supportive."
        }
      ]
    },
    {
      id: "nit-kurukshetra",
      name: "National Institute of Technology Kurukshetra (NITKKR)",
      shortName: "NIT Kurukshetra",
      type: "NIT",
      tier: "top",
      nirfRank: 58,
      location: "Kurukshetra, Haryana",
      fees: 142000,
      averagePackage: 13.8,
      highestPackage: 50.0,
      campusSize: "300 Acres",
      hostels: "11 Boys Hostels, 3 Girls Hostels, modern facilities",
      topRecruiters: ["Microsoft", "Amazon", "Ford", "Goldman Sachs", "Cisco", "Bharat Petroleum"],
      keySpecs: ["Excellent Core & IT Connect", "Advanced Computing Facility", "Sprawling Green Campus", "Confluence Fest"],
      about: "Located in the historic city of Kurukshetra, NIT Kurukshetra is highly sought after for its placements in civil, mechanical, and computer engineering.",
      reviews: [
        {
          id: "r-nitkkr-1",
          reviewer: "Sanjeev Chahal",
          batch: "B.Tech CSE (Batch of 2024)",
          rating: 4.3,
          title: "Brilliant Coding Culture and Good Hostel Life",
          academics: 4,
          placement: 4.5,
          infrastructure: 4.2,
          studentLife: 4.2,
          text: "Placements for CSE and IT are very close to top NITs. The hostel life is highly energetic."
        }
      ]
    },
    {
      id: "nit-hamirpur",
      name: "National Institute of Technology Hamirpur (NITH)",
      shortName: "NIT Hamirpur",
      type: "NIT",
      tier: "average",
      nirfRank: 128,
      location: "Hamirpur, Himachal Pradesh",
      fees: 140000,
      averagePackage: 10.8,
      highestPackage: 42.0,
      campusSize: "320 Acres",
      hostels: "8 Hostels, beautiful mountain-view dining halls",
      topRecruiters: ["L&T", "TCS", "Accenture", "Wipro", "Infosys", "Cognizant"],
      keySpecs: ["Himalayan View Campus", "Lush Pine Forests", "Strong State Support", "Hill'ffair Fest"],
      about: "NIT Hamirpur has one of the most beautiful campuses in India, nestled in the pine-covered hills of Himachal Pradesh, offering quality undergraduate training.",
      reviews: [
        {
          id: "r-nith-1",
          reviewer: "Ankit Sharma",
          batch: "B.Tech ME (Batch of 2025)",
          rating: 4.1,
          title: "Serene Environment and Decent Placements",
          academics: 4,
          placement: 3.9,
          infrastructure: 4.5,
          studentLife: 4.4,
          text: "The campus scenery is breathtaking. Placements are decent for IT and core branches. Hostels are clean."
        }
      ]
    },
    {
      id: "nit-srinagar",
      name: "National Institute of Technology Srinagar (NITSRI)",
      shortName: "NIT Srinagar",
      type: "NIT",
      tier: "average",
      nirfRank: 150,
      location: "Srinagar, Jammu & Kashmir",
      fees: 136000,
      averagePackage: 9.8,
      highestPackage: 45.0,
      campusSize: "67 Acres",
      hostels: "7 Hostels, scenic mess facing Dal Lake, heating amenities",
      topRecruiters: ["L&T", "Power Grid", "Cognizant", "TCS", "Wipro", "Infosys"],
      keySpecs: ["Facing Dal Lake", "Snowy Scenic Campus", "Special Cold-weather Labs", "Techvaganza Fest"],
      about: "Located on the banks of Dal Lake in Srinagar, NIT Srinagar is a premier public engineering institute with unique research settings in cold-climate infrastructure.",
      reviews: [
        {
          id: "r-nitsri-1",
          reviewer: "Yawar Ahmad",
          batch: "B.Tech CSE (Batch of 2024)",
          rating: 4.0,
          title: "Stunning Location and Growing Opportunities",
          academics: 3.8,
          placement: 3.8,
          infrastructure: 4.2,
          studentLife: 4.1,
          text: "The college is right next to the Dal Lake. Climate gets very cold in winter but campus has proper setups."
        }
      ]
    },
    {
      id: "nit-goa",
      name: "National Institute of Technology Goa (NITG)",
      shortName: "NIT Goa",
      type: "NIT",
      tier: "average",
      nirfRank: 90,
      location: "Farmagudi, Goa",
      fees: 140000,
      averagePackage: 11.0,
      highestPackage: 44.0,
      campusSize: "113 Acres",
      hostels: "4 Hostels, Wi-Fi facilities, sports fields",
      topRecruiters: ["Amazon", "Intel", "Qualcomm", "Siemens", "TCS", "L&T"],
      keySpecs: ["Scenic Goa Location", "Small Class Sizes", "Personalized Mentor Support", "Saavyas Fest"],
      about: "Established in 2010, NIT Goa operates in Farmagudi, offering a tight-knit campus community, high placements in VLSI/Embedded systems, and a beautiful coastal environment.",
      reviews: [
        {
          id: "r-nitg-1",
          reviewer: "Siddhesh Naik",
          batch: "B.Tech ECE (Batch of 2025)",
          rating: 4.1,
          title: "Tight-knit community with solid ECE placements",
          academics: 4.2,
          placement: 4,
          infrastructure: 4,
          studentLife: 4.3,
          text: "Because of smaller batch sizes, professors give personalized attention. Placements in VLSI and software roles are solid."
        }
      ]
    },
    {
      id: "nit-agartala",
      name: "National Institute of Technology Agartala (NITA)",
      shortName: "NIT Agartala",
      type: "NIT",
      tier: "average",
      nirfRank: 91,
      location: "Agartala, Tripura",
      fees: 135000,
      averagePackage: 9.5,
      highestPackage: 52.0,
      campusSize: "365 Acres",
      hostels: "7 Hostels, massive sports arena, local dining complexes",
      topRecruiters: ["TCS", "Cognizant", "Wipro", "L&T", "Power Grid", "Infosys"],
      keySpecs: ["North-East Hub", "Massive Sports Arena", "State-of-the-Art Labs", "Aakrush Fest"],
      about: "NIT Agartala is a major technical institute in North-East India, featuring a huge sports complex and great training links with energy and transport corporations.",
      reviews: [
        {
          id: "r-nita-1",
          reviewer: "Prasenjit Debbarma",
          batch: "B.Tech CSE (Batch of 2024)",
          rating: 4.0,
          title: "Huge Campus and Best Sports Facilities",
          academics: 3.9,
          placement: 4,
          infrastructure: 4.4,
          studentLife: 4.1,
          text: "The sports stadium is of national level. Placements are solid for CS and core electrical/civil fields."
        }
      ]
    },
    {
      id: "nit-andhra",
      name: "National Institute of Technology Andhra Pradesh (NITAP)",
      shortName: "NIT Andhra",
      type: "NIT",
      tier: "average",
      nirfRank: 140,
      location: "Tadepalligudem, Andhra Pradesh",
      fees: 140000,
      averagePackage: 8.2,
      highestPackage: 44.0,
      campusSize: "178 Acres",
      hostels: "5 Hostels, modern rooms, clean mess complexes",
      topRecruiters: ["TCS", "Accenture", "Wipro", "Cognizant", "L&T", "Nvidia"],
      keySpecs: ["Newest NIT Campus", "Modern Infrastructure", "Growing Tech Ties", "Vajra Fest"],
      about: "Established in 2015, NIT Andhra Pradesh is the youngest NIT, featuring brand-new hostels and laboratory complexes in Tadepalligudem.",
      reviews: [
        {
          id: "r-nitap-1",
          reviewer: "M. Sai Kiran",
          batch: "B.Tech CSE (Batch of 2024)",
          rating: 3.9,
          title: "Brand New Infrastructure with Growing Placements",
          academics: 4,
          placement: 3.8,
          infrastructure: 4.2,
          studentLife: 3.8,
          text: "The campus buildings are brand-new and look clean. Placements are growing as more software companies are visiting."
        }
      ]
    },
    {
      id: "mnit-jaipur",
      name: "Malaviya National Institute of Technology Jaipur (MNIT)",
      shortName: "MNIT Jaipur",
      type: "NIT",
      tier: "top",
      nirfRank: 37,
      location: "Jaipur, Rajasthan",
      fees: 144000,
      averagePackage: 14.5,
      highestPackage: 64.0,
      campusSize: "317 Acres",
      hostels: "14 Hostels, single room options, sports complex",
      topRecruiters: ["Amazon", "Microsoft", "Salesforce", "Deutsche Bank", "L&T", "Adani"],
      keySpecs: ["Centrally Located in Pink City", "Design & Incubation Hub", "Exceptional Core Placements", "Blitzschlag Fest"],
      about: "MNIT Jaipur is one of the most prestigious NITs, located in the heart of Jaipur. It is widely acclaimed for civil, architecture, and core mechanical placements.",
      reviews: [
        {
          id: "r-mnit-1",
          reviewer: "Rajesh Sharma",
          batch: "B.Tech ECE (Batch of 2024)",
          rating: 4.5,
          title: "Perfect Campus Life and Placements",
          academics: 4.2,
          placement: 4.7,
          infrastructure: 4.5,
          studentLife: 4.6,
          text: "MNIT is in the center of Jaipur, making campus life amazing. Placements for ECE and CSE are top-tier."
        }
      ]
    },
    {
      id: "mnnit-allahabad",
      name: "Motilal Nehru National Institute of Technology (MNNIT)",
      shortName: "MNNIT Allahabad",
      type: "NIT",
      tier: "top",
      nirfRank: 49,
      location: "Prayagraj, Uttar Pradesh",
      fees: 140000,
      averagePackage: 13.5,
      highestPackage: 82.0,
      campusSize: "222 Acres",
      hostels: "8 Boys Hostels, 2 Girls Hostels, Central Mess",
      topRecruiters: ["Amazon", "Microsoft", "DE Shaw", "Qualcomm", "Tata Motors", "Axxela"],
      keySpecs: ["Excellent Coding Hub", "State-of-the-art Gymkhana", "Superb CSE/ECE Placement", "Culrav Fest"],
      about: "MNNIT Allahabad is a premier NIT, widely recognized for producing top competitive programmers and software development engineers (SDEs) in India.",
      reviews: [
        {
          id: "r-mnnit-1",
          reviewer: "Vikas Yadav",
          batch: "B.Tech CSE (Batch of 2024)",
          rating: 4.4,
          title: "Competitive Coding Hub of North India",
          academics: 4,
          placement: 4.8,
          infrastructure: 3.8,
          studentLife: 4,
          text: "MNNIT has a legendary coding culture. Placements are extremely close to top-5 IITs."
        }
      ]
    },
    {
      id: "jadavpur-university",
      name: "Jadavpur University (JU)",
      shortName: "Jadavpur University",
      type: "State Government",
      tier: "top",
      nirfRank: 10,
      location: "Kolkata, West Bengal",
      fees: 10000,
      averagePackage: 11.5,
      highestPackage: 85.0,
      campusSize: "58 Acres",
      hostels: "13 Hostels, Low hostel rent, Diverse options",
      topRecruiters: ["PwC", "Amazon", "Texas Instruments", "L&T", "Samsung", "Schlumberger"],
      keySpecs: ["Extremely Low Fee Structure", "Excellent ROI", "Strong Alumni Base", "Sanskriti Fest"],
      about: "Jadavpur University in Kolkata is renowned for its exceptional return on investment (ROI), having extremely low fees while maintaining placements on par with top government institutions.",
      reviews: [
        {
          id: "r-ju-1",
          reviewer: "Sourav Das",
          batch: "B.Tech CSE (Batch of 2024)",
          rating: 4.5,
          title: "Best Return on Investment in India",
          academics: 4,
          placement: 5,
          infrastructure: 3.5,
          studentLife: 5,
          text: "You pay virtually nothing for tuition fees, yet you get placements matching top NITs."
        }
      ]
    },
    {
      id: "coep-pune",
      name: "COEP Technological University (COEP)",
      shortName: "COEP Pune",
      type: "State Government",
      tier: "top",
      nirfRank: 73,
      location: "Pune, Maharashtra",
      fees: 135000,
      averagePackage: 11.3,
      highestPackage: 50.5,
      campusSize: "36 Acres",
      hostels: "10 Blocks, Boat Club, Gymkhana, Mess",
      topRecruiters: ["TCS", "Infosys", "Bajaj Auto", "Microsoft", "Capgemini", "Deutsche Bank"],
      keySpecs: ["COEP Boat Club", "Historic 1854 Campus", "Satellite Ground Station Team", "MindSpark Fest"],
      about: "Established in 1854, COEP Pune is the third oldest engineering college in Asia. Located in Pune, the Oxford of the East, it holds an esteemed academic legacy and is autonomous.",
      reviews: [
        {
          id: "r-coep-1",
          reviewer: "Rajesh Kulkarni",
          batch: "B.Tech Computer Engg (Batch of 2024)",
          rating: 4.3,
          title: "Legacy of Excellence and Practical Learning",
          academics: 4,
          placement: 4,
          infrastructure: 3.5,
          studentLife: 4.5,
          text: "COEP has a legacy of producing outstanding engineers. The Boat Club is a signature highlight."
        }
      ]
    },
    {
      id: "vjti-mumbai",
      name: "Veermata Jijabai Technological Institute (VJTI)",
      shortName: "VJTI Mumbai",
      type: "State Government",
      tier: "top",
      nirfRank: 80,
      location: "Mumbai, Maharashtra",
      fees: 85000,
      averagePackage: 12.2,
      highestPackage: 62.0,
      campusSize: "16 Acres",
      hostels: "4 Blocks, historical dining halls, sports fields",
      topRecruiters: ["TCS", "Amazon", "Morgan Stanley", "L&T", "Siemens", "Citi"],
      keySpecs: ["Centrally Located in Mumbai", "Excellent ROI", "Premium Maharashtra Standing", "Pratibimb Fest"],
      about: "Established in 1887, VJTI Mumbai is one of India's oldest public engineering colleges, recognized for its solid placements and practical training modules.",
      reviews: [
        {
          id: "r-vjti-1",
          reviewer: "Siddharth Deshmukh",
          batch: "B.Tech IT (Batch of 2024)",
          rating: 4.3,
          title: "Top Public College in Mumbai with Great ROI",
          academics: 4,
          placement: 4.7,
          infrastructure: 3.6,
          studentLife: 4.4,
          text: "VJTI is excellent because of its low fees and prime Mumbai placements. Coding clubs are highly active."
        }
      ]
    },
    {
      id: "dtu-delhi",
      name: "Delhi Technological University (DTU)",
      shortName: "DTU Delhi",
      type: "State Government",
      tier: "top",
      nirfRank: 29,
      location: "Rohini, New Delhi, Delhi",
      fees: 219000,
      averagePackage: 15.6,
      highestPackage: 82.0,
      campusSize: "164 Acres",
      hostels: "11 Hostels, Sports Complex, Open Air Theatre",
      topRecruiters: ["Microsoft", "Amazon", "Adobe", "Paytm", "McKinsey", "Maruti Suzuki"],
      keySpecs: ["85% Delhi Region Quota", "Historical Legacy (formerly DCE)", "Automotive Team Defiance", "Engifest"],
      about: "Formerly Delhi College of Engineering (DCE), DTU is one of India's oldest and most prestigious public engineering institutions, famous for its tech teams and robust connection with North Indian industries.",
      reviews: [
        {
          id: "r-dtu-1",
          reviewer: "Siddharth Verma",
          batch: "B.Tech Software Engineering (Batch of 2025)",
          rating: 4.4,
          title: "Brilliant Legacy and Campus Culture",
          academics: 4,
          placement: 5,
          infrastructure: 4,
          studentLife: 5,
          text: "DTU has a massive campus with amazing tech teams. Placement is outstanding, matching top NITs."
        }
      ]
    },
    {
      id: "nsut-delhi",
      name: "Netaji Subhas University of Technology (NSUT)",
      shortName: "NSUT Delhi",
      type: "State Government",
      tier: "top",
      nirfRank: 60,
      location: "Dwarka, New Delhi, Delhi",
      fees: 219000,
      averagePackage: 15.0,
      highestPackage: 78.0,
      campusSize: "145 Acres",
      hostels: "4 Hostels, lush gardens, high-quality sports complex",
      topRecruiters: ["Microsoft", "Amazon", "Adobe", "Visa", "Paytm", "Tower Research"],
      keySpecs: ["Lush Green Campus", "85% Delhi Domicile Quota", "Top Tier IT Recruits", "Moksha Fest"],
      about: "Formerly Netaji Subhas Institute of Technology (NSIT), NSUT is a premier state government university in Delhi, highly valued for its software placements and green campus.",
      reviews: [
        {
          id: "r-nsut-1",
          reviewer: "Ankit Gupta",
          batch: "B.Tech CSE (Batch of 2024)",
          rating: 4.3,
          title: "Top Software Placements and Green Campus",
          academics: 4,
          placement: 4.8,
          infrastructure: 4.2,
          studentLife: 4.3,
          text: "NSUT placements are on par with DTU and top NITs. The green, spacious Dwarka campus is a huge plus."
        }
      ]
    },
    {
      id: "psg-tech",
      name: "PSG College of Technology",
      shortName: "PSG Tech",
      type: "State Government",
      tier: "top",
      nirfRank: 63,
      location: "Coimbatore, Tamil Nadu",
      fees: 85000,
      averagePackage: 10.5,
      highestPackage: 44.0,
      campusSize: "45 Acres",
      hostels: "8 Hostels, clean mess, strong sports culture",
      topRecruiters: ["Texas Instruments", "Qualcomm", "Cisco", "TCS", "L&T", "Caterpillar"],
      keySpecs: ["Historic Coimbatore Connect", "Industry-Supported Laboratories", "Strong Core Placements", "Intrads Fest"],
      about: "Established in 1951, PSG College of Technology is a government-aided autonomous institution in Coimbatore, recognized for exceptional core placements and industry-linked labs.",
      reviews: [
        {
          id: "r-psg-1",
          reviewer: "K. Karthikeyan",
          batch: "B.Tech Mechanical (Batch of 2024)",
          rating: 4.3,
          title: "Pioneer of Core Industry-Linked Learning",
          academics: 4.4,
          placement: 4.5,
          infrastructure: 4.1,
          studentLife: 4,
          text: "PSG has excellent labs sponsored by global firms. Core mechanical and electrical placements are the best in the state."
        }
      ]
    },
    {
      id: "pec-chandigarh",
      name: "Punjab Engineering College (PEC)",
      shortName: "PEC Chandigarh",
      type: "State Government",
      tier: "average",
      nirfRank: 82,
      location: "Chandigarh",
      fees: 190000,
      averagePackage: 13.8,
      highestPackage: 64.5,
      campusSize: "146 Acres",
      hostels: "6 Hostels, Cyber Cafe, Sports fields",
      topRecruiters: ["Microsoft", "Amazon", "Sandisk", "Maruti Suzuki", "Siemens", "GE"],
      keySpecs: ["Historical Legacy", "Excellent North India Alumni", "6-Month Mandatory Internship", "PECFest"],
      about: "Established in 1921, Punjab Engineering College (PEC) is a public research institute in Chandigarh with a long history of industrial research and strong ties with public sector enterprises.",
      reviews: [
        {
          id: "r-pec-1",
          reviewer: "Harshpreet Kaur",
          batch: "B.Tech Electrical (Batch of 2024)",
          rating: 4.2,
          title: "Premium Legacy in the City Beautiful",
          academics: 4,
          placement: 4.5,
          infrastructure: 4,
          studentLife: 4.5,
          text: "PEC is located in a prime sector of Chandigarh. The alumni network is incredibly powerful."
        }
      ]
    },
    {
      id: "vit-vellore",
      name: "Vellore Institute of Technology (VIT)",
      shortName: "VIT Vellore",
      type: "Private",
      tier: "top",
      nirfRank: 11,
      location: "Vellore, Tamil Nadu",
      fees: 198000,
      averagePackage: 9.2,
      highestPackage: 102.0,
      campusSize: "370 Acres",
      hostels: "24 Blocks, A/C & Non-A/C, Gyms, Food Courts",
      topRecruiters: ["TCS", "Cognizant", "Wipro", "Infosys", "Intel", "eBay"],
      keySpecs: ["Fully Flexible Credit System (FFCS)", "Vibrant International Relations", "Massive Placement Drives", "Riviera Fest"],
      about: "VIT Vellore is one of India's largest and highly-ranked private engineering universities, offering students flexibility in choosing subjects and teachers, alongside colossal placement drives.",
      reviews: [
        {
          id: "r-vit-1",
          reviewer: "Ananya Dixit",
          batch: "B.Tech CSE (Batch of 2024)",
          rating: 4.1,
          title: "Great Infrastructure and Abundant Opportunities",
          academics: 4,
          placement: 4,
          infrastructure: 5,
          studentLife: 3.5,
          text: "VIT's infrastructure is modern and top-notch. Placements are massive for IT, if you maintain a high CGPA."
        }
      ]
    },
    {
      id: "srm-chennai",
      name: "SRM Institute of Science and Technology",
      shortName: "SRM Chennai",
      type: "Private",
      tier: "average",
      nirfRank: 28,
      location: "Kattankulathur, Chennai, Tamil Nadu",
      fees: 260000,
      averagePackage: 8.5,
      highestPackage: 100.0,
      campusSize: "250 Acres",
      hostels: "15 Blocks, global dining complexes, clean environment",
      topRecruiters: ["TCS", "Wipro", "Cognizant", "Microsoft", "Amazon", "Siemens"],
      keySpecs: ["Massive Student Intake", "Premium Campus Amenities", "Active Student Clubs", "Milan Fest"],
      about: "SRM IST Chennai is a major private university in India, featuring premium campus infrastructure, active clubs, and huge mass recruitment drives.",
      reviews: [
        {
          id: "r-srm-1",
          reviewer: "Rahul Sen",
          batch: "B.Tech CSE (Batch of 2025)",
          rating: 4.0,
          title: "Amazing Campus Amenities but Heavy Intake",
          academics: 3.8,
          placement: 3.9,
          infrastructure: 4.8,
          studentLife: 4.5,
          text: "The campus infrastructure is world-class. Mass placements are common, but top scorers get direct premium packages."
        }
      ]
    },
    {
      id: "thapar-institute",
      name: "Thapar Institute of Engineering and Technology (TIET)",
      shortName: "Thapar Patiala",
      type: "Private",
      tier: "top",
      nirfRank: 20,
      location: "Patiala, Punjab",
      fees: 450000,
      averagePackage: 10.9,
      highestPackage: 55.7,
      campusSize: "250 Acres",
      hostels: "15 Hostel blocks, High-class Mess facilities, AC Rooms available",
      topRecruiters: ["Microsoft", "JPMorgan Chase", "Deloitte", "Infosys", "Cisco", "IBM"],
      keySpecs: ["State-of-the-Art Library", "International Collaborations (Trinity College)", "Beautiful Green Campus", "Saturnalia Fest"],
      about: "Founded in 1956, Thapar Institute is one of Punjab's top private engineering universities, notable for its infrastructure and partnerships with foreign institutions.",
      reviews: [
        {
          id: "r-tiet-1",
          reviewer: "Gurnoor Singh",
          batch: "B.Tech CSE (Batch of 2025)",
          rating: 4.3,
          title: "Excellent Infrastructure and Global exposure",
          academics: 4,
          placement: 4.2,
          infrastructure: 5,
          studentLife: 4.5,
          text: "The campus infrastructure is premium - our library is one of the best. Placements are massive for CS."
        }
      ]
    },
    {
      id: "rvce-bangalore",
      name: "RV College of Engineering (RVCE)",
      shortName: "RVCE Bangalore",
      type: "Private",
      tier: "top",
      nirfRank: 96,
      location: "Bengaluru, Karnataka",
      fees: 250000,
      averagePackage: 11.5,
      highestPackage: 62.0,
      campusSize: "50 Acres",
      hostels: "4 Hostels, Vegetarian Mess, Gymnasiums",
      topRecruiters: ["Microsoft", "Amazon", "Cisco", "Intel", "Bosch", "Accenture"],
      keySpecs: ["Heart of IT Hub", "Exceptional Placement Record", "Mandatory Student Project Teams", "8th Mile Fest"],
      about: "RVCE is a private, autonomous engineering college in Bengaluru. Located in India's Silicon Valley, it boasts high software industry placements and strong practical project cultures.",
      reviews: [
        {
          id: "r-rvce-1",
          reviewer: "Nikhil Gowda",
          batch: "B.Tech CSE (Batch of 2025)",
          rating: 4.4,
          title: "Placement Heaven in Bangalore",
          academics: 4.2,
          placement: 4.9,
          infrastructure: 3.8,
          studentLife: 4,
          text: "If placements are your primary goal, RVCE is the absolute best in South India. Over 200+ companies visit."
        }
      ]
    },
    {
      id: "bmsce-bangalore",
      name: "BMS College of Engineering (BMSCE)",
      shortName: "BMSCE Bangalore",
      type: "Private",
      tier: "average",
      nirfRank: 101,
      location: "Bengaluru, Karnataka",
      fees: 230000,
      averagePackage: 9.8,
      highestPackage: 50.0,
      campusSize: "15 Acres",
      hostels: "5 Hostels, clean facilities, sports complexes",
      topRecruiters: ["Cisco", "Oracle", "Microsoft", "TCS", "Wipro", "Toyota"],
      keySpecs: ["Centrally Located in Bangalore", "First Private College in India", "Exceptional ROI", "Utsav Fest"],
      about: "Established in 1946, BMSCE is the first private sector initiative in engineering education in India, highly recognized for its central location in Bangalore and consistent placements.",
      reviews: [
        {
          id: "r-bmsce-1",
          reviewer: "Kavya Murthy",
          batch: "B.Tech ECE (Batch of 2024)",
          rating: 4.2,
          title: "Great Heritage and Tech Placements",
          academics: 4,
          placement: 4.4,
          infrastructure: 4,
          studentLife: 4.5,
          text: "BMSCE is right in the heart of Bengaluru. The technical workshops and placements are outstanding."
        }
      ]
    },
    {
      id: "daiict-gandhinagar",
      name: "Dhirubhai Ambani Institute of Information and Communication Technology",
      shortName: "DA-IICT Gandhinagar",
      type: "Private",
      tier: "top",
      nirfRank: 100,
      location: "Gandhinagar, Gujarat",
      fees: 220000,
      averagePackage: 16.2,
      highestPackage: 52.0,
      campusSize: "50 Acres",
      hostels: "2 Large Hostels, high-speed Wi-Fi, food courts",
      topRecruiters: ["Microsoft", "Google", "Amazon", "Sprinklr", "Morgan Stanley", "Samsung"],
      keySpecs: ["IT-focused curriculum", "Excellent Coding Culture", "Lush Green campus", "Synapse Fest"],
      about: "DA-IICT is a private, IT-focused institute in Gandhinagar, recognized for its specialized programs, research in communication, and premium placements.",
      reviews: [
        {
          id: "r-daiict-1",
          reviewer: "Parth Shah",
          batch: "B.Tech ICT (Batch of 2025)",
          rating: 4.5,
          title: "Elite Coding Culture in Gujarat",
          academics: 4.3,
          placement: 4.8,
          infrastructure: 4.2,
          studentLife: 4,
          text: "Placements for ICT are amazing. Coding culture is elite, comparable to top IIITs."
        }
      ]
    },
    {
      id: "svnit-surat",
      name: "Sardar Vallabhbhai National Institute of Technology (SVNIT)",
      shortName: "SVNIT Surat",
      type: "NIT",
      tier: "average",
      nirfRank: 65,
      location: "Surat, Gujarat",
      fees: 148000,
      averagePackage: 12.0,
      highestPackage: 44.0,
      campusSize: "250 Acres",
      hostels: "9 Hostels, High-speed internet, Playgrounds",
      topRecruiters: ["Reliance", "L&T", "Adani Group", "JPMorgan Chase", "Capgemini", "ONGC"],
      keySpecs: ["Premier Chemical Core", "Gujarat State Quota", "Lush green campus", "Sparsh Fest"],
      about: "SVNIT Surat is a premier NIT located in the diamond city of Surat. It is highly regarded for core industrial placement, chemical, civil, and mechanical labs.",
      reviews: [
        {
          id: "r-svnit-1",
          reviewer: "Hardik Patel",
          batch: "B.Tech Chemical (Batch of 2024)",
          rating: 4.2,
          title: "Top Core placements and Supportive Faculty",
          academics: 4,
          placement: 4.3,
          infrastructure: 4,
          studentLife: 4.2,
          text: "SVNIT is excellent for chemical engineering - Reliance and L&T recruit heavily here."
        }
      ]
    },
    {
      id: "manit-bhopal",
      name: "Maulana Azad National Institute of Technology (MANIT)",
      shortName: "MANIT Bhopal",
      type: "NIT",
      tier: "average",
      nirfRank: 80,
      location: "Bhopal, Madhya Pradesh",
      fees: 142000,
      averagePackage: 11.5,
      highestPackage: 82.0,
      campusSize: "650 Acres",
      hostels: "10 Hostels, Mega Mess, Indoor Stadium",
      topRecruiters: ["Microsoft", "BPCL", "Caterpillar", "Schneider", "Amazon", "Deloitte"],
      keySpecs: ["Central India Hub", "Massive Campus Area", "Strong Core & IT Placements", "Maffick Fest"],
      about: "MANIT Bhopal is a top-tier public research university and NIT located in Central India, featuring a huge green campus and robust training facilities.",
      reviews: [
        {
          id: "r-manit-1",
          reviewer: "Apoorv Sharma",
          batch: "B.Tech ECE (Batch of 2025)",
          rating: 4.3,
          title: "Huge Campus and Excellent Technical Teams",
          academics: 4.2,
          placement: 4.4,
          infrastructure: 4.2,
          studentLife: 4.5,
          text: "The campus size is huge (650 acres), and sports facilities are great. Placements for ECE and CSE are excellent."
        }
      ]
    },
    {
      id: "bit-mesra",
      name: "Birla Institute of Technology Mesra (BIT Mesra)",
      shortName: "BIT Mesra",
      type: "Private",
      tier: "average",
      nirfRank: 53,
      location: "Ranchi, Jharkhand",
      fees: 300000,
      averagePackage: 11.2,
      highestPackage: 58.3,
      campusSize: "780 Acres",
      hostels: "11 Hostels for Boys, 3 for Girls, Wi-Fi enabled wings",
      topRecruiters: ["Cognizant", "TCS", "Amazon", "Microsoft", "Adani", "McKinsey"],
      keySpecs: ["Private Deemed GFTI", "Rocketry & Space Club", "Rich Industrial Area Connect", "Bitotsav Fest"],
      about: "BIT Mesra, established in 1955, is a GFTI-funded private university located in Ranchi, highly noted for space engineering, rocketry, and metallurgy.",
      reviews: [
        {
          id: "r-bitm-1",
          reviewer: "Abhishek Singh",
          batch: "B.Tech Mechanical (Batch of 2024)",
          rating: 4.1,
          title: "Historic Institute with Solid Alumni Network",
          academics: 4,
          placement: 4,
          infrastructure: 4.2,
          studentLife: 4.3,
          text: "BIT Mesra has a beautiful green campus. Placements are great for CS/IT and mechanical branches."
        }
      ]
    },
    
    // --- 12 EXPLICIT AVERAGE COLLEGES IN VARIOUS STATES ---
    {
      id: "lpu-jalandhar",
      name: "Lovely Professional University (LPU)",
      shortName: "LPU Jalandhar",
      type: "Private",
      tier: "average",
      nirfRank: 50,
      location: "Jalandhar, Punjab",
      fees: 240000,
      averagePackage: 6.2,
      highestPackage: 30.0,
      campusSize: "600 Acres",
      hostels: "Uni-Hotel rooms, A/C apartments, multi-state food messes",
      topRecruiters: ["Cognizant", "TCS", "Wipro", "Tech Mahindra", "Capgemini", "Amazon"],
      keySpecs: ["Sprawling Campus", "Diverse Student Community", "Extensive Placement Drives", "One World Fest"],
      about: "LPU is a giant private university in Punjab, known for its massive infrastructure, international students, and high-volume mass placement drives.",
      reviews: [
        {
          id: "r-lpu-1",
          reviewer: "Manpreet Singh",
          batch: "B.Tech CSE (Batch of 2025)",
          rating: 3.9,
          title: "Good Campus Exposure and Mass Placements",
          academics: 3.6,
          placement: 3.8,
          infrastructure: 4.8,
          studentLife: 4.6,
          text: "The campus is like a mini-city. Software recruiters come in huge batches. ROI is decent if you score high and stand out."
        }
      ]
    },
    {
      id: "galgotias-college",
      name: "Galgotias College of Engineering and Technology (GCET)",
      shortName: "Galgotias Greater Noida",
      type: "Private",
      tier: "average",
      nirfRank: 152,
      location: "Greater Noida, Uttar Pradesh",
      fees: 125000,
      averagePackage: 4.8,
      highestPackage: 15.0,
      campusSize: "19 Acres",
      hostels: "In-campus hostels, clean rooms, basic mess plans",
      topRecruiters: ["Cognizant", "Wipro", "Infosys", "Ericsson", "TCS", "Accenture"],
      keySpecs: ["Affordable Private Tech Hub", "Greater Noida Location", "Consistent Mass Recruits", "Galgotias Unifest"],
      about: "Galgotias College is a popular private college in NCR, offering affordable B.Tech courses with steady placements in major IT services firms.",
      reviews: [
        {
          id: "r-gcet-1",
          reviewer: "Anuj Tyagi",
          batch: "B.Tech IT (Batch of 2024)",
          rating: 3.8,
          title: "Ideal for IT Placements in NCR",
          academics: 3.8,
          placement: 4,
          infrastructure: 3.9,
          studentLife: 4,
          text: "Placements are solid for IT/CSE. Almost all service-based IT companies visit our campus. Academics are standard."
        }
      ]
    },
    {
      id: "haldia-institute",
      name: "Haldia Institute of Technology (HIT)",
      shortName: "Haldia Institute",
      type: "Private",
      tier: "average",
      nirfRank: 160,
      location: "Haldia, West Bengal",
      fees: 110000,
      averagePackage: 4.5,
      highestPackage: 12.0,
      campusSize: "37 Acres",
      hostels: "11 Hostel blocks, local messes, sports facilities",
      topRecruiters: ["Wipro", "TCS", "Cognizant", "IBM", "Haldia Petrochemicals", "L&T"],
      keySpecs: ["Famous WBJEE College", "Lush green campus", "Chemical engineering legacy", "Prayukti Fest"],
      about: "HIT Haldia is one of West Bengal's oldest private engineering colleges, highly valued for core chemical and software branch placements.",
      reviews: [
        {
          id: "r-hit-1",
          reviewer: "Aritra Sen",
          batch: "B.Tech Chemical (Batch of 2024)",
          rating: 4.0,
          title: "Best Private Option for Chemical/Core in Bengal",
          academics: 4,
          placement: 3.9,
          infrastructure: 4.1,
          studentLife: 4.2,
          text: "Our chemical engineering labs have excellent setups. Software placements are also steady."
        }
      ]
    },
    {
      id: "techno-saltlake",
      name: "Techno Main Salt Lake (TMSL)",
      shortName: "Techno Main Salt Lake",
      type: "Private",
      tier: "average",
      nirfRank: 200,
      location: "Kolkata, West Bengal",
      fees: 115000,
      averagePackage: 4.6,
      highestPackage: 15.0,
      campusSize: "5 Acres",
      hostels: "Off-campus PG options, easily accessible city location",
      topRecruiters: ["TCS", "Cognizant", "Wipro", "Intellect Design", "Mindtree", "Tech Mahindra"],
      keySpecs: ["IT Hub Location", "WBJEE Preferred Choice", "Strong City Connect", "Edge Fest"],
      about: "Situated in Kolkata's IT hub (Sector V), Techno Main Salt Lake provides excellent industry connectivity and high volume IT service recruitments.",
      reviews: [
        {
          id: "r-tmsl-1",
          reviewer: "Rimi Dey",
          batch: "B.Tech CSE (Batch of 2025)",
          rating: 3.9,
          title: "Prime Location and Steady Placements",
          academics: 3.7,
          placement: 4,
          infrastructure: 3.5,
          studentLife: 4.3,
          text: "Being in Sector V gives us direct access to tech companies. Placements are solid for CSE/IT branches."
        }
      ]
    },
    {
      id: "darbhanga-college",
      name: "Darbhanga College of Engineering (DCE)",
      shortName: "Darbhanga Engineering",
      type: "State Government",
      tier: "average",
      nirfRank: 280,
      location: "Darbhanga, Bihar",
      fees: 15000,
      averagePackage: 4.2,
      highestPackage: 10.0,
      campusSize: "42 Acres",
      hostels: "2 Boys Hostels, 1 Girls Hostel, basic government mess plans",
      topRecruiters: ["TCS", "HCL", "Prism Cement", "Wipro", "Alstom", "L&T"],
      keySpecs: ["Extremely Low Govt Fees", "High Bihar Domicile Choice", "Calm Academic Setting", "Navtarang Fest"],
      about: "Established in 2008, DCE Darbhanga is a public engineering college in Bihar, offering B.Tech at highly subsidized government fee rates.",
      reviews: [
        {
          id: "r-dce-1",
          reviewer: "Sanjeet Kumar",
          batch: "B.Tech CSE (Batch of 2024)",
          rating: 3.7,
          title: "Unmatched ROI for Local Students",
          academics: 3.8,
          placement: 3.5,
          infrastructure: 3.6,
          studentLife: 3.8,
          text: "Fees are extremely low. Placements are growing through pooled drives in Patna. Good for competitive exam prep."
        }
      ]
    },
    {
      id: "bit-durg",
      name: "Bhilai Institute of Technology (BIT)",
      shortName: "BIT Durg",
      type: "Private",
      tier: "average",
      nirfRank: 180,
      location: "Durg, Chhattisgarh",
      fees: 85000,
      averagePackage: 4.1,
      highestPackage: 12.0,
      campusSize: "150 Acres",
      hostels: "Hostels with dining halls, sports arenas, green campus layout",
      topRecruiters: ["TCS", "Wipro", "Cognizant", "Adani Group", "Jindal Steel", "L&T"],
      keySpecs: ["Oldest Private College in CG", "Excellent Core Laboratories", "Strong Steel Sector Links", "Ojas Fest"],
      about: "BIT Durg is Chhattisgarh's premier private institution, noted for core steel sector recruitment and software service packages.",
      reviews: [
        {
          id: "r-bitd-1",
          reviewer: "Ritesh Dewangan",
          batch: "B.Tech Mechanical (Batch of 2024)",
          rating: 4.0,
          title: "Top Private Choice in Chhattisgarh",
          academics: 4,
          placement: 3.8,
          infrastructure: 4.1,
          studentLife: 4,
          text: "BIT is very famous here. Placements in IT and steel sectors (Adani/Jindal) are very consistent."
        }
      ]
    },
    {
      id: "sinhgad-pune",
      name: "Sinhgad College of Engineering (SCOE)",
      shortName: "Sinhgad Pune",
      type: "Private",
      tier: "average",
      nirfRank: 195,
      location: "Pune, Maharashtra",
      fees: 115000,
      averagePackage: 4.4,
      highestPackage: 15.0,
      campusSize: "85 Acres",
      hostels: "Large hostel complex, Pune weather, multi-cuisine messes",
      topRecruiters: ["Cognizant", "TCS", "Capgemini", "Accenture", "L&T Infotech", "Volkswagen"],
      keySpecs: ["Sprawling Vadgaon Hill Campus", "Central Placement Cell", "Energetic Student Life", "Karandak Fest"],
      about: "SCOE Pune is famous for its hilltop campus in Vadgaon, hosting massive student festivals and offering centralized placement drives across the Sinhgad Group.",
      reviews: [
        {
          id: "r-scoe-1",
          reviewer: "Ajay Ghorpade",
          batch: "B.Tech ECE (Batch of 2025)",
          rating: 3.8,
          title: "Huge Campus and Active Festivals",
          academics: 3.6,
          placement: 3.8,
          infrastructure: 4.2,
          studentLife: 4.5,
          text: "Vadgaon campus is beautiful. Centralized placements are decent, and Sinhgad Karandak is the best fest in Pune."
        }
      ]
    },
    {
      id: "mvj-bangalore",
      name: "MVJ College of Engineering (MVJCE)",
      shortName: "MVJ Bangalore",
      type: "Private",
      tier: "average",
      nirfRank: 220,
      location: "Bengaluru, Karnataka",
      fees: 220000,
      averagePackage: 5.2,
      highestPackage: 16.0,
      campusSize: "15 Acres",
      hostels: "In-campus hostels, Wi-Fi facilities, hygienic mess",
      topRecruiters: ["Accenture", "TCS", "Wipro", "Infosys", "Toyota", "Capgemini"],
      keySpecs: ["Whitefield Location", "VTU Affiliated", "Consistent IT placements", "Swayam Fest"],
      about: "Situated near Bengaluru's Whitefield tech corridor, MVJCE provides direct industry access and high-volume placement drives for IT professionals.",
      reviews: [
        {
          id: "r-mvj-1",
          reviewer: "Supreeth Gowda",
          batch: "B.Tech CSE (Batch of 2024)",
          rating: 3.9,
          title: "Great Location near Whitefield Tech Parks",
          academics: 3.8,
          placement: 4,
          infrastructure: 3.8,
          studentLife: 3.9,
          text: "The proximity to Whitefield is a huge advantage for internships. Placements for CSE/ISE are consistent."
        }
      ]
    },
    {
      id: "lnct-bhopal",
      name: "Lakshmi Narain College of Technology (LNCT)",
      shortName: "LNCT Bhopal",
      type: "Private",
      tier: "average",
      nirfRank: 165,
      location: "Bhopal, Madhya Pradesh",
      fees: 110000,
      averagePackage: 4.5,
      highestPackage: 14.0,
      campusSize: "45 Acres",
      hostels: "On-campus hostels, clean dining halls, library connect",
      topRecruiters: ["Cognizant", "Wipro", "TCS", "Infosys", "Capgemini", "L&T"],
      keySpecs: ["Top Private in MP", "Discipline-focused", "Massive Placement Records", "Srishti Fest"],
      about: "LNCT Bhopal is highly regarded in Central India, featuring structured academic schedules and colossal placement drives.",
      reviews: [
        {
          id: "r-lnct-1",
          reviewer: "Preeti Mishra",
          batch: "B.Tech IT (Batch of 2025)",
          rating: 3.9,
          title: "Consistent Placements in Central India",
          academics: 4,
          placement: 4.1,
          infrastructure: 3.8,
          studentLife: 3.5,
          text: "LNCT is known for its discipline and high placement rates in software services firms."
        }
      ]
    },
    {
      id: "vgec-ahmedabad",
      name: "Vishwakarma Government Engineering College (VGEC)",
      shortName: "VGEC Ahmedabad",
      type: "State Government",
      tier: "average",
      nirfRank: 240,
      location: "Ahmedabad, Gujarat",
      fees: 12000,
      averagePackage: 5.5,
      highestPackage: 15.0,
      campusSize: "50 Acres",
      hostels: "Govt hostels, very low charges, mess facilities",
      topRecruiters: ["TCS", "L&T", "Adani Group", "Cybage", "Torrent Power", "Ford"],
      keySpecs: ["Extremely Low Govt Fees", "GTU Main Campus Adjacent", "Good ROI", "Vishwasen Fest"],
      about: "VGEC is a premier government engineering college in Gujarat, located next to GTU campus, offering high ROI and solid state-level placements.",
      reviews: [
        {
          id: "r-vgec-1",
          reviewer: "Nirav Patel",
          batch: "B.Tech CSE (Batch of 2024)",
          rating: 4.1,
          title: "Excellent ROI for Gujarat Students",
          academics: 3.8,
          placement: 4,
          infrastructure: 3.9,
          studentLife: 4,
          text: "Tuition fees are negligible. Placements for CS/IT/EC are solid. Best alternative to LD College."
        }
      ]
    },
    {
      id: "gmrit-ap",
      name: "GMR Institute of Technology (GMRIT)",
      shortName: "GMRIT Rajam",
      type: "Private",
      tier: "average",
      nirfRank: 230,
      location: "Rajam, Andhra Pradesh",
      fees: 105000,
      averagePackage: 4.8,
      highestPackage: 12.0,
      campusSize: "117 Acres",
      hostels: "State-of-the-art Hostels, Wi-Fi campus, gym, green landscapes",
      topRecruiters: ["Wipro", "TCS", "Cognizant", "GMR Group", "L&T", "Mindtree"],
      keySpecs: ["GMR Group Incubation", "Beautiful Green Campus", "Structured Placements", "Stepcone Fest"],
      about: "Sponsored by GMR Varalakshmi Foundation, GMRIT offers autonomous, industry-linked training with a scenic campus in Rajam.",
      reviews: [
        {
          id: "r-gmrit-1",
          reviewer: "Sravan Kumar",
          batch: "B.Tech CSE (Batch of 2024)",
          rating: 4.0,
          title: "Lush Green Campus and Decent Placements",
          academics: 4,
          placement: 3.9,
          infrastructure: 4.4,
          studentLife: 3.9,
          text: "The campus environment is peaceful and green. Placements are structured with top companies."
        }
      ]
    },
    {
      id: "sona-salem",
      name: "Sona College of Technology",
      shortName: "Sona Salem",
      type: "Private",
      tier: "average",
      nirfRank: 250,
      location: "Salem, Tamil Nadu",
      fees: 95000,
      averagePackage: 4.6,
      highestPackage: 12.0,
      campusSize: "32 Acres",
      hostels: "AC & Non-AC Hostels, multi-cuisine messes",
      topRecruiters: ["Cognizant", "Infosys", "Cisco", "TCS", "Sona Star", "Tech Mahindra"],
      keySpecs: ["Sona Research Center", "Strong Textiles & Core Labs", "Consistent Placement Records", "Sona Fest"],
      about: "Sona College is an autonomous private college in Salem, recognized for core research in textile and electrical studies, alongside IT recruits.",
      reviews: [
        {
          id: "r-sona-1",
          reviewer: "K. Vignesh",
          batch: "B.Tech EEE (Batch of 2025)",
          rating: 4.0,
          title: "Solid Placements and Good Research Facilities",
          academics: 4,
          placement: 3.9,
          infrastructure: 4.2,
          studentLife: 3.8,
          text: "Sona College offers solid placement support. Research labs are sponsored by government grants."
        }
      ]
    }
  ],

  exams: [
    {
      id: "jee-main",
      name: "JEE Main",
      fullName: "Joint Entrance Examination - Main",
      conductingBody: "National Testing Agency (NTA)",
      date: "Session 1: Jan 2027 | Session 2: Apr 2027",
      deadline: "December 2026",
      eligibility: "Class 12 pass or appearing with Physics, Chemistry, and Mathematics. No age limit.",
      about: "JEE Main is the gateway exam for admissions to NITs, IIITs, and Centrally Funded Technical Institutions (CFTIs). It also serves as the screening test for JEE Advanced.",
      officialLink: "https://jeemain.nta.nic.in"
    },
    {
      id: "jee-advanced",
      name: "JEE Advanced",
      fullName: "Joint Entrance Examination - Advanced",
      conductingBody: "One of the seven zonal IITs under the Joint Admission Board (JAB)",
      date: "May 2027",
      deadline: "April 2027 (After JEE Main results)",
      eligibility: "Top 2,50,000 qualifiers in JEE Main, satisfying category-wise cutoffs.",
      about: "JEE Advanced is the sole exam for admission to undergraduate programs (B.Tech, B.S., Dual Degree) at the 23 Indian Institutes of Technology (IITs). It is renowned for its high difficulty.",
      officialLink: "https://jeeadv.ac.in"
    },
    {
      id: "bitsat",
      name: "BITSAT",
      fullName: "BITS Admission Test",
      conductingBody: "Birla Institute of Technology and Science (BITS) Pilani",
      date: "Session 1: May 2027 | Session 2: June 2027",
      deadline: "April 2027",
      eligibility: "Class 12 pass with Physics, Chemistry, and Mathematics (min 75% aggregate in PCM and min 60% individually).",
      about: "BITSAT is a computer-based online test for admissions to integrated first-degree programs at BITS campuses in Pilani, Goa, and Hyderabad.",
      officialLink: "https://www.bitsadmission.com"
    },
    {
      id: "viteee",
      name: "VITEEE",
      fullName: "VIT Engineering Entrance Examination",
      conductingBody: "Vellore Institute of Technology (VIT)",
      date: "April 2027",
      deadline: "March 2027",
      eligibility: "Class 12 pass with Physics, Chemistry, and Mathematics/Biology with at least 60% aggregate.",
      about: "VITEEE is held annually for admission to B.Tech programs at VIT campuses in Vellore, Chennai, Bhopal, and Amaravati.",
      officialLink: "https://viteee.vit.ac.in"
    },
    {
      id: "mhtcet",
      name: "MHT CET",
      fullName: "Maharashtra Health and Technical Common Entrance Test",
      conductingBody: "State Common Entrance Test Cell, Maharashtra",
      date: "May 2027",
      deadline: "March 2027",
      eligibility: "Class 12 pass with PCM and domicile of Maharashtra state (for state quota seats).",
      about: "MHT CET is the entrance exam for admission to B.Tech programs in government and private institutions in the state of Maharashtra, including COEP, VJTI, and ICT.",
      officialLink: "https://cetcell.mahacet.org"
    }
  ],

  faqs: [
    {
      question: "Which B.Tech college has the highest placement package in India?",
      answer: "IITs (like IIT Bombay, IIT Delhi, and IIT Madras) generally secure the highest placement packages, with international offers reaching up to 1.5 to 2 Crore+ INR. However, for average package packages, IIIT Hyderabad has one of the highest undergraduate average salaries in the country, averaging over 30 LPA for computer science."
    },
    {
      question: "What is the difference between IITs and NITs?",
      answer: "IITs (Indian Institutes of Technology) are institutes of national importance governed by their own senate, giving them high academic autonomy. They receive more research funding and have higher global rankings. NITs (National Institutes of Technology) are also premier institutions but are slightly more regulated, and half of their seats are reserved for students from their home state."
    },
    {
      question: "Can I get admission to BITS Pilani through JEE Main?",
      answer: "No, BITS Pilani does not accept JEE Main scores for admission. You must appear for BITSAT (BITS Admission Test) and meet their eligibility requirements. BITS also offers direct admission to board toppers of central and state boards."
    },
    {
      question: "What is the average cost of B.Tech at IITs?",
      answer: "The tuition fee for B.Tech at IITs is approximately 2 to 2.25 Lakhs per annum for general category students. Adding hostel and mess fees, the total cost averages around 2.5 to 3 Lakhs per year. Scholarships and complete fee waivers are available for SC/ST and economically backward students."
    },
    {
      question: "Is there an attendance policy in engineering colleges?",
      answer: "Most engineering colleges, including IITs and NITs, require 75% attendance to sit for examinations. However, BITS Pilani is famous for its 'Zero Attendance' policy, giving students complete freedom to manage their classes, though quizzes and exams must still be attended."
    }
  ]
};

// Export to window object for browser access
window.collegeData = collegeData;
