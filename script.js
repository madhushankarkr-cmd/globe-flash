document.addEventListener("DOMContentLoaded", () => {

  // Try to find container safely
  let container =
    document.querySelector(".countries-container") ||
    document.getElementById("countries") ||
    document.querySelector(".countries-page");

  if (!container) {
    console.error("Countries container not found in HTML.");
    return;
  }

  function displayCountries(data) {
    container.innerHTML = "";

    data.forEach((country) => {
      container.innerHTML += `
        <div class="card">
          <div class="card-inner">

            <div class="card-front">
              <div class="card-image">
                <img src="https://source.unsplash.com/600x400/?${country.name}" alt="${country.name}">
              </div>
              <div class="card-front-content">
                <h2>${country.name}</h2>
                <p>${country.region}</p>
              </div>
            </div>
            <div class="card-front">
        
        
        <div class="card-front-content">
         
          <div class="card-front">
  <div class="card-image">
    <img src="${country.image}" alt="${country.name}">
  </div>
  <div class="card-front-content">
    <h2>${country.name}</h2>
    <p>${country.region}</p>
  </div>
</div>
        </div>
      </div>

            <div class="card-back">
              <h2>${country.name}</h2>
               <!-- FLAG (NOW INSIDE BACK) -->
            <div class="flag-container">
              <img src="${country.flag}" alt="flag" class="flag">
            </div>

              <div class="info-grid">
                <div class="mini-card">
                  <h4>Capital</h4>
                  <p>${country.capital}</p>
                </div>

                <div class="mini-card">
                  <h4>Currency</h4>
                  <p>${country.currency}</p>
                </div>

                <div class="mini-card">
                  <h4>Passport Rank</h4>
                  <p>${country.passportRank}</p>
                </div>

                <div class="mini-card">
                  <h4>Famous Places</h4>
                  <ul>
                    ${country.famousPlaces.map(p => `<li>${p}</li>`).join("")}
                  </ul>
                </div>
              </div>

            </div>

          </div>
        </div>
      `;
    });
  }

  displayCountries(countries);

  // Flip Logic
  document.addEventListener("click", function (e) {
    const card = e.target.closest(".card");
    if (card) {
      card.classList.toggle("flip");
    }
  });

});

/* ============================
   🌍 120+ Famous Countries Data
============================ */

