# Otis Travel

Real places to stay in Kenya and beyond, with real photographs. It grew out of the Airbnb clone I built at ALX in Python and Flask, rebuilt in React so it can run live on GitHub Pages.

- 29 chosen lodges, camps and hotels in Kenya, by region, with photographs and the view from above
- Search any other town on earth and get its hotels live from OpenStreetMap
- Live prices open on Booking.com or Airbnb with your place, dates and guests filled in
- Your trip: string stays together, note references and costs, see them on a map, add to calendar, share on WhatsApp

No keys and no server. You book and pay with the hotel or the booking site.

Sources: OpenStreetMap and Wikidata (places), Wikimedia Commons (photographs, credited in the app and in `src/stays.js`), Wikivoyage (area guides), Open-Meteo (weather), Esri World Imagery (satellite).

    npm install
    npm start
    npm run deploy
