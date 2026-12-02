export type Profile = {
  id: string;
  name: string;
  age: number;
  photo: string;
  bio: string;
  city: string;
  interests: string[];
};

type SeedProfile = Omit<Profile, "id" | "photo">;

const people: SeedProfile[] = [
  { name: "Ananya", age: 24, city: "Bengaluru", bio: "Usually chasing golden hour, a good gig, or a coffee shop I haven't tried yet.", interests: ["Photography", "Indie music", "Coffee"] },
  { name: "Arjun", age: 26, city: "Mumbai", bio: "Give me a rainy Sunday, an old Hindi record, and a window seat on the local.", interests: ["Vinyl", "Cycling", "Cooking"] },
  { name: "Meera", age: 25, city: "Chennai", bio: "I draw the people I meet on trains. My sketchbook has travelled further than my suitcase.", interests: ["Illustration", "Train travel", "Filter coffee"] },
  { name: "Kabir", age: 27, city: "Pune", bio: "Slow runner with excellent snack stops. Always looking for a new trail in the hills.", interests: ["Hiking", "Running", "Street food"] },
  { name: "Zoya", age: 23, city: "Hyderabad", bio: "My favourite part of any bookstore is the handwritten recommendation shelf.", interests: ["Bookshops", "Poetry", "Baking"] },
  { name: "Dev", age: 24, city: "Bengaluru", bio: "I make elaborate breakfasts and playlists with suspiciously specific titles.", interests: ["Cooking", "Indie music", "Badminton"] },
  { name: "Isha", age: 26, city: "Delhi", bio: "Ask me about the time a pottery class turned into my entire personality.", interests: ["Ceramics", "Museums", "Chai"] },
  { name: "Ayaan", age: 25, city: "Kochi", bio: "I know a quiet stretch of beach and the best place for lime soda afterwards.", interests: ["Surfing", "Film", "Sketching"] },
  { name: "Tara", age: 22, city: "Pune", bio: "Learning bass guitar one questionable cover at a time. Tell me what to learn next.", interests: ["Live music", "Thrifting", "Guitar"] },
  { name: "Rohan", age: 28, city: "Jaipur", bio: "Weekends are for early rides through the old city and long breakfasts after.", interests: ["Cycling", "Architecture", "Breakfast"] },
  { name: "Kavya", age: 24, city: "Mumbai", bio: "Here for a doubles partner who's equally serious about post-game pani puri.", interests: ["Tennis", "Street food", "Podcasts"] },
  { name: "Neel", age: 26, city: "Kolkata", bio: "I take board games just seriously enough to bring snacks for the whole table.", interests: ["Board games", "Cooking", "Jazz"] },
  { name: "Aditi", age: 27, city: "Bengaluru", bio: "Balcony gardener. My basil is thriving and my tomatoes have requested privacy.", interests: ["Gardening", "Baking", "Birding"] },
  { name: "Ishaan", age: 23, city: "Ahmedabad", bio: "Building a map of my favourite dosa places, one extremely thorough lunch at a time.", interests: ["Food walks", "Maps", "Cricket"] },
  { name: "Nila", age: 25, city: "Chennai", bio: "I make short films on my phone and drag my friends into the credits.", interests: ["Filmmaking", "Dance", "Beaches"] },
  { name: "Veer", age: 29, city: "Chandigarh", bio: "I can teach you my grandmother's paratha recipe if you handle the playlist.", interests: ["Cooking", "Road trips", "Folk music"] },
  { name: "Sana", age: 26, city: "Lucknow", bio: "I pick walking routes by which old buildings and little bakeries we'll pass.", interests: ["Architecture", "Walking", "Bakeries"] },
  { name: "Nikhil", age: 24, city: "Hyderabad", bio: "New to bouldering. Currently better at cheering people on than reaching the top.", interests: ["Climbing", "Coffee", "Puzzles"] },
  { name: "Riya", age: 23, city: "Delhi", bio: "There's always a second cinema ticket in my bag for someone willing to go in blind.", interests: ["Cinema", "Photography", "Bookshops"] },
  { name: "Aman", age: 27, city: "Indore", bio: "I swap recipes for road trip stories. My poha has a surprisingly loyal following.", interests: ["Food walks", "Travel", "Football"] },
  { name: "Avani", age: 28, city: "Kochi", bio: "Weekend swimmer with a weakness for secondhand novels full of other people's notes.", interests: ["Swimming", "Reading", "Markets"] },
  { name: "Kiran", age: 25, city: "Bengaluru", bio: "Working through the cafés on my street in strict croissant order.", interests: ["Coffee", "Animation", "Badminton"] },
  { name: "Dia", age: 24, city: "Jaipur", bio: "I'm learning block printing and now everything I own is covered in tiny blue flowers.", interests: ["Printmaking", "Design", "Travel"] },
  { name: "Samar", age: 30, city: "Mumbai", bio: "Happiest digging through record-store crates until a completely unfamiliar song finds me.", interests: ["Vinyl", "Jazz", "Photography"] },
  { name: "Leela", age: 27, city: "Kolkata", bio: "My idea of a perfect evening is a long adda and the last ferry across the river.", interests: ["Poetry", "Film", "Riverside walks"] },
  { name: "Adil", age: 26, city: "Srinagar", bio: "Weekend hiker with a camera roll full of mountain views and other people's dogs.", interests: ["Hiking", "Dogs", "Photography"] },
  { name: "Myra", age: 22, city: "Shillong", bio: "Trying to hear every local band at least once. I always save room near the front.", interests: ["Gigs", "Bass guitar", "Coffee"] },
  { name: "Rishi", age: 28, city: "Nagpur", bio: "Teaching myself chess. My little nephew remains my toughest opponent.", interests: ["Chess", "Cricket", "Podcasts"] },
  { name: "Vidya", age: 25, city: "Mysuru", bio: "Somewhere between a sunrise yoga class and a very unhurried masala dosa.", interests: ["Yoga", "Sketching", "Cycling"] },
  { name: "Sid", age: 24, city: "Pune", bio: "I keep a running list of tiny comedy shows. Come help me find the next favourite.", interests: ["Comedy", "Basketball", "Cooking"] },
  { name: "Noor", age: 26, city: "Bhopal", bio: "Learning my way around a telescope. I can reliably point out the moon so far.", interests: ["Stargazing", "Reading", "Kayaking"] },
  { name: "Dhruv", age: 29, city: "Dehradun", bio: "Early riser for mountain walks, late riser for absolutely everything else.", interests: ["Trail running", "Tea", "Birding"] },
];

export const profiles: Profile[] = people.map((person, index) => {
  const id = String(index + 1).padStart(2, "0");
  return { ...person, id, photo: `/profiles/${id}.webp` };
});