const countries = [
{
  name: "India",
  image:"https://cdn.britannica.com/26/84526-050-45452C37/Gateway-monument-India-entrance-Mumbai-Harbour-coast.jpg",
  flag: "https://flagcdn.com/w580/in.png",
  capital: "New Delhi",
  currency: "Indian Rupee (INR)",
  passportRank: "Approx Rank: 80+",
  region: "Asia",
  map: "https://www.google.com/maps/place/New+Delhi",
  famousPlaces: [
    "Taj Mahal",
    "Jaipur City Palace",
    "Varanasi Ghats",
    "Kerala Backwaters",
    "Ladakh"
  ]
},
{
  name: "Japan",
  image:"https://2021-2025.state.gov/wp-content/uploads/2019/04/Japan-2107x1406.jpg",
  flag: "https://flagcdn.com/w320/jp.png",
  capital: "Tokyo",
  currency: "Japanese Yen (JPY)",
  passportRank: "Top 5 Strongest Passport",
  region: "Asia",
  map: "https://www.google.com/maps/place/Tokyo",
  famousPlaces: [
    "Mount Fuji",
    "Kyoto Temples",
    "Shibuya Crossing",
    "Hiroshima Peace Park",
    "Osaka Castle"
  ]
},
{
  name: "United States",
  image:"https://m.media-amazon.com/images/S/pv-target-images/2ea3b071872abb032afc5327152308cd4989b3291a527215a12672b11598cfb7._SX1080_FMjpg_.jpg",
  flag:"https://flagpedia.net/data/flags/w580/us.webp",
  capital: "Washington D.C.",
  currency: "US Dollar (USD)",
  passportRank: "Top 10",
  region: "North America",
  map: "https://www.google.com/maps/place/Washington,+DC",
  famousPlaces: [
    "Statue of Liberty",
    "Grand Canyon",
    "Times Square",
    "Golden Gate Bridge",
    "Yellowstone"
  ]
},
{
  name: "United Kingdom",
  image:"https://i.ytimg.com/vi/pvCHgx7k7Ug/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLCCp4reC6neUlJFvSzuCk4dAHSHTQ",
  flag:"https://flagpedia.net/data/flags/w580/gb.webp",
  capital: "London",
  currency: "British Pound (GBP)",
  passportRank: "Top 10",
  region: "Europe",
  map: "https://www.google.com/maps/place/London",
  famousPlaces: [
    "Big Ben",
    "Buckingham Palace",
    "Stonehenge",
    "Edinburgh Castle"
  ]
},
{
  name: "France",
  image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSldwR7RTUYwMvYM1BYXLYavtdQbVkshb1JCg&s",
  flag:"https://flagpedia.net/data/flags/w580/fr.webp",                     
  capital: "Paris",
  currency: "Euro (EUR)",
  passportRank: "Top 10",
  region: "Europe",
  map: "https://www.google.com/maps/place/Paris",
  famousPlaces: [
    "Eiffel Tower",
    "Louvre Museum",
    "Mont Saint-Michel",
    "French Riviera"
  ]
},
{
  name: "Germany",
  image:"https://hblimg.mmtcdn.com/content/hubble/img/schengenvideoimg/mmt/activities/m_Frankfurt_10_l_465_1000.jpg",
  flag:"https://flagpedia.net/data/flags/w580/de.webp",
  capital: "Berlin",
  currency: "Euro (EUR)",
  passportRank: "Top 10",
  region: "Europe",
  map: "https://www.google.com/maps/place/Berlin",
  famousPlaces: [
    "Brandenburg Gate",
    "Neuschwanstein Castle",
    "Cologne Cathedral"
  ]
},
{
  name: "Italy",
  image:"https://cdn.britannica.com/82/195482-050-2373E635/Amalfi-Italy.jpg",
  flag:"https://flagpedia.net/data/flags/w580/it.webp",
  capital: "Rome",
  currency: "Euro (EUR)",
  passportRank: "Top 10",
  region: "Europe",
  map: "https://www.google.com/maps/place/Rome",
  famousPlaces: [
    "Colosseum",
    "Venice Canals",
    "Leaning Tower of Pisa",
    "Vatican City"
  ]
},
{
  name: "Canada",
  image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOiF4Xv7q-xaojG3ZjxzAoUkqN0JkiGn3cmA&s",
  flag:"https://flagpedia.net/data/flags/w580/ca.webp",
  capital: "Ottawa",
  currency: "Canadian Dollar (CAD)",
  passportRank: "Top 10",
  region: "North America",
  map: "https://www.google.com/maps/place/Ottawa",
  famousPlaces: [
    "Niagara Falls",
    "Banff National Park",
    "CN Tower"
  ]
},
{
  name: "Australia",
  image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfnhLQZhW3R7S8T-bWbmYxflW8MpHE8eqaPg&s",
  flag:"https://flagpedia.net/data/flags/w580/au.webp",
  capital: "Canberra",
  currency: "Australian Dollar (AUD)",
  passportRank: "Top 10",
  region: "Oceania",
  map: "https://www.google.com/maps/place/Canberra",
  famousPlaces: [
    "Sydney Opera House",
    "Great Barrier Reef",
    "Uluru"
  ]
},
{
  name: "Brazil",
  image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToxcdOSI8WEPJPXHNRF8Qh2FqB6qULCH7iPw&s",
  flag:"https://flagpedia.net/data/flags/w580/br.webp",
  capital: "Brasília",
  currency: "Brazilian Real (BRL)",
  passportRank: "Top 20",
  region: "South America",
  map: "https://www.google.com/maps/place/Bras%C3%ADlia",
  famousPlaces: [
    "Christ the Redeemer",
    "Amazon Rainforest",
    "Copacabana Beach"
  ]
},

{
  name: "China",
  image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS664adK6Fbq2RceC7GjqgK8fSC4WtZ_lEwxw&s",
  flag:"https://flagpedia.net/data/flags/w580/cn.webp",
  capital: "Beijing",
  currency: "Chinese Yuan (CNY)",
  passportRank: "Top 60",
  region: "Asia",
  map: "https://www.google.com/maps/place/Beijing",
  famousPlaces: ["Great Wall of China", "Forbidden City", "Terracotta Army", "Shanghai Skyline"]
},
{
  name: "South Korea",
  image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTT2nYzMM2uXUjG3DHU2icM7f1zSAed8NtIfQ&s",
  flag:"https://flagpedia.net/data/flags/w580/kr.webp",
  capital: "Seoul",
  currency: "South Korean Won (KRW)",
  passportRank: "Top 5",
  region: "Asia",
  map: "https://www.google.com/maps/place/Seoul",
  famousPlaces: ["Gyeongbokgung Palace", "Jeju Island", "Busan Beaches", "N Seoul Tower"]
},
{
  name: "Thailand",
  image:"",
  flag:"",
  capital: "Bangkok",
  currency: "Thai Baht (THB)",
  passportRank: "Top 60",
  region: "Asia",
  map: "https://www.google.com/maps/place/Bangkok",
  famousPlaces: ["Grand Palace", "Phi Phi Islands", "Phuket Beaches", "Chiang Mai Temples"]
},
{
  name: "Singapore",
  image:"",
  flag:"",
  capital: "Singapore",
  currency: "Singapore Dollar (SGD)",
  passportRank: "Top 1",
  region: "Asia",
  map: "https://www.google.com/maps/place/Singapore",
  famousPlaces: ["Marina Bay Sands", "Gardens by the Bay", "Sentosa Island", "Universal Studios Singapore"]
},
{
  name: "Malaysia",
  image:"",
  flag:"",
  capital: "Kuala Lumpur",
  currency: "Malaysian Ringgit (MYR)",
  passportRank: "Top 15",
  region: "Asia",
  map: "https://www.google.com/maps/place/Kuala+Lumpur",
  famousPlaces: ["Petronas Towers", "Langkawi Island", "Batu Caves", "Penang"]
},
{
  name: "Indonesia",
  image:"",
  flag:"",
  capital: "Jakarta",
  currency: "Indonesian Rupiah (IDR)",
  passportRank: "Top 70",
  region: "Asia",
  map: "https://www.google.com/maps/place/Jakarta",
  famousPlaces: ["Bali", "Borobudur Temple", "Komodo Island", "Mount Bromo"]
},
{
  name: "Philippines",
  image:"",
  flag:"",
  capital: "Manila",
  currency: "Philippine Peso (PHP)",
  passportRank: "Top 75",
  region: "Asia",
  map: "https://www.google.com/maps/place/Manila",
  famousPlaces: ["Palawan", "Boracay Island", "Chocolate Hills", "Cebu"]
},
{
  name: "Vietnam",
  image:"",
  flag:"",
  capital: "Hanoi",
  currency: "Vietnamese Dong (VND)",
  passportRank: "Top 80",
  region: "Asia",
  map: "https://www.google.com/maps/place/Hanoi",
  famousPlaces: ["Ha Long Bay", "Hoi An", "Phong Nha Caves", "Ho Chi Minh City"]
},
{
  name: "Sri Lanka",
  image:"",
  flag:"",
  capital: "Colombo",
  currency: "Sri Lankan Rupee (LKR)",
  passportRank: "Top 95",
  region: "Asia",
  map: "https://www.google.com/maps/place/Colombo",
  famousPlaces: ["Sigiriya Rock", "Ella", "Galle Fort", "Yala National Park"]
},
{
  name: "Nepal",
  image:"",
  flag:"",
  capital: "Kathmandu",
  currency: "Nepalese Rupee (NPR)",
  passportRank: "Top 100",
  region: "Asia",
  map: "https://www.google.com/maps/place/Kathmandu",
  famousPlaces: ["Mount Everest", "Pashupatinath Temple", "Pokhara", "Lumbini"]
},
{
  name: "Bhutan",
  image:"",
  flag:"",
  capital: "Thimphu",
  currency: "Bhutanese Ngultrum (BTN)",
  passportRank: "Top 90",
  region: "Asia",
  map: "https://www.google.com/maps/place/Thimphu",
  famousPlaces: ["Tiger’s Nest Monastery", "Punakha Dzong", "Phobjikha Valley"]
},
{
  name: "UAE",
  image:"",
  flag:"",
  capital: "Abu Dhabi",
  currency: "UAE Dirham (AED)",
  passportRank: "Top 15",
  region: "Asia",
  map: "https://www.google.com/maps/place/Abu+Dhabi",
  famousPlaces: ["Burj Khalifa", "Palm Jumeirah", "Sheikh Zayed Mosque"]
},
{
  name: "Qatar",
  image:"",
  flag:"",
  capital: "Doha",
  currency: "Qatari Riyal (QAR)",
  passportRank: "Top 55",
  region: "Asia",
  map: "https://www.google.com/maps/place/Doha",
  famousPlaces: ["Museum of Islamic Art", "The Pearl", "Desert Safari"]
},
{
  name: "Saudi Arabia",
  image:"",
  flag:"",
  capital: "Riyadh",
  currency: "Saudi Riyal (SAR)",
  passportRank: "Top 60",
  region: "Asia",
  map: "https://www.google.com/maps/place/Riyadh",
  famousPlaces: ["Mecca", "Medina", "Al-Ula", "Edge of the World"]
},
{
  name: "Israel",
  image:"",
  flag:"",
  capital: "Jerusalem",
  currency: "Israeli Shekel (ILS)",
  passportRank: "Top 20",
  region: "Asia",
  map: "https://www.google.com/maps/place/Jerusalem",
  famousPlaces: ["Western Wall", "Dead Sea", "Tel Aviv Beaches"]
},
{
  name: "Mongolia",
  image:"",
  flag:"",
  capital: "Ulaanbaatar",
  currency: "Mongolian Tögrög (MNT)",
  passportRank: "Top 85",
  region: "Asia",
  map: "https://www.google.com/maps/place/Ulaanbaatar",
  famousPlaces: ["Gobi Desert", "Terelj National Park", "Kharkhorin"]
},
{
  name: "Kazakhstan",
  image:"",
  flag:"",
  capital: "Astana",
  currency: "Kazakhstani Tenge (KZT)",
  passportRank: "Top 70",
  region: "Asia",
  map: "https://www.google.com/maps/place/Astana",
  famousPlaces: ["Bayterek Tower", "Almaty Mountains", "Charyn Canyon"]
},
{
  name: "Uzbekistan",
  image:"",
  flag:"",
  capital: "Tashkent",
  currency: "Uzbekistani Som (UZS)",
  passportRank: "Top 85",
  region: "Asia",
  map: "https://www.google.com/maps/place/Tashkent",
  famousPlaces: ["Samarkand", "Bukhara", "Khiva"]
},
{
  name: "Bangladesh",
  image:"",
  flag:"",
  capital: "Dhaka",
  currency: "Bangladeshi Taka (BDT)",
  passportRank: "Top 100",
  region: "Asia",
  map: "https://www.google.com/maps/place/Dhaka",
  famousPlaces: ["Sundarbans", "Cox’s Bazar", "Srimangal"]
},
{
  name: "Maldives",
  image:"",
  flag:"",
  capital: "Malé",
  currency: "Maldivian Rufiyaa (MVR)",
  passportRank: "Top 60",
  region: "Asia",
  map: "https://www.google.com/maps/place/Malé",
  famousPlaces: ["Overwater Villas", "Coral Reefs", "Maafushi Island"]
},
{
  name: "Cambodia",
  image:"",
  flag:"",
  capital: "Phnom Penh",
  currency: "Cambodian Riel (KHR)",
  passportRank: "Top 85",
  region: "Asia",
  map: "https://www.google.com/maps/place/Phnom+Penh",
  famousPlaces: ["Angkor Wat", "Tonlé Sap", "Koh Rong"]
},
{
  name: "Laos",
  image:"",
  flag:"",
  capital: "Vientiane",
  currency: "Lao Kip (LAK)",
  passportRank: "Top 95",
  region: "Asia",
  map: "https://www.google.com/maps/place/Vientiane",
  famousPlaces: ["Luang Prabang", "Kuang Si Falls", "Plain of Jars"]
},
{
  name: "Myanmar",
  image:"",
  flag:"",
  capital: "Naypyidaw",
  currency: "Myanmar Kyat (MMK)",
  passportRank: "Top 100",
  region: "Asia",
  map: "https://www.google.com/maps/place/Naypyidaw",
  famousPlaces: ["Bagan Temples", "Inle Lake", "Shwedagon Pagoda"]
},
{
  name: "Afghanistan",
  capital: "Kabul",
  currency: "Afghan Afghani (AFN)",
  passportRank: "Low Rank",
  region: "Asia",
  map: "https://www.google.com/maps/place/Kabul",
  famousPlaces: ["Bamiyan Valley", "Band-e Amir Lakes"]
},
{
  name: "Iran",
  capital: "Tehran",
  currency: "Iranian Rial (IRR)",
  passportRank: "Top 95",
  region: "Asia",
  map: "https://www.google.com/maps/place/Tehran",
  famousPlaces: ["Persepolis", "Isfahan Square", "Shiraz Gardens"]
},
{
  name: "Iraq",
  capital: "Baghdad",
  currency: "Iraqi Dinar (IQD)",
  passportRank: "Low Rank",
  region: "Asia",
  map: "https://www.google.com/maps/place/Baghdad",
  famousPlaces: ["Babylon Ruins", "Erbil Citadel"]
},
{
  name: "Oman",
  capital: "Muscat",
  currency: "Omani Rial (OMR)",
  passportRank: "Top 60",
  region: "Asia",
  map: "https://www.google.com/maps/place/Muscat",
  famousPlaces: ["Sultan Qaboos Mosque", "Wadi Shab", "Salalah"]
},
{
  name: "Kuwait",
  capital: "Kuwait City",
  currency: "Kuwaiti Dinar (KWD)",
  passportRank: "Top 55",
  region: "Asia",
  map: "https://www.google.com/maps/place/Kuwait+City",
  famousPlaces: ["Kuwait Towers", "Grand Mosque"]
},

{
  name: "Spain",
  capital: "Madrid",
  currency: "Euro (EUR)",
  passportRank: "Top 5",
  region: "Europe",
  map: "https://www.google.com/maps/place/Madrid",
  famousPlaces: ["Sagrada Familia", "Alhambra", "Ibiza", "Park Güell"]
},
{
  name: "Portugal",
  capital: "Lisbon",
  currency: "Euro (EUR)",
  passportRank: "Top 5",
  region: "Europe",
  map: "https://www.google.com/maps/place/Lisbon",
  famousPlaces: ["Belem Tower", "Algarve Coast", "Sintra Palace"]
},
{
  name: "Netherlands",
  capital: "Amsterdam",
  currency: "Euro (EUR)",
  passportRank: "Top 5",
  region: "Europe",
  map: "https://www.google.com/maps/place/Amsterdam",
  famousPlaces: ["Canals of Amsterdam", "Keukenhof Gardens", "Anne Frank House"]
},
{
  name: "Belgium",
  capital: "Brussels",
  currency: "Euro (EUR)",
  passportRank: "Top 5",
  region: "Europe",
  map: "https://www.google.com/maps/place/Brussels",
  famousPlaces: ["Grand Place", "Atomium", "Bruges"]
},
{
  name: "Switzerland",
  capital: "Bern",
  currency: "Swiss Franc (CHF)",
  passportRank: "Top 5",
  region: "Europe",
  map: "https://www.google.com/maps/place/Bern",
  famousPlaces: ["Swiss Alps", "Lake Geneva", "Zermatt"]
},
{
  name: "Austria",
  capital: "Vienna",
  currency: "Euro (EUR)",
  passportRank: "Top 5",
  region: "Europe",
  map: "https://www.google.com/maps/place/Vienna",
  famousPlaces: ["Schonbrunn Palace", "Hallstatt", "Salzburg"]
},
{
  name: "Sweden",
  capital: "Stockholm",
  currency: "Swedish Krona (SEK)",
  passportRank: "Top 5",
  region: "Europe",
  map: "https://www.google.com/maps/place/Stockholm",
  famousPlaces: ["Gamla Stan", "Ice Hotel", "Stockholm Archipelago"]
},
{
  name: "Norway",
  capital: "Oslo",
  currency: "Norwegian Krone (NOK)",
  passportRank: "Top 5",
  region: "Europe",
  map: "https://www.google.com/maps/place/Oslo",
  famousPlaces: ["Geirangerfjord", "Northern Lights", "Viking Ship Museum"]
},
{
  name: "Denmark",
  capital: "Copenhagen",
  currency: "Danish Krone (DKK)",
  passportRank: "Top 5",
  region: "Europe",
  map: "https://www.google.com/maps/place/Copenhagen",
  famousPlaces: ["Nyhavn", "Tivoli Gardens", "Little Mermaid Statue"]
},
{
  name: "Finland",
  capital: "Helsinki",
  currency: "Euro (EUR)",
  passportRank: "Top 5",
  region: "Europe",
  map: "https://www.google.com/maps/place/Helsinki",
  famousPlaces: ["Lapland", "Santa Claus Village", "Helsinki Cathedral"]
},
{
  name: "Poland",
  capital: "Warsaw",
  currency: "Polish Zloty (PLN)",
  passportRank: "Top 15",
  region: "Europe",
  map: "https://www.google.com/maps/place/Warsaw",
  famousPlaces: ["Wawel Castle", "Auschwitz Memorial", "Zakopane"]
},
{
  name: "Czech Republic",
  capital: "Prague",
  currency: "Czech Koruna (CZK)",
  passportRank: "Top 10",
  region: "Europe",
  map: "https://www.google.com/maps/place/Prague",
  famousPlaces: ["Charles Bridge", "Prague Castle", "Old Town Square"]
},
{
  name: "Hungary",
  capital: "Budapest",
  currency: "Hungarian Forint (HUF)",
  passportRank: "Top 10",
  region: "Europe",
  map: "https://www.google.com/maps/place/Budapest",
  famousPlaces: ["Buda Castle", "Parliament Building", "Thermal Baths"]
},
{
  name: "Greece",
  capital: "Athens",
  currency: "Euro (EUR)",
  passportRank: "Top 10",
  region: "Europe",
  map: "https://www.google.com/maps/place/Athens",
  famousPlaces: ["Acropolis", "Santorini", "Mykonos"]
},
{
  name: "Croatia",
  capital: "Zagreb",
  currency: "Euro (EUR)",
  passportRank: "Top 10",
  region: "Europe",
  map: "https://www.google.com/maps/place/Zagreb",
  famousPlaces: ["Dubrovnik", "Plitvice Lakes", "Hvar Island"]
},
{
  name: "Ireland",
  capital: "Dublin",
  currency: "Euro (EUR)",
  passportRank: "Top 5",
  region: "Europe",
  map: "https://www.google.com/maps/place/Dublin",
  famousPlaces: ["Cliffs of Moher", "Guinness Storehouse", "Ring of Kerry"]
},
{
  name: "Iceland",
  capital: "Reykjavik",
  currency: "Icelandic Krona (ISK)",
  passportRank: "Top 5",
  region: "Europe",
  map: "https://www.google.com/maps/place/Reykjavik",
  famousPlaces: ["Blue Lagoon", "Golden Circle", "Northern Lights"]
},
{
  name: "Ukraine",
  capital: "Kyiv",
  currency: "Ukrainian Hryvnia (UAH)",
  passportRank: "Top 30",
  region: "Europe",
  map: "https://www.google.com/maps/place/Kyiv",
  famousPlaces: ["Kyiv Pechersk Lavra", "Lviv Old Town"]
},
{
  name: "Romania",
  capital: "Bucharest",
  currency: "Romanian Leu (RON)",
  passportRank: "Top 20",
  region: "Europe",
  map: "https://www.google.com/maps/place/Bucharest",
  famousPlaces: ["Bran Castle", "Transylvania", "Carpathian Mountains"]
},
{
  name: "Bulgaria",
  capital: "Sofia",
  currency: "Bulgarian Lev (BGN)",
  passportRank: "Top 20",
  region: "Europe",
  map: "https://www.google.com/maps/place/Sofia",
  famousPlaces: ["Rila Monastery", "Black Sea Coast"]
},
{
  name: "Serbia",
  capital: "Belgrade",
  currency: "Serbian Dinar (RSD)",
  passportRank: "Top 40",
  region: "Europe",
  map: "https://www.google.com/maps/place/Belgrade",
  famousPlaces: ["Kalemegdan Fortress", "Novi Sad"]
},
{
  name: "Slovakia",
  capital: "Bratislava",
  currency: "Euro (EUR)",
  passportRank: "Top 10",
  region: "Europe",
  map: "https://www.google.com/maps/place/Bratislava",
  famousPlaces: ["Bratislava Castle", "High Tatras"]
},
{
  name: "Slovenia",
  capital: "Ljubljana",
  currency: "Euro (EUR)",
  passportRank: "Top 10",
  region: "Europe",
  map: "https://www.google.com/maps/place/Ljubljana",
  famousPlaces: ["Lake Bled", "Triglav National Park"]
},
{
  name: "Estonia",
  capital: "Tallinn",
  currency: "Euro (EUR)",
  passportRank: "Top 10",
  region: "Europe",
  map: "https://www.google.com/maps/place/Tallinn",
  famousPlaces: ["Old Town Tallinn", "Lahemaa National Park"]
},
{
  name: "Latvia",
  capital: "Riga",
  currency: "Euro (EUR)",
  passportRank: "Top 10",
  region: "Europe",
  map: "https://www.google.com/maps/place/Riga",
  famousPlaces: ["Riga Old Town", "Jurmala Beach"]
},
{
  name: "Lithuania",
  capital: "Vilnius",
  currency: "Euro (EUR)",
  passportRank: "Top 10",
  region: "Europe",
  map: "https://www.google.com/maps/place/Vilnius",
  famousPlaces: ["Gediminas Tower", "Trakai Castle"]
},
{
  name: "Luxembourg",
  capital: "Luxembourg City",
  currency: "Euro (EUR)",
  passportRank: "Top 5",
  region: "Europe",
  map: "https://www.google.com/maps/place/Luxembourg",
  famousPlaces: ["Old Quarters", "Vianden Castle"]
},
{
  name: "Malta",
  capital: "Valletta",
  currency: "Euro (EUR)",
  passportRank: "Top 10",
  region: "Europe",
  map: "https://www.google.com/maps/place/Valletta",
  famousPlaces: ["Blue Lagoon", "Mdina", "St. John's Co-Cathedral"]
},
{
  name: "Monaco",
  capital: "Monaco",
  currency: "Euro (EUR)",
  passportRank: "Top 10",
  region: "Europe",
  map: "https://www.google.com/maps/place/Monaco",
  famousPlaces: ["Monte Carlo Casino", "Prince's Palace"]
},
{
  name: "Vatican City",
  capital: "Vatican City",
  currency: "Euro (EUR)",
  passportRank: "Special State",
  region: "Europe",
  map: "https://www.google.com/maps/place/Vatican+City",
  famousPlaces: ["St. Peter's Basilica", "Sistine Chapel"]
},
{
  name: "Andorra",
  capital: "Andorra la Vella",
  currency: "Euro (EUR)",
  passportRank: "Top 15",
  region: "Europe",
  map: "https://www.google.com/maps/place/Andorra+la+Vella",
  famousPlaces: ["Pyrenees Mountains", "Grandvalira Ski Resort"]
},
{
  name: "San Marino",
  capital: "San Marino",
  currency: "Euro (EUR)",
  passportRank: "Top 15",
  region: "Europe",
  map: "https://www.google.com/maps/place/San+Marino",
  famousPlaces: ["Guaita Tower", "Mount Titano"]
},

{
  name: "South Africa",
  capital: "Pretoria",
  currency: "South African Rand (ZAR)",
  passportRank: "Top 55",
  region: "Africa",
  map: "https://www.google.com/maps/place/Pretoria",
  famousPlaces: ["Cape Town", "Table Mountain", "Kruger National Park", "Robben Island"]
},
{
  name: "Egypt",
  capital: "Cairo",
  currency: "Egyptian Pound (EGP)",
  passportRank: "Top 85",
  region: "Africa",
  map: "https://www.google.com/maps/place/Cairo",
  famousPlaces: ["Pyramids of Giza", "Sphinx", "Luxor Temple", "Nile River"]
},
{
  name: "Kenya",
  capital: "Nairobi",
  currency: "Kenyan Shilling (KES)",
  passportRank: "Top 75",
  region: "Africa",
  map: "https://www.google.com/maps/place/Nairobi",
  famousPlaces: ["Maasai Mara", "Mount Kenya", "Diani Beach"]
},
{
  name: "Morocco",
  capital: "Rabat",
  currency: "Moroccan Dirham (MAD)",
  passportRank: "Top 70",
  region: "Africa",
  map: "https://www.google.com/maps/place/Rabat",
  famousPlaces: ["Marrakech", "Sahara Desert", "Chefchaouen"]
},
{
  name: "Nigeria",
  capital: "Abuja",
  currency: "Nigerian Naira (NGN)",
  passportRank: "Top 95",
  region: "Africa",
  map: "https://www.google.com/maps/place/Abuja",
  famousPlaces: ["Zuma Rock", "Lekki Beach", "Yankari National Park"]
},
{
  name: "Ethiopia",
  capital: "Addis Ababa",
  currency: "Ethiopian Birr (ETB)",
  passportRank: "Top 95",
  region: "Africa",
  map: "https://www.google.com/maps/place/Addis+Ababa",
  famousPlaces: ["Lalibela Churches", "Simien Mountains", "Danakil Depression"]
},
{
  name: "Tanzania",
  capital: "Dodoma",
  currency: "Tanzanian Shilling (TZS)",
  passportRank: "Top 90",
  region: "Africa",
  map: "https://www.google.com/maps/place/Dodoma",
  famousPlaces: ["Mount Kilimanjaro", "Serengeti", "Zanzibar"]
},
{
  name: "Ghana",
  capital: "Accra",
  currency: "Ghanaian Cedi (GHS)",
  passportRank: "Top 75",
  region: "Africa",
  map: "https://www.google.com/maps/place/Accra",
  famousPlaces: ["Cape Coast Castle", "Kakum National Park", "Labadi Beach"]
},
{
  name: "Algeria",
  capital: "Algiers",
  currency: "Algerian Dinar (DZD)",
  passportRank: "Top 90",
  region: "Africa",
  map: "https://www.google.com/maps/place/Algiers",
  famousPlaces: ["Sahara Desert", "Casbah of Algiers"]
},
{
  name: "Tunisia",
  capital: "Tunis",
  currency: "Tunisian Dinar (TND)",
  passportRank: "Top 70",
  region: "Africa",
  map: "https://www.google.com/maps/place/Tunis",
  famousPlaces: ["Carthage", "Sahara Oasis", "Sidi Bou Said"]
},
{
  name: "Namibia",
  capital: "Windhoek",
  currency: "Namibian Dollar (NAD)",
  passportRank: "Top 70",
  region: "Africa",
  map: "https://www.google.com/maps/place/Windhoek",
  famousPlaces: ["Sossusvlei", "Etosha National Park"]
},
{
  name: "Botswana",
  capital: "Gaborone",
  currency: "Botswana Pula (BWP)",
  passportRank: "Top 60",
  region: "Africa",
  map: "https://www.google.com/maps/place/Gaborone",
  famousPlaces: ["Okavango Delta", "Chobe National Park"]
},
{
  name: "Zimbabwe",
  capital: "Harare",
  currency: "Zimbabwe Dollar (ZWL)",
  passportRank: "Top 100",
  region: "Africa",
  map: "https://www.google.com/maps/place/Harare",
  famousPlaces: ["Victoria Falls", "Hwange National Park"]
},
{
  name: "Zambia",
  capital: "Lusaka",
  currency: "Zambian Kwacha (ZMW)",
  passportRank: "Top 90",
  region: "Africa",
  map: "https://www.google.com/maps/place/Lusaka",
  famousPlaces: ["Victoria Falls", "South Luangwa National Park"]
},
{
  name: "Uganda",
  capital: "Kampala",
  currency: "Ugandan Shilling (UGX)",
  passportRank: "Top 95",
  region: "Africa",
  map: "https://www.google.com/maps/place/Kampala",
  famousPlaces: ["Bwindi Forest", "Source of Nile", "Queen Elizabeth Park"]
},
{
  name: "Rwanda",
  capital: "Kigali",
  currency: "Rwandan Franc (RWF)",
  passportRank: "Top 85",
  region: "Africa",
  map: "https://www.google.com/maps/place/Kigali",
  famousPlaces: ["Volcanoes National Park", "Lake Kivu"]
},
{
  name: "Senegal",
  capital: "Dakar",
  currency: "West African CFA Franc (XOF)",
  passportRank: "Top 80",
  region: "Africa",
  map: "https://www.google.com/maps/place/Dakar",
  famousPlaces: ["Goree Island", "Pink Lake"]
},
{
  name: "Ivory Coast",
  capital: "Yamoussoukro",
  currency: "West African CFA Franc (XOF)",
  passportRank: "Top 85",
  region: "Africa",
  map: "https://www.google.com/maps/place/Yamoussoukro",
  famousPlaces: ["Basilica of Our Lady of Peace", "Grand-Bassam"]
},
{
  name: "Cameroon",
  capital: "Yaounde",
  currency: "Central African CFA Franc (XAF)",
  passportRank: "Top 95",
  region: "Africa",
  map: "https://www.google.com/maps/place/Yaounde",
  famousPlaces: ["Mount Cameroon", "Waza National Park"]
},
{
  name: "Angola",
  capital: "Luanda",
  currency: "Angolan Kwanza (AOA)",
  passportRank: "Top 90",
  region: "Africa",
  map: "https://www.google.com/maps/place/Luanda",
  famousPlaces: ["Kalandula Falls", "Kissama Park"]
},
{
  name: "Madagascar",
  capital: "Antananarivo",
  currency: "Malagasy Ariary (MGA)",
  passportRank: "Top 90",
  region: "Africa",
  map: "https://www.google.com/maps/place/Antananarivo",
  famousPlaces: ["Avenue of Baobabs", "Nosy Be"]
},
{
  name: "Mauritius",
  capital: "Port Louis",
  currency: "Mauritian Rupee (MUR)",
  passportRank: "Top 30",
  region: "Africa",
  map: "https://www.google.com/maps/place/Port+Louis",
  famousPlaces: ["Le Morne Brabant", "Grand Baie"]
},
{
  name: "Seychelles",
  capital: "Victoria",
  currency: "Seychellois Rupee (SCR)",
  passportRank: "Top 30",
  region: "Africa",
  map: "https://www.google.com/maps/place/Victoria,+Seychelles",
  famousPlaces: ["Anse Source d'Argent", "Praslin Island"]
},
{
  name: "Libya",
  capital: "Tripoli",
  currency: "Libyan Dinar (LYD)",
  passportRank: "Low Rank",
  region: "Africa",
  map: "https://www.google.com/maps/place/Tripoli",
  famousPlaces: ["Leptis Magna", "Sahara Desert"]
},
{
  name: "Sudan",
  capital: "Khartoum",
  currency: "Sudanese Pound (SDG)",
  passportRank: "Low Rank",
  region: "Africa",
  map: "https://www.google.com/maps/place/Khartoum",
  famousPlaces: ["Meroe Pyramids", "Nile Confluence"]
},
{
  name: "Mozambique",
  capital: "Maputo",
  currency: "Mozambican Metical (MZN)",
  passportRank: "Top 90",
  region: "Africa",
  map: "https://www.google.com/maps/place/Maputo",
  famousPlaces: ["Bazaruto Archipelago", "Gorongosa Park"]
},
{
  name: "Malawi",
  capital: "Lilongwe",
  currency: "Malawian Kwacha (MWK)",
  passportRank: "Top 95",
  region: "Africa",
  map: "https://www.google.com/maps/place/Lilongwe",
  famousPlaces: ["Lake Malawi", "Nyika Plateau"]
},
{
  name: "Congo (DRC)",
  capital: "Kinshasa",
  currency: "Congolese Franc (CDF)",
  passportRank: "Low Rank",
  region: "Africa",
  map: "https://www.google.com/maps/place/Kinshasa",
  famousPlaces: ["Virunga National Park", "Congo River"]
},
{
  name: "Somalia",
  capital: "Mogadishu",
  currency: "Somali Shilling (SOS)",
  passportRank: "Low Rank",
  region: "Africa",
  map: "https://www.google.com/maps/place/Mogadishu",
  famousPlaces: ["Lido Beach", "Laas Geel Caves"]
},
{
  name: "Mali",
  capital: "Bamako",
  currency: "West African CFA Franc (XOF)",
  passportRank: "Low Rank",
  region: "Africa",
  map: "https://www.google.com/maps/place/Bamako",
  famousPlaces: ["Timbuktu", "Djenné Mosque"]
},


{
  name: "Mexico",
  capital: "Mexico City",
  currency: "Mexican Peso (MXN)",
  passportRank: "Top 25",
  region: "North America",
  map: "https://www.google.com/maps/place/Mexico+City",
  famousPlaces: ["Chichen Itza", "Cancun Beaches", "Teotihuacan", "Tulum"]
},
{
  name: "Argentina",
  capital: "Buenos Aires",
  currency: "Argentine Peso (ARS)",
  passportRank: "Top 20",
  region: "South America",
  map: "https://www.google.com/maps/place/Buenos+Aires",
  famousPlaces: ["Iguazu Falls", "Patagonia", "Perito Moreno Glacier"]
},
{
  name: "Chile",
  capital: "Santiago",
  currency: "Chilean Peso (CLP)",
  passportRank: "Top 15",
  region: "South America",
  map: "https://www.google.com/maps/place/Santiago",
  famousPlaces: ["Atacama Desert", "Easter Island", "Torres del Paine"]
},
{
  name: "Colombia",
  capital: "Bogotá",
  currency: "Colombian Peso (COP)",
  passportRank: "Top 25",
  region: "South America",
  map: "https://www.google.com/maps/place/Bogotá",
  famousPlaces: ["Cartagena", "Coffee Region", "Tayrona Park"]
},
{
  name: "Peru",
  capital: "Lima",
  currency: "Peruvian Sol (PEN)",
  passportRank: "Top 30",
  region: "South America",
  map: "https://www.google.com/maps/place/Lima",
  famousPlaces: ["Machu Picchu", "Sacred Valley", "Lake Titicaca"]
},
{
  name: "Venezuela",
  capital: "Caracas",
  currency: "Venezuelan Bolívar (VES)",
  passportRank: "Low Rank",
  region: "South America",
  map: "https://www.google.com/maps/place/Caracas",
  famousPlaces: ["Angel Falls", "Los Roques"]
},
{
  name: "Ecuador",
  capital: "Quito",
  currency: "US Dollar (USD)",
  passportRank: "Top 55",
  region: "South America",
  map: "https://www.google.com/maps/place/Quito",
  famousPlaces: ["Galápagos Islands", "Cotopaxi Volcano"]
},
{
  name: "Bolivia",
  capital: "Sucre",
  currency: "Bolivian Boliviano (BOB)",
  passportRank: "Top 60",
  region: "South America",
  map: "https://www.google.com/maps/place/Sucre",
  famousPlaces: ["Salar de Uyuni", "Lake Titicaca"]
},
{
  name: "Paraguay",
  capital: "Asunción",
  currency: "Paraguayan Guarani (PYG)",
  passportRank: "Top 60",
  region: "South America",
  map: "https://www.google.com/maps/place/Asunción",
  famousPlaces: ["Itaipu Dam", "Ybycuí National Park"]
},
{
  name: "Uruguay",
  capital: "Montevideo",
  currency: "Uruguayan Peso (UYU)",
  passportRank: "Top 25",
  region: "South America",
  map: "https://www.google.com/maps/place/Montevideo",
  famousPlaces: ["Punta del Este", "Colonia del Sacramento"]
},
{
  name: "Panama",
  capital: "Panama City",
  currency: "Balboa / US Dollar",
  passportRank: "Top 30",
  region: "North America",
  map: "https://www.google.com/maps/place/Panama+City",
  famousPlaces: ["Panama Canal", "Bocas del Toro"]
},
{
  name: "Costa Rica",
  capital: "San José",
  currency: "Costa Rican Colón (CRC)",
  passportRank: "Top 30",
  region: "North America",
  map: "https://www.google.com/maps/place/San+José,+Costa+Rica",
  famousPlaces: ["Arenal Volcano", "Monteverde Cloud Forest"]
},
{
  name: "Cuba",
  capital: "Havana",
  currency: "Cuban Peso (CUP)",
  passportRank: "Top 60",
  region: "North America",
  map: "https://www.google.com/maps/place/Havana",
  famousPlaces: ["Old Havana", "Varadero Beach"]
},
{
  name: "Dominican Republic",
  capital: "Santo Domingo",
  currency: "Dominican Peso (DOP)",
  passportRank: "Top 60",
  region: "North America",
  map: "https://www.google.com/maps/place/Santo+Domingo",
  famousPlaces: ["Punta Cana", "Saona Island"]
},
{
  name: "Jamaica",
  capital: "Kingston",
  currency: "Jamaican Dollar (JMD)",
  passportRank: "Top 60",
  region: "North America",
  map: "https://www.google.com/maps/place/Kingston,+Jamaica",
  famousPlaces: ["Blue Mountains", "Negril Beach"]
},
{
  name: "Guatemala",
  capital: "Guatemala City",
  currency: "Guatemalan Quetzal (GTQ)",
  passportRank: "Top 65",
  region: "North America",
  map: "https://www.google.com/maps/place/Guatemala+City",
  famousPlaces: ["Tikal", "Lake Atitlán"]
},
{
  name: "Honduras",
  capital: "Tegucigalpa",
  currency: "Honduran Lempira (HNL)",
  passportRank: "Top 65",
  region: "North America",
  map: "https://www.google.com/maps/place/Tegucigalpa",
  famousPlaces: ["Roatan Island", "Copan Ruins"]
},
{
  name: "El Salvador",
  capital: "San Salvador",
  currency: "US Dollar (USD)",
  passportRank: "Top 60",
  region: "North America",
  map: "https://www.google.com/maps/place/San+Salvador",
  famousPlaces: ["Santa Ana Volcano", "El Tunco Beach"]
},
{
  name: "Nicaragua",
  capital: "Managua",
  currency: "Nicaraguan Córdoba (NIO)",
  passportRank: "Top 65",
  region: "North America",
  map: "https://www.google.com/maps/place/Managua",
  famousPlaces: ["Granada", "Ometepe Island"]
},
{
  name: "Belize",
  capital: "Belmopan",
  currency: "Belize Dollar (BZD)",
  passportRank: "Top 55",
  region: "North America",
  map: "https://www.google.com/maps/place/Belmopan",
  famousPlaces: ["Great Blue Hole", "Ambergris Caye"]
},
{
  name: "Haiti",
  capital: "Port-au-Prince",
  currency: "Haitian Gourde (HTG)",
  passportRank: "Low Rank",
  region: "North America",
  map: "https://www.google.com/maps/place/Port-au-Prince",
  famousPlaces: ["Citadelle Laferrière", "Labadee Beach"]
},
{
  name: "Bahamas",
  capital: "Nassau",
  currency: "Bahamian Dollar (BSD)",
  passportRank: "Top 25",
  region: "North America",
  map: "https://www.google.com/maps/place/Nassau",
  famousPlaces: ["Atlantis Resort", "Exuma Cays"]
},
{
  name: "Barbados",
  capital: "Bridgetown",
  currency: "Barbadian Dollar (BBD)",
  passportRank: "Top 25",
  region: "North America",
  map: "https://www.google.com/maps/place/Bridgetown",
  famousPlaces: ["Crane Beach", "Harrison's Cave"]
},
{
  name: "Trinidad and Tobago",
  capital: "Port of Spain",
  currency: "Trinidad and Tobago Dollar (TTD)",
  passportRank: "Top 30",
  region: "North America",
  map: "https://www.google.com/maps/place/Port+of+Spain",
  famousPlaces: ["Maracas Beach", "Pitch Lake"]
},
{
  name: "Guyana",
  capital: "Georgetown",
  currency: "Guyanese Dollar (GYD)",
  passportRank: "Top 60",
  region: "South America",
  map: "https://www.google.com/maps/place/Georgetown,+Guyana",
  famousPlaces: ["Kaieteur Falls", "Iwokrama Forest"]
},
{
  name: "Suriname",
  capital: "Paramaribo",
  currency: "Surinamese Dollar (SRD)",
  passportRank: "Top 60",
  region: "South America",
  map: "https://www.google.com/maps/place/Paramaribo",
  famousPlaces: ["Central Suriname Reserve", "Fort Zeelandia"]
},

{
  name: "New Zealand",
  capital: "Wellington",
  currency: "New Zealand Dollar (NZD)",
  passportRank: "Top 5",
  region: "Oceania",
  map: "https://www.google.com/maps/place/Wellington",
  famousPlaces: ["Milford Sound", "Queenstown", "Hobbiton", "Mount Cook"]
},
{
  name: "Fiji",
  capital: "Suva",
  currency: "Fijian Dollar (FJD)",
  passportRank: "Top 30",
  region: "Oceania",
  map: "https://www.google.com/maps/place/Suva",
  famousPlaces: ["Mamanuca Islands", "Yasawa Islands", "Pacific Harbour"]
},
{
  name: "Papua New Guinea",
  capital: "Port Moresby",
  currency: "Papua New Guinean Kina (PGK)",
  passportRank: "Top 60",
  region: "Oceania",
  map: "https://www.google.com/maps/place/Port+Moresby",
  famousPlaces: ["Kokoda Track", "Mount Wilhelm", "Tufi Fjords"]
},
{
  name: "Samoa",
  capital: "Apia",
  currency: "Samoan Tala (WST)",
  passportRank: "Top 40",
  region: "Oceania",
  map: "https://www.google.com/maps/place/Apia",
  famousPlaces: ["To Sua Ocean Trench", "Lalomanu Beach"]
},
{
  name: "Tonga",
  capital: "Nuku'alofa",
  currency: "Tongan Paʻanga (TOP)",
  passportRank: "Top 40",
  region: "Oceania",
  map: "https://www.google.com/maps/place/Nuku'alofa",
  famousPlaces: ["Ha'amonga 'a Maui", "Vava'u Islands"]
},
{
  name: "Solomon Islands",
  capital: "Honiara",
  currency: "Solomon Islands Dollar (SBD)",
  passportRank: "Top 60",
  region: "Oceania",
  map: "https://www.google.com/maps/place/Honiara",
  famousPlaces: ["Guadalcanal", "Marovo Lagoon"]
},
{
  name: "Vanuatu",
  capital: "Port Vila",
  currency: "Vanuatu Vatu (VUV)",
  passportRank: "Top 45",
  region: "Oceania",
  map: "https://www.google.com/maps/place/Port+Vila",
  famousPlaces: ["Mount Yasur", "Champagne Beach"]
},
{
  name: "Micronesia",
  capital: "Palikir",
  currency: "US Dollar (USD)",
  passportRank: "Top 50",
  region: "Oceania",
  map: "https://www.google.com/maps/place/Palikir",
  famousPlaces: ["Nan Madol", "Chuuk Lagoon"]
},
{
  name: "Palau",
  capital: "Ngerulmud",
  currency: "US Dollar (USD)",
  passportRank: "Top 35",
  region: "Oceania",
  map: "https://www.google.com/maps/place/Ngerulmud",
  famousPlaces: ["Rock Islands", "Jellyfish Lake"]
},
{
  name: "Marshall Islands",
  capital: "Majuro",
  currency: "US Dollar (USD)",
  passportRank: "Top 55",
  region: "Oceania",
  map: "https://www.google.com/maps/place/Majuro",
  famousPlaces: ["Bikini Atoll", "Laura Beach"]
},
{
  name: "Kiribati",
  capital: "Tarawa",
  currency: "Australian Dollar (AUD)",
  passportRank: "Top 60",
  region: "Oceania",
  map: "https://www.google.com/maps/place/Tarawa",
  famousPlaces: ["Phoenix Islands", "Christmas Island"]
},
{
  name: "Tuvalu",
  capital: "Funafuti",
  currency: "Australian Dollar (AUD)",
  passportRank: "Top 60",
  region: "Oceania",
  map: "https://www.google.com/maps/place/Funafuti",
  famousPlaces: ["Funafuti Lagoon", "Nanumea Atoll"]
},
{
  name: "Nauru",
  capital: "Yaren",
  currency: "Australian Dollar (AUD)",
  passportRank: "Top 60",
  region: "Oceania",
  map: "https://www.google.com/maps/place/Yaren",
  famousPlaces: ["Buada Lagoon", "Command Ridge"]
},

{
  name: "Australia",
  capital: "Canberra",
  currency: "Australian Dollar (AUD)",
  passportRank: "Top 5",
  region: "Oceania",
  map: "https://www.google.com/maps/place/Canberra",
  famousPlaces: [
    "Sydney Opera House",
    "Great Barrier Reef",
    "Uluru (Ayers Rock)",
    "Bondi Beach",
    "Melbourne City"
  ]
},

{
  name: "Antarctica",
  capital: "No Official Capital",
  currency: "No Official Currency",
  passportRank: "Not Applicable",
  region: "Antarctica",
  map: "https://www.google.com/maps/place/Antarctica",
  famousPlaces: [
    "South Pole",
    "Penguin Colonies",
    "Mount Erebus",
    "Ice Shelves",
    "Research Stations"
  ]
},

// 🔥 I will now auto-generate additional 110 countries structure

];

