// Real places to stay in Kenya. Positions and contacts come from OpenStreetMap, Wikidata and each hotel's own website.
// Photographs are from Wikimedia Commons under open licences, with the photographer named on every one.
export const HERO = [
  {"f":"hero-ziwani.webp","region":"Tsavo and Taita","line":"Kilimanjaro, from the edge of Tsavo West","by":"CT Cooper","lic":"CC BY 3.0","url":"https://commons.wikimedia.org/wiki/File:Mount_Kilimanjaro_from_the_Sante_River_within_the_Voyager_Ziwani_Safari_Camp,_on_the_edge_of_the_Tsavo_West_National_Park,_near_Ziwani,_Kenya_10.jpg"},
  {"f":"hero-angama.webp","region":"Mara","line":"Evening above the Maasai Mara","by":"Stumorrisonza","lic":"CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Angama_Mara_2018_086.jpg"},
  {"f":"hero-english-point.webp","region":"Coast","line":"A dhow in Mombasa harbour","by":"Bahnfrend","lic":"CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Hotel_English_Point_Marina_%26_Spa,_2025_(01).jpg"},
  {"f":"hero-waterlovers.webp","region":"Coast","line":"Midday on Diani beach","by":"John Hickey-Fry","lic":"CC BY 2.0","url":"https://commons.wikimedia.org/wiki/File:WaterLovers_Beach_Resort.jpg"},
];

