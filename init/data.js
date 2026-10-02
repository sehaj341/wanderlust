const { coordinates } = require("@maptiler/client");

const SampleListings = [
  {
    title: "Sunset Beach Resort",
    description: "A relaxing beachfront resort with crystal-clear waters, perfect for a weekend getaway.",
    price: 120,
    location: "Goa",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [74.1240, 15.2993], // [longitude, latitude]
    },
    image: {
      url:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
      filename:"listingimage",
    }
 },
  {
    title: "Mountain View Cabin",
    description: "A cozy cabin surrounded by pine trees, offering scenic mountain views and hiking trails.",
    price: 90,
    location: "Manali",
    country: "India",
    image: {
      url:"https://images.unsplash.com/photo-1501785888041-af3ef285b470",
       filename:"listingimage", 
    }
    },
 
  {
    title: "Countryside Cottage",
    description: "A peaceful countryside escape with a private garden and fresh air.",
    price: 70,
    location: "Bath",
    country: "United Kingdom",
    image: {
      url:"https://images.unsplash.com/photo-1505691938895-1758d7feb511",
       filename:"listingimage",
    }
  },
  
  {
    title: "Tropical Jungle Lodge",
    description: "Eco-friendly lodge surrounded by dense rainforest and exotic wildlife.",
    price: 110,
    location: "Kuching",
    country: "Malaysia",
    image: {
      url:"https://images.unsplash.com/photo-1506744038136-46273834b3fb",
       filename:"listingimage",
    }
  },
  {
    title: "Ski Paradise Chalet",
    description: "Charming wooden chalet near ski slopes with a cozy fireplace.",
    price: 180,
    location: "Zermatt",
    country: "Switzerland",
    image: {
      url:"https://images.unsplash.com/photo-1544986581-efac024faf62",
       filename:"listingimage",
    }
  },

  {
    title: "Oceanfront Bungalow",
    description: "Private bungalow right on the beach, ideal for romantic escapes.",
    price: 140,
    location: "Phuket",
    country: "Thailand",
    image: {
      url:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
       filename:"listingimage",
    }
  },
   {
    title: "Island Paradise Resort",
    description: "Beachfront resort with palm trees and turquoise waters for a perfect tropical escape.",
    price: 210,
    location: "Bora Bora",
    country: "French Polynesia",
    image: {
      url:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
       filename:"listingimage",
    }
  },
  {
    title: "Rustic Barn Stay",
    description: "Converted barn with rustic charm, surrounded by farmlands and nature trails.",
    price: 75,
    location: "Yorkshire",
    country: "United Kingdom",
    image:{
      url: "https://images.unsplash.com/photo-1566073771259-6a8506099945",
       filename:"listingimage",
      }

  },
  {
    title: "Modern Loft Studio",
    description: "Sleek loft apartment in the city center with great skyline views.",
    price: 160,
    location: "New York",
    country: "USA",
    image: {
      url:"https://images.unsplash.com/photo-1502672260266-1c1ef2d93688",
       filename:"listingimage",
    }
  },
  {
    title: "Vineyard Estate Stay",
    description: "Elegant stay in a wine estate with tasting tours included.",
    price: 220,
    location: "Tuscany",
    country: "Italy",
    image: {
      url:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
       filename:"listingimage",
    }
  },
  {
    title: "Rainforest Treehouse",
    description: "Unique treehouse stay surrounded by lush greenery and exotic birds.",
    price: 130,
    location: "Costa Rica",
    country: "Costa Rica",
    image: {
      url:"https://images.unsplash.com/photo-1506744038136-46273834b3fb",
       filename:"listingimage",
    }
  },
  {
    title: "Clifftop Villa",
    description: "Luxurious villa perched on a cliff with panoramic sea views.",
    price: 300,
    location: "Santorini",
    country: "Greece",
    image: {
      url:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
       filename:"listingimage",
    }
  },
  {
    title: "Safari Lodge",
    description: "Luxury safari lodge offering guided tours and close encounters with wildlife.",
    price: 240,
    location: "Maasai Mara",
    country: "Kenya",
    image: {
      url:"https://images.unsplash.com/photo-1543248939-ec7e95b7a3e6",
       filename:"listingimage",
    }
  },
  {
    title: "Riverfront Cottage",
    description: "Charming riverside stay with fishing and canoeing activities.",
    price: 95,
    location: "Kerala",
    country: "India",
    image: {
      url:"https://images.unsplash.com/photo-1506744038136-46273834b3fb",
       filename:"listingimage",
    }
  }
];



module.exports={
    data:SampleListings
};