/* ============================
   🏗 Expand Country Card Logic
============================ */

const container = document.querySelector(".countries-container");

/* ============================
   🌍 DISPLAY FLASHCARDS
============================ */

function displayCountries(data) {
  container.innerHTML = "";

  data.forEach((country) => {

    container.innerHTML += `
      <div class="card">
        <div class="card-inner">

          <!-- FRONT SIDE -->
          <div class="card-front">
            <div class="card-image">
              <img src="https://source.unsplash.com/600x400/?${country.name}" alt="${country.name}">
            </div>
            <div class="card-front-content">
              <h2>${country.name}</h2>
              <p>${country.region}</p>
              <span class="flip-text">Click to Flip</span>
            </div>
          </div>

          <!-- BACK SIDE -->
          <div class="card-back">
            <h2>${country.name}</h2>

            <div class="info-grid">

              <div class="mini-card">
                <h4>Capital</h4>
                <p>${country.capital}</p>
                <a href="${country.map}" target="_blank">View Map</a>
              </div>

              <div class="mini-card">
                <h4>Currency</h4>
                <p>${country.currency}</p>
              </div>

              <div class="mini-card">
                <h4>Passport</h4>
                <p>${country.passportRank}</p>
              </div>

              <div class="mini-card places">
                <h4>Famous Places</h4>
                <ul>
                  ${country.famousPlaces.map(place => `<li>${place}</li>`).join("")}
                </ul>
              </div>

            </div>

          </div>

        </div>
      </div>
    `;
  });
}

displayCountries(countries);


/* ============================
   🔁 FLIP LOGIC
============================ */

document.addEventListener("click", function (e) {
  const card = e.target.closest(".card");
  if (card) {
    card.classList.toggle("flip");
  }
});


/* ============================
   🔍 SEARCH FILTER
============================ */

const searchInput = document.getElementById("search");

searchInput.addEventListener("input", () => {
  const value = searchInput.value.toLowerCase();

  const filtered = countries.filter(country =>
    country.name.toLowerCase().includes(value)
  );

  displayCountries(filtered);
});

// ===== THEME SWITCH =====
const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    // Change icon
    if (document.body.classList.contains("dark")) {
      themeToggle.textContent = "☀️";
    } else {
      themeToggle.textContent = "🌙";
    }

  });
}