const stays = [
  {
    id: "angama-mara", name: "Angama Mara", place: "Maasai Mara", region: "Mara", kind: "Lodge", lat: -1.27396, lon: 34.97106, web: "https://angama.com/", guide: "Maasai Mara National Reserve", text: "On the edge of the escarpment, with the whole Mara laid out below the deck.",
    photos: [
      {"f":"angama-mara-1.webp","title":"Angama Mara 2018 086","by":"Stumorrisonza","lic":"CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Angama_Mara_2018_086.jpg"},
    ],
  },
  {
    id: "keekorok", name: "Keekorok Lodge", place: "Maasai Mara", region: "Mara", kind: "Lodge", lat: -1.589, lon: 35.23576, web: "https://www.keekoroklodge.com/", guide: "Maasai Mara National Reserve", text: "Inside the reserve. A raised wooden walkway takes you over the grass to a deck by the hippo pool.",
    photos: [
      {"f":"keekorok-1.webp","title":"Keekorok 2013 - panoramio (2)","by":"Roma Neus","lic":"CC BY 3.0","url":"https://commons.wikimedia.org/wiki/File:Keekorok_2013_-_panoramio_(2).jpg"},
      {"f":"keekorok-2.webp","title":"Keekorok 2013 - panoramio (6)","by":"Roma Neus","lic":"CC BY 3.0","url":"https://commons.wikimedia.org/wiki/File:Keekorok_2013_-_panoramio_(6).jpg"},
      {"f":"keekorok-3.webp","title":"Keekorok 2013 - panoramio (10)","by":"Roma Neus","lic":"CC BY 3.0","url":"https://commons.wikimedia.org/wiki/File:Keekorok_2013_-_panoramio_(10).jpg"},
      {"f":"keekorok-4.webp","title":"Keekorok 2013 - panoramio (1)","by":"Roma Neus","lic":"CC BY 3.0","url":"https://commons.wikimedia.org/wiki/File:Keekorok_2013_-_panoramio_(1).jpg"},
      {"f":"keekorok-5.webp","title":"Keekorok 2013 - panoramio (4)","by":"Roma Neus","lic":"CC BY 3.0","url":"https://commons.wikimedia.org/wiki/File:Keekorok_2013_-_panoramio_(4).jpg"},
      {"f":"keekorok-6.webp","title":"Keekorok 2013 - panoramio (5)","by":"Roma Neus","lic":"CC BY 3.0","url":"https://commons.wikimedia.org/wiki/File:Keekorok_2013_-_panoramio_(5).jpg"},
    ],
  },
  {
    id: "karen-blixen-camp", name: "Karen Blixen Camp", place: "Mara North", region: "Mara", kind: "Camp", lat: -1.187696, lon: 35.05718, web: "https://www.karenblixencamp.com/", guide: "Maasai Mara National Reserve", text: "Tents under the trees in the Mara North Conservancy, next to the reserve.",
    photos: [
      {"f":"karen-blixen-camp-1.webp","title":"Afternoon sun through trees at Karen Blixen Camp, Northern Mara, Kenya","by":"Daniel Case","lic":"CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Afternoon_sun_through_trees_at_Karen_Blixen_Camp,_Northern_Mara,_Kenya.jpg"},
    ],
  },
  {
    id: "salt-lick", name: "Salt Lick Safari Lodge", place: "Taita Hills", region: "Tsavo and Taita", kind: "Lodge", lat: -3.54781, lon: 38.21721, web: "https://saltlicksafarilodge.com/", phone: "+254709111000", guide: "Tsavo West National Park", text: "Round huts on stilts above the waterholes, so the elephants come to you. There is a great stone fireplace in the lounge.",
    photos: [
      {"f":"salt-lick-1.webp","title":"Salt Lick Game Lodge from the south in the Taita Hills Wildlife Sanctuary, Kenya 2","by":"CT Cooper","lic":"CC BY 3.0","url":"https://commons.wikimedia.org/wiki/File:Salt_Lick_Game_Lodge_from_the_south_in_the_Taita_Hills_Wildlife_Sanctuary,_Kenya_2.jpg"},
      {"f":"salt-lick-2.webp","title":"Interior of Sarova Salt Lick","by":"HobsonM","lic":"CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Interior_of_Sarova_Salt_Lick.jpg"},
      {"f":"salt-lick-3.webp","title":"Salt Lick Game Lodge from the south in the Taita Hills Wildlife Sanctuary, Kenya","by":"CT Cooper","lic":"CC BY 3.0","url":"https://commons.wikimedia.org/wiki/File:Salt_Lick_Game_Lodge_from_the_south_in_the_Taita_Hills_Wildlife_Sanctuary,_Kenya.jpg"},
      {"f":"salt-lick-4.webp","title":"Salt Lick Lodge in the evening","by":"Leonora Enking","lic":"CC BY-SA 2.0","url":"https://commons.wikimedia.org/wiki/File:Salt_Lick_Lodge_in_the_evening.jpg"},
    ],
  },
  {
    id: "lions-bluff", name: "Lions Bluff Lodge", place: "Lumo Sanctuary", region: "Tsavo and Taita", kind: "Lodge", lat: -3.50089, lon: 38.20706, web: "https://lionsblufflodge.com/", phone: "+254717555498", guide: "Tsavo West National Park", text: "Thatched huts along a ridge in a sanctuary the community runs, with the plains of Tsavo far below.",
    photos: [
      {"f":"lions-bluff-1.webp","title":"Huts of the Lions Bluff Lodge within the LUMO Community Wildlife Sanctuary in Kenya 2","by":"CT Cooper","lic":"CC BY 3.0","url":"https://commons.wikimedia.org/wiki/File:Huts_of_the_Lions_Bluff_Lodge_within_the_LUMO_Community_Wildlife_Sanctuary_in_Kenya_2.jpg"},
      {"f":"lions-bluff-2.webp","title":"Bar of the Lions Bluff Lodge within the LUMO Community Wildlife Sanctuary in Kenya 2","by":"CT Cooper","lic":"CC BY 3.0","url":"https://commons.wikimedia.org/wiki/File:Bar_of_the_Lions_Bluff_Lodge_within_the_LUMO_Community_Wildlife_Sanctuary_in_Kenya_2.jpg"},
      {"f":"lions-bluff-3.webp","title":"Hut 3 from its entrance at the Lions Bluff Lodge within the LUMO Community Wildlife Sanctuary in Kenya","by":"CT Cooper","lic":"CC BY 3.0","url":"https://commons.wikimedia.org/wiki/File:Hut_3_from_its_entrance_at_the_Lions_Bluff_Lodge_within_the_LUMO_Community_Wildlife_Sanctuary_in_Kenya.jpg"},
      {"f":"lions-bluff-4.webp","title":"Balcony of Hut 3 at the Lions Bluff Lodge within the LUMO Community Wildlife Sanctuary in Kenya","by":"CT Cooper","lic":"CC BY 3.0","url":"https://commons.wikimedia.org/wiki/File:Balcony_of_Hut_3_at_the_Lions_Bluff_Lodge_within_the_LUMO_Community_Wildlife_Sanctuary_in_Kenya.jpg"},
      {"f":"lions-bluff-5.webp","title":"Restaurant of the Lions Bluff Lodge within the LUMO Community Wildlife Sanctuary in Kenya 2","by":"CT Cooper","lic":"CC BY 3.0","url":"https://commons.wikimedia.org/wiki/File:Restaurant_of_the_Lions_Bluff_Lodge_within_the_LUMO_Community_Wildlife_Sanctuary_in_Kenya_2.jpg"},
      {"f":"lions-bluff-6.webp","title":"Hut 2 of the Lions Bluff Lodge overlooking the savanna in LUMO Community Wildlife Sanctuary, Kenya 2","by":"CT Cooper","lic":"CC BY 3.0","url":"https://commons.wikimedia.org/wiki/File:Hut_2_of_the_Lions_Bluff_Lodge_overlooking_the_savanna_in_LUMO_Community_Wildlife_Sanctuary,_Kenya_2.jpg"},
    ],
  },
  {
    id: "ashnil-aruba", name: "Ashnil Aruba Lodge", place: "Tsavo East", region: "Tsavo and Taita", kind: "Lodge", lat: -3.35156, lon: 38.81891, web: "https://ashnilhotels.com/", guide: "Tsavo East National Park", text: "By the Aruba dam in Tsavo East, where the red elephants drink. Evenings start around the fire circle.",
    photos: [
      {"f":"ashnil-aruba-1.webp","title":"Chairs around a woodpile in the garden of the Ashnil Aruba Lodge in the Tsavo East National Park, Kenya","by":"CT Cooper","lic":"CC BY 3.0","url":"https://commons.wikimedia.org/wiki/File:Chairs_around_a_woodpile_in_the_garden_of_the_Ashnil_Aruba_Lodge_in_the_Tsavo_East_National_Park,_Kenya.jpg"},
      {"f":"ashnil-aruba-2.webp","title":"Logs in the garden of the Ashnil Aruba Lodge in the Tsavo East National Park, Kenya","by":"CT Cooper","lic":"CC BY 3.0","url":"https://commons.wikimedia.org/wiki/File:Logs_in_the_garden_of_the_Ashnil_Aruba_Lodge_in_the_Tsavo_East_National_Park,_Kenya.jpg"},
    ],
  },
  {
    id: "oasis-voi", name: "Oasis Hotel", place: "Voi", region: "Tsavo and Taita", kind: "Hotel", lat: -3.392356, lon: 38.564378, guide: "Voi", text: "A simple hotel in the middle of Voi town, handy for the train and the gates of Tsavo East.",
    photos: [
      {"f":"oasis-voi-1.webp","title":"Oasis Hotel and Guest House, Voi, 2025 (02)","by":"Bahnfrend","lic":"CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Oasis_Hotel_and_Guest_House,_Voi,_2025_(02).jpg"},
      {"f":"oasis-voi-2.webp","title":"Oasis Hotel and Guest House, Voi, 2025 (03)","by":"Bahnfrend","lic":"CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Oasis_Hotel_and_Guest_House,_Voi,_2025_(03).jpg"},
      {"f":"oasis-voi-3.webp","title":"Buffet breakfast, Oasis Hotel and Guest House, Voi, 2025 (01)","by":"Bahnfrend","lic":"CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Buffet_breakfast,_Oasis_Hotel_and_Guest_House,_Voi,_2025_(01).jpg"},
    ],
  },
  {
    id: "ol-tukai", name: "Ol Tukai Lodge", place: "Amboseli", region: "Amboseli", kind: "Lodge", lat: -2.6681, lon: 37.2825, web: "https://oltukailodge.com/", phone: "+254726249697", guide: "Amboseli National Park", text: "In the middle of Amboseli National Park, with fever trees over the lawn and Kilimanjaro across the border.",
    photos: [
      {"f":"ol-tukai-1.webp","title":"Night View at Ol Tukai Lodge, Kenya","by":"John Hickey-Fry","lic":"CC BY 2.0","url":"https://commons.wikimedia.org/wiki/File:Night_View_at_Ol_Tukai_Lodge,_Kenya.jpg"},
    ],
  },
  {
    id: "lake-nakuru-lodge", name: "Lake Nakuru Lodge", place: "Lake Nakuru", region: "Rift Valley", kind: "Lodge", lat: -0.42322, lon: 36.13001, web: "https://lakenakurulodge.com/", guide: "Lake Nakuru National Park", text: "Inside the national park, with green gardens that look down towards the lake.",
    photos: [
      {"f":"lake-nakuru-lodge-1.webp","title":"Lake Nakuru Lodge (7512942782)","by":"shankar s. from Dubai, united arab emirates","lic":"CC BY 2.0","url":"https://commons.wikimedia.org/wiki/File:Lake_Nakuru_Lodge_(7512942782).jpg"},
      {"f":"lake-nakuru-lodge-2.webp","title":"Lake Nakuru Lodge","by":"shankar s.","lic":"CC BY 2.0","url":"https://commons.wikimedia.org/wiki/File:Lake_Nakuru_Lodge.jpg"},
      {"f":"lake-nakuru-lodge-3.webp","title":"Lake Nakuru Lodge (7512935888)","by":"shankar s. from Dubai, united arab emirates","lic":"CC BY 2.0","url":"https://commons.wikimedia.org/wiki/File:Lake_Nakuru_Lodge_(7512935888).jpg"},
      {"f":"lake-nakuru-lodge-4.webp","title":"Lake Nakuru Lodge. Накуру, Кения - panoramio","by":"Николай Максимович","lic":"CC BY 3.0","url":"https://commons.wikimedia.org/wiki/File:Lake_Nakuru_Lodge._%D0%9D%D0%B0%D0%BA%D1%83%D1%80%D1%83,_%D0%9A%D0%B5%D0%BD%D0%B8%D1%8F_-_panoramio.jpg"},
    ],
  },
  {
    id: "lion-hill", name: "Sarova Lion Hill", place: "Lake Nakuru", region: "Rift Valley", kind: "Lodge", lat: -0.34626, lon: 36.12175, web: "https://www.sarovahotels.com/lionhill-nakuru/", phone: "+254709111000", guide: "Lake Nakuru National Park", text: "Cottages with small terraces on a hillside in the park. The lawn ends and the lake begins.",
    photos: [
      {"f":"lion-hill-1.webp","title":"Lake Nakuru from Sarova Lion Hill Game Lodge, Kenya","by":"Daniel Case","lic":"CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Lake_Nakuru_from_Sarova_Lion_Hill_Game_Lodge,_Kenya.jpg"},
      {"f":"lion-hill-2.webp","title":"Sarova Lion Hill Lodge","by":"John Hickey-Fry","lic":"CC BY 2.0","url":"https://commons.wikimedia.org/wiki/File:Sarova_Lion_Hill_Lodge.jpg"},
    ],
  },
  {
    id: "naivasha-sopa", name: "Lake Naivasha Sopa Resort", place: "Naivasha", region: "Rift Valley", kind: "Lodge", lat: -0.81214, lon: 36.39349, web: "https://www.sopalodges.com/", guide: "Naivasha", text: "Stone and thatch between tall fever trees on the south shore of Lake Naivasha.",
    photos: [
      {"f":"naivasha-sopa-1.webp","title":"Naivasha Sopa lodge","by":"shankar s.","lic":"CC BY 2.0","url":"https://commons.wikimedia.org/wiki/File:Naivasha_Sopa_lodge.jpg"},
    ],
  },
  {
    id: "camp-carnelleys", name: "Camp Carnelley's", place: "Naivasha", region: "Rift Valley", kind: "Camp", lat: -0.82739, lon: 36.33841, web: "https://www.campcarnelleys.com/", guide: "Naivasha", text: "Cottages and a campsite by Lake Naivasha, close to the boats and the road to Hell's Gate.",
    photos: [
      {"f":"camp-carnelleys-1.webp","title":"Camp Carnelley's (181090713)","by":"Daniel Aufgang","lic":"CC BY 3.0","url":"https://commons.wikimedia.org/wiki/File:Camp_Carnelley%27s_(181090713).jpg"},
    ],
  },
  {
    id: "the-ark", name: "The Ark", place: "Aberdare", region: "Aberdares", kind: "Lodge", lat: -0.34866, lon: 36.8119, guide: "Aberdare National Park", text: "A lodge shaped like a ship in the Aberdare forest. You walk in over a long wooden bridge and watch who comes to the waterhole.",
    photos: [
      {"f":"the-ark-1.webp","title":"Buffalo herd next to watering hole from The Ark, Aberdare National Park, Kenya","by":"Daniel Case","lic":"CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Buffalo_herd_next_to_watering_hole_from_The_Ark,_Aberdare_National_Park,_Kenya.jpg"},
      {"f":"the-ark-2.webp","title":"Aberdare National Park, Kenya - 51936726855","by":"Ninara","lic":"CC BY 2.0","url":"https://commons.wikimedia.org/wiki/File:Aberdare_National_Park,_Kenya_-_51936726855.jpg"},
      {"f":"the-ark-3.webp","title":"Aberdare National Park, Kenya - 51936117291","by":"Ninara","lic":"CC BY 2.0","url":"https://commons.wikimedia.org/wiki/File:Aberdare_National_Park,_Kenya_-_51936117291.jpg"},
      {"f":"the-ark-4.webp","title":"Aberdare National Park, Kenya (30746645283)","by":"Nina R from Africa","lic":"CC BY 2.0","url":"https://commons.wikimedia.org/wiki/File:Aberdare_National_Park,_Kenya_(30746645283).jpg"},
      {"f":"the-ark-5.webp","title":"African buffalo surveys his herd at Ark Lodge, Aberdare National Park, Kenya","by":"Daniel Case","lic":"CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:African_buffalo_surveys_his_herd_at_Ark_Lodge,_Aberdare_National_Park,_Kenya.jpg"},
      {"f":"the-ark-6.webp","title":"The Ark Lodge from approach road, Aberdare National Park, Kenya","by":"Daniel Case","lic":"CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:The_Ark_Lodge_from_approach_road,_Aberdare_National_Park,_Kenya.jpg"},
    ],
  },
  {
    id: "treetops", name: "Treetops Lodge", place: "Aberdare", region: "Aberdares", kind: "Lodge", lat: -0.36013, lon: 36.90061, web: "https://treetops.ke/", guide: "Aberdare National Park", text: "Built on stilts beside a waterhole. Princess Elizabeth was staying at Treetops in 1952 when she became Queen.",
    photos: [
      {"f":"treetops-1.webp","title":"View of Treetops","by":"ASH","lic":"Public domain","url":"https://commons.wikimedia.org/wiki/File:View_of_Treetops.JPG"},
      {"f":"treetops-2.webp","title":"Aberdares Treetops in 2007","by":"Ronald Robert","lic":"CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Aberdares_Treetops_in_2007.jpg"},
      {"f":"treetops-3.webp","title":"Treetops lodge","by":"Shyamal","lic":"CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Treetops_lodge.jpg"},
    ],
  },
  {
    id: "trademark", name: "Trademark Hotel", place: "Gigiri", region: "Nairobi", kind: "Hotel", lat: -1.23069, lon: 36.80404, web: "https://www.trademark-hotel.com/", guide: "Nairobi", text: "At Village Market in Gigiri, near the United Nations offices, with shops and food in the same building.",
    photos: [
      {"f":"trademark-1.webp","title":"Trademark Hotel (68360)","by":"DesiBoy101","lic":"CC BY 4.0","url":"https://commons.wikimedia.org/wiki/File:Trademark_Hotel_(68360).jpg"},
      {"f":"trademark-2.webp","title":"Wikimania 2025 - Chambre au Trademark Hotel 05","by":"Fawaz.tairou","lic":"CC BY 4.0","url":"https://commons.wikimedia.org/wiki/File:Wikimania_2025_-_Chambre_au_Trademark_Hotel_05.jpg"},
      {"f":"trademark-3.webp","title":"Trademark Hotel (34728)","by":"DesiBoy101","lic":"CC BY 4.0","url":"https://commons.wikimedia.org/wiki/File:Trademark_Hotel_(34728).jpg"},
      {"f":"trademark-4.webp","title":"Trademark Hotel, Nairobi, Kenya, seen from Gem Hotel","by":"Daniel Case","lic":"CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Trademark_Hotel,_Nairobi,_Kenya,_seen_from_Gem_Hotel.jpg"},
      {"f":"trademark-5.webp","title":"Wikimania 2025 - Chambre au Trademark Hotel 03","by":"Fawaz.tairou","lic":"CC BY 4.0","url":"https://commons.wikimedia.org/wiki/File:Wikimania_2025_-_Chambre_au_Trademark_Hotel_03.jpg"},
      {"f":"trademark-6.webp","title":"Trademark Hotel (12067)","by":"DesiBoy101","lic":"CC BY 4.0","url":"https://commons.wikimedia.org/wiki/File:Trademark_Hotel_(12067).jpg"},
    ],
  },
  {
    id: "tribe", name: "Tribe Hotel", place: "Gigiri", region: "Nairobi", kind: "Hotel", lat: -1.22656, lon: 36.80541, web: "https://www.tribe-hotel.com/", guide: "Nairobi", text: "Beside Village Market, with African carvings and sculpture on almost every wall.",
    photos: [
      {"f":"tribe-1.webp","title":"Inside of Tribe Hotel, Nairobi","by":"Wadakuramon","lic":"CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Inside_of_Tribe_Hotel,_Nairobi.jpg"},
      {"f":"tribe-2.webp","title":"Kenyan art, Tribe Hotel - Nairobi, Tourism in Kenya (84746)","by":"Anai171","lic":"CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Kenyan_art,_Tribe_Hotel_-_Nairobi,_Tourism_in_Kenya_(84746).jpg"},
      {"f":"tribe-3.webp","title":"Kenyan art, Tribe Hotel - Nairobi, Tourism in Kenya (64279)","by":"Anai171","lic":"CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Kenyan_art,_Tribe_Hotel_-_Nairobi,_Tourism_in_Kenya_(64279).jpg"},
      {"f":"tribe-4.webp","title":"Kenyan art, Tribe Hotel - Nairobi, Tourism in Kenya (98022)","by":"Anai171","lic":"CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Kenyan_art,_Tribe_Hotel_-_Nairobi,_Tourism_in_Kenya_(98022).jpg"},
      {"f":"tribe-5.webp","title":"Kenyan art, Tribe Hotel - Nairobi, Tourism in Kenya (68396)","by":"Anai171","lic":"CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Kenyan_art,_Tribe_Hotel_-_Nairobi,_Tourism_in_Kenya_(68396).jpg"},
    ],
  },
  {
    id: "novotel", name: "Novotel Westlands", place: "Westlands", region: "Nairobi", kind: "Hotel", lat: -1.25769, lon: 36.80049, web: "https://all.accor.com/hotel/9332/index.en.shtml", guide: "Nairobi", text: "A tall, light lobby in Westlands and a pool that looks out over the city.",
    photos: [
      {"f":"novotel-1.webp","title":"Novotel Nairobi Westlands pool","by":"Sdkb","lic":"CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Novotel_Nairobi_Westlands_pool.jpg"},
      {"f":"novotel-2.webp","title":"Novotel Nairobi Westlands lobby floor eating area during Wikimania 2025","by":"Sdkb","lic":"CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Novotel_Nairobi_Westlands_lobby_floor_eating_area_during_Wikimania_2025.jpg"},
      {"f":"novotel-3.webp","title":"Novotel Nairobi Westlands lobby and check-in desk","by":"Sdkb","lic":"CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Novotel_Nairobi_Westlands_lobby_and_check-in_desk.jpg"},
      {"f":"novotel-4.webp","title":"Novotel Nairobi Westlands - Lobby looking up","by":"Addshore","lic":"CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Novotel_Nairobi_Westlands_-_Lobby_looking_up.jpg"},
      {"f":"novotel-5.webp","title":"Novotel Nairobi 04","by":"Sam Wilson (taken with Samsung Galaxy S21 FE 5G)","lic":"CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Novotel_Nairobi_04.jpg"},
    ],
  },
  {
    id: "norfolk", name: "Fairmont The Norfolk", place: "City centre", region: "Nairobi", kind: "Hotel", lat: -1.27795, lon: 36.81661, web: "https://www.fairmont.com/en/hotels/nairobi/fairmont-the-norfolk.html", phone: "+254202265000", guide: "Nairobi", text: "Open since 1904. Behind the timbered front there is a quiet garden, a short walk from the National Theatre.",
    photos: [
      {"f":"norfolk-1.webp","title":"Fairmont The Norfolk (Nairobi), 2025 (03)","by":"Bahnfrend","lic":"CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Fairmont_The_Norfolk_(Nairobi),_2025_(03).jpg"},
      {"f":"norfolk-2.webp","title":"Fairmont The Norfolk Hotel garden","by":"Pi3.124","lic":"CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Fairmont_The_Norfolk_Hotel_garden.jpg"},
      {"f":"norfolk-3.webp","title":"Fairmont The Norfolk Hotel lobby","by":"Pi3.124","lic":"CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Fairmont_The_Norfolk_Hotel_lobby.jpg"},
      {"f":"norfolk-4.webp","title":"Fairmont The Norfolk (Nairobi), 2025 (01)","by":"Bahnfrend","lic":"CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Fairmont_The_Norfolk_(Nairobi),_2025_(01).jpg"},
    ],
  },
  {
    id: "stanley", name: "Sarova Stanley", place: "City centre", region: "Nairobi", kind: "Hotel", lat: -1.283722, lon: 36.822806, web: "https://www.sarovahotels.com/stanley-nairobi/", guide: "Nairobi", text: "One of the oldest hotels in the city, on the corner of Kimathi Street and Kenyatta Avenue.",
    photos: [
      {"f":"stanley-1.webp","title":"Stanley Hotel, Kenyatta Avenue, Nairobi","by":"DesiBoy101","lic":"CC BY 4.0","url":"https://commons.wikimedia.org/wiki/File:Stanley_Hotel,_Kenyatta_Avenue,_Nairobi.jpg"},
      {"f":"stanley-2.webp","title":"Sarova Stanley, 2025 (01)","by":"Bahnfrend","lic":"CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Sarova_Stanley,_2025_(01).jpg"},
      {"f":"stanley-3.webp","title":"The Sarova Stanley","by":"Nairobi123","lic":"CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:The_Sarova_Stanley.jpg"},
    ],
  },
  {
    id: "fairview", name: "Fairview Hotel", place: "Upper Hill", region: "Nairobi", kind: "Hotel", lat: -1.29166, lon: 36.80986, web: "https://www.ihg.com/spnd/hotels/us/en/nairobi/nbofn/hoteldetail", guide: "Nairobi", text: "Brick buildings in a deep green garden, on the hill above the city centre.",
    photos: [
      {"f":"fairview-1.webp","title":"Faireview Hotel entrance","by":"Sam Wilson (taken with Samsung Galaxy S21 FE 5G)","lic":"CC BY-SA 2.0","url":"https://commons.wikimedia.org/wiki/File:Faireview_Hotel_entrance.jpg"},
      {"f":"fairview-2.webp","title":"Lounge at the Fairview Hotel, Nairobi","by":"Sam Wilson (taken with Samsung Galaxy S21 FE 5G)","lic":"CC BY-SA 2.0","url":"https://commons.wikimedia.org/wiki/File:Lounge_at_the_Fairview_Hotel,_Nairobi.jpg"},
      {"f":"fairview-3.webp","title":"Verandah, Fairview Hotel","by":"Sam Wilson (taken with Samsung Galaxy S21 FE 5G)","lic":"CC BY-SA 2.0","url":"https://commons.wikimedia.org/wiki/File:Verandah,_Fairview_Hotel.jpg"},
      {"f":"fairview-4.webp","title":"Front of Fairview Hotel","by":"Sam Wilson (taken with Samsung Galaxy S21 FE 5G)","lic":"CC BY-SA 2.0","url":"https://commons.wikimedia.org/wiki/File:Front_of_Fairview_Hotel.jpg"},
    ],
  },
  {
    id: "serena", name: "Nairobi Serena Hotel", place: "City centre", region: "Nairobi", kind: "Hotel", lat: -1.28726, lon: 36.81435, web: "https://www.serenahotels.com/nairobi", guide: "Nairobi", text: "Next to Central Park, with a pool and gardens that keep the traffic out of mind.",
    photos: [
      {"f":"serena-1.webp","title":"Nairobi Serena - Pool","by":"John Hickey-Fry","lic":"CC BY 2.0","url":"https://commons.wikimedia.org/wiki/File:Nairobi_Serena_-_Pool.jpg"},
    ],
  },
  {
    id: "whitesands", name: "Sarova Whitesands", place: "Bamburi, Mombasa", region: "Coast", kind: "Beach resort", lat: -3.99414, lon: 39.73325, web: "https://www.sarovahotels.com/whitesands-mombasa/", guide: "Mombasa", text: "White arches and tall palms straight onto Bamburi beach.",
    photos: [
      {"f":"whitesands-1.webp","title":"Sarova Whitesands - Palm Rooms Exterior","by":"John Hickey-Fry","lic":"CC BY 2.0","url":"https://commons.wikimedia.org/wiki/File:Sarova_Whitesands_-_Palm_Rooms_Exterior.jpg"},
      {"f":"whitesands-2.webp","title":"White Sands Hotel Mombasa","by":"Greg Dunham","lic":"CC BY 2.0","url":"https://commons.wikimedia.org/wiki/File:White_Sands_Hotel_Mombasa.JPG"},
    ],
  },
  {
    id: "voyager", name: "Voyager Beach Resort", place: "Nyali, Mombasa", region: "Coast", kind: "Beach resort", lat: -4.03555, lon: 39.71624, web: "https://www.heritage-eastafrica.com/", guide: "Mombasa", text: "On the headland at Nyali, above a wide white beach that empties at low tide.",
    photos: [
      {"f":"voyager-1.webp","title":"Voyager Beach Resort from Nyali Beach, Mombasa, Kenya","by":"CT Cooper","lic":"CC BY 3.0","url":"https://commons.wikimedia.org/wiki/File:Voyager_Beach_Resort_from_Nyali_Beach,_Mombasa,_Kenya.jpg"},
      {"f":"voyager-2.webp","title":"Voyager Beach Resort from Nyali Beach, Mombasa, Kenya 2","by":"CT Cooper","lic":"CC BY 3.0","url":"https://commons.wikimedia.org/wiki/File:Voyager_Beach_Resort_from_Nyali_Beach,_Mombasa,_Kenya_2.jpg"},
      {"f":"voyager-3.webp","title":"Voyager Beach Resort from Nyali Beach, Mombasa, Kenya 5","by":"CT Cooper","lic":"CC BY 3.0","url":"https://commons.wikimedia.org/wiki/File:Voyager_Beach_Resort_from_Nyali_Beach,_Mombasa,_Kenya_5.jpg"},
      {"f":"voyager-4.webp","title":"Voyager Beach Resort from Nyali Beach, Mombasa, Kenya 3","by":"CT Cooper","lic":"CC BY 3.0","url":"https://commons.wikimedia.org/wiki/File:Voyager_Beach_Resort_from_Nyali_Beach,_Mombasa,_Kenya_3.jpg"},
    ],
  },
  {
    id: "severin-sea-lodge", name: "Severin Sea Lodge", place: "Bamburi, Mombasa", region: "Coast", kind: "Beach resort", lat: -3.9869, lon: 39.73907, web: "https://www.severinsealodge.com/", guide: "Mombasa", text: "A lawn under coconut palms that runs down to the sea on the north coast.",
    photos: [
      {"f":"severin-sea-lodge-1.webp","title":"Severin sea lodge mombasa","by":"User:Safaritravelplus","lic":"CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Severin_sea_lodge_mombasa.jpg"},
    ],
  },
  {
    id: "castle-royal", name: "Sentrim Castle Royal", place: "Moi Avenue, Mombasa", region: "Coast", kind: "Hotel", lat: -4.0625, lon: 39.67, web: "https://www.sentrim-hotels.com/", phone: "+254412228780", guide: "Mombasa", text: "White balconies on Moi Avenue, in the old centre of Mombasa.",
    photos: [
      {"f":"castle-royal-1.webp","title":"Sentrim Castle Royal, 2025 (05)","by":"Bahnfrend","lic":"CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Sentrim_Castle_Royal,_2025_(05).jpg"},
      {"f":"castle-royal-2.webp","title":"Sentrim Castle Royal, 2025 (01)","by":"Bahnfrend","lic":"CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Sentrim_Castle_Royal,_2025_(01).jpg"},
      {"f":"castle-royal-3.webp","title":"Sentrim Castle Royal, 2025 (04)","by":"Bahnfrend","lic":"CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Sentrim_Castle_Royal,_2025_(04).jpg"},
    ],
  },
  {
    id: "sun-n-sand", name: "Sun N Sand Beach Resort", place: "Kikambala", region: "Coast", kind: "Beach resort", lat: -3.8249, lon: 39.82451, web: "https://sunnsand.co.ke/", guide: "Mombasa", text: "A long pool winds through the palms towards the reef at Kikambala.",
    photos: [
      {"f":"sun-n-sand-1.webp","title":"Sun N sand Resort Beach Kikambala Mombasa 4","by":"Rebeccananonof","lic":"CC0","url":"https://commons.wikimedia.org/wiki/File:Sun_N_sand_Resort_Beach_Kikambala_Mombasa_4.jpg"},
      {"f":"sun-n-sand-2.webp","title":"Sun N sand Resort Beach Kikambala Mombasa 2","by":"Rebeccananonof","lic":"CC0","url":"https://commons.wikimedia.org/wiki/File:Sun_N_sand_Resort_Beach_Kikambala_Mombasa_2.jpg"},
      {"f":"sun-n-sand-3.webp","title":"Sun and sand Resort Beach Mombasa","by":"Rebeccananonof","lic":"CC0","url":"https://commons.wikimedia.org/wiki/File:Sun_and_sand_Resort_Beach_Mombasa.jpg"},
      {"f":"sun-n-sand-4.webp","title":"Sun N sand Resort Beach Kikambala Mombasa 5","by":"Rebeccananonof","lic":"CC0","url":"https://commons.wikimedia.org/wiki/File:Sun_N_sand_Resort_Beach_Kikambala_Mombasa_5.jpg"},
    ],
  },
  {
    id: "hemingways", name: "Hemingways Watamu", place: "Watamu", region: "Coast", kind: "Beach resort", lat: -3.34855, lon: 40.02236, web: "https://www.hemingways-collection.com/watamu/", guide: "Watamu", text: "Two pools between the palms, and Watamu bay in front.",
    photos: [
      {"f":"hemingways-1.webp","title":"Hemingways Resort, Watamu","by":"John Hickey-Fry","lic":"CC BY 2.0","url":"https://commons.wikimedia.org/wiki/File:Hemingways_Resort,_Watamu.jpg"},
    ],
  },
  {
    id: "southern-palms", name: "Southern Palms", place: "Diani", region: "Coast", kind: "Beach resort", lat: -4.26865, lon: 39.59681, web: "https://southernpalmskenya.com/", phone: "+254722203166", guide: "Diani Beach", text: "Arched balconies facing the ocean and a pool big enough to get lost in, on Diani beach.",
    photos: [
      {"f":"southern-palms-1.webp","title":"Southern Palms - Ocean Front Room Balcony","by":"John Hickey-Fry","lic":"CC BY 2.0","url":"https://commons.wikimedia.org/wiki/File:Southern_Palms_-_Ocean_Front_Room_Balcony.jpg"},
      {"f":"southern-palms-2.webp","title":"Southern Palms - Pool 2","by":"John Hickey-Fry","lic":"CC BY 2.0","url":"https://commons.wikimedia.org/wiki/File:Southern_Palms_-_Pool_2.jpg"},
    ],
  },
  {
    id: "diani-sea-lodge", name: "Diani Sea Lodge", place: "Diani", region: "Coast", kind: "Beach resort", lat: -4.31799, lon: 39.57535, web: "https://www.dianisea.com/", guide: "Diani Beach", text: "A pool under the palms, a few steps from the sand at Diani.",
    photos: [
      {"f":"diani-sea-lodge-1.webp","title":"Diani Sea Lodge","by":"Bett Duncan","lic":"CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Diani_Sea_Lodge.jpg"},
    ],
  },
];

export default stays;
