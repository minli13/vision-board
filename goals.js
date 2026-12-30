const goals = [
  {
    caption: "Programming",
    frames: [
      { shape: "wide", photos: [
        { src: "assets/web/hackathon.webp", alt: "Team working together on laptops", goal: "3 hackathons", note: "Compete in all 3 and win at least 1." }
      ] },
      { shape: "tall", photos: [
        { src: "assets/web/programming.webp", alt: "Code on a monitor", goal: "Finish 4 personal projects", note: "Learn 4 new concepts or languages." }
      ] }
    ],
    tape: ""
  },
  {
    caption: "Exercise",
    frames: [
      { shape: "wide", photos: [
        { src: "assets/web/woman_stretching.webp", alt: "Women stretching on mats", goal: "3 days a week", note: "Exercise or stretch for 30 minutes." }
      ] },
      { shape: "tall", photos: [
        { src: "assets/web/nutrition.webp", alt: "Eggs on avocado toast", goal: "Eat on time", note: "Cook 3 meals at home each week." }
      ] },
      { shape: "wide", photos: [
        { src: "assets/web/dumbbells.webp", alt: "Pair of dumbbells", goal: "25 lb biceps curl", note: "Strength train 3 times a week." }
      ] }
    ],
    tape: "lilac"
  },
  {
    caption: "Hobbies",
    frames: [
      { shape: "tall", photos: [
        { src: "assets/web/chess.webp", alt: "Chess pieces on a board", goal: "1500+ Elo", note: "Reach a rating of 1500 or higher on Chess.com." },
        { src: "assets/web/crochet.webp", alt: "Crocheted bags", goal: "A flower bag", note: "Crochet a small bag with flowers on it." },
        { src: "assets/web/reading.webp", alt: "Open book in warm light", goal: "An hour a day", note: "Spend 60 minutes reading every day." }
      ] },
      { shape: "wide", photos: [
        { src: "assets/web/crochet_bear.webp", alt: "Crocheted bear beside yarn", goal: "A little bear", note: "Crochet my own stuffed bear." },
        { src: "assets/web/bookshelf.webp", alt: "Shelves of manga", goal: "Japanese practice", note: "Read a book in Japanese." }
      ] },
      { shape: "wide", photos: [
        { src: "assets/web/reading_girl.webp", alt: "Reading outdoors in the grass", goal: "12 books in 2027", note: "Read one a month on average." }
      ] }
    ],
    tape: "sage"
  },
  {
    caption: "Time with friends",
    frames: [
      { shape: "wide", photos: [
        { src: "assets/web/friends_at_ocean.webp", alt: "Friends sitting by the sea", goal: "Disneyland", note: "Plan a trip to Disneyland with my friends." }
      ] },
      { shape: "tall", photos: [
        { src: "assets/web/museum_visit.webp", alt: "Visiting a museum", goal: "2 visits", note: "Visit 2 museums or art galleries." }
      ] },
      { shape: "wide", photos: [
        { src: "assets/web/concert.webp", alt: "Crowd at a concert", goal: "2 concerts", note: "Go to 2 concerts with friends." },
        { src: "assets/web/cinema.webp", alt: "Cinema lights at night", goal: "4 movies", note: "See 4 movies at the theatre." }
      ] }
    ],
    tape: "lilac"
  },
  {
    caption: "Career",
    frames: [
      { shape: "tall", photos: [
        { src: "assets/web/office_working_together.webp", alt: "Colleagues working together", goal: "An internship", note: "Land a software engineering internship." }
      ] },
      { shape: "tall", photos: [
        { src: "assets/web/office.webp", alt: "Bright open office", goal: "My next job", note: "Apply for jobs and land a role as a software engineer." }
      ] }
    ],
    tape: ""
  },
  {
    caption: "Independence",
    frames: [
      { shape: "wide", photos: [
        { src: "assets/web/woman_driving.webp", alt: "Driver on the open road", goal: "My license", note: "Get my driver’s license before I graduate." },
        { src: "assets/web/self_capture.webp", alt: "Taking a mirror portrait", goal: "Take more photos", note: "Post at least one a month on social media." }
      ] },
      { shape: "tall", photos: [
        { src: "assets/web/woman_driving_sun.webp", alt: "Sunlight through a car windshield", goal: "A boba run", note: "Take my first solo drive to get boba." }
      ] },
      { shape: "square", photos: [
        { src: "assets/web/beauty_products.webp", alt: "Self-care products on a tray", goal: "Skincare", note: "Build a skincare routine I can stick to." }
      ] }
    ],
    tape: "sage"
  }
];
const cards = goals.flatMap(goal => goal.frames.map(frame => ({ ...goal, ...frame })));
