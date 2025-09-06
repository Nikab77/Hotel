let overallBookings = [];
let overallCost = 0;
let loyaltyPoints = 0;

// Hotel Booking Calculation
// Hotel Booking Calculation
function calculateBooking() {
  let roomPrice = parseInt(document.getElementById("roomType").value);
  let numRooms = parseInt(document.getElementById("numRooms").value);
  let adults = parseInt(document.getElementById("adults").value);
  let children = parseInt(document.getElementById("children").value);
  let duration = parseInt(document.getElementById("duration").value);
  let promo = document.getElementById("promo").value.trim();

  // Validation
  if (!roomPrice || isNaN(numRooms) || numRooms < 1 || isNaN(adults) || adults < 1 || isNaN(children) || children < 0 || isNaN(duration) || duration < 1) {
    alert("Please fill the form correctly before checking cost!");
    return 0;
  }

  let cost = roomPrice * numRooms * duration;

  if (children > 0) cost += children * 5000 * duration;
  if (document.getElementById("extraBed").checked) cost += 8000 * duration;

  // Extra requirements
  if (document.getElementById("wifi").checked) cost += 1000 * duration;
  if (document.getElementById("poolView").checked) cost += 2000 * duration;
  if (document.getElementById("gardenView").checked) cost += 1500 * duration;

  // Promo code logic with notifications
  if (promo) {
    if (promo === "Promo123") {
      cost = cost * 0.95;
      alert("You have successfully claimed 5% off!");
    } else {
      alert("No discount applied. Invalid promo code.");
    }
  }

  // Show details in current booking section
  document.getElementById("currentBooking").textContent =
    `${numRooms} ${document.getElementById("roomType").selectedOptions[0].text}, ${adults} adults, ${children} children`;
  document.getElementById("currentCost").textContent = cost;

  return cost;
}

// Check Hotel Cost (Preview Only)
function checkHotelCost() {
  let cost = calculateBooking();
  if (cost > 0) {
    alert(`Estimated hotel booking cost: ${cost} LKR`);
  }
}

// Book Now Button
function bookNow() {
  let branch = document.getElementById("branch").value;
  let restaurant = document.getElementById("restaurant").value;
  let roomType = document.getElementById("roomType").value;
  let numRooms = parseInt(document.getElementById("numRooms").value);
  let adults = parseInt(document.getElementById("adults").value);
  let children = parseInt(document.getElementById("children").value);
  let duration = parseInt(document.getElementById("duration").value);

  if (!branch || !restaurant || !roomType || !numRooms || numRooms < 1 || !adults || adults < 1 || children < 0 || !duration || duration < 1) {
    alert("Please fill the form correctly!");
    return;
  }

  let cost = calculateBooking();

  let bookingDetails = `${branch} Branch - ${restaurant} - ${roomType} x${numRooms}, ${adults} adults, ${children} children, ${duration} days`;
  overallBookings.push(bookingDetails);
  overallCost += cost;

  if (numRooms > 3) {
    loyaltyPoints += numRooms * 20;
    localStorage.setItem("loyaltyPoints", loyaltyPoints);
  }

  document.getElementById("overallBooking").textContent = overallBookings.join(" | ");
  document.getElementById("overallCost").textContent = overallCost + " LKR";

  alert(`Your room at ${restaurant} in ${branch} branch has been booked successfully!`);

  document.getElementById("currentBooking").textContent = "None";
  document.getElementById("currentCost").textContent = 0;

  document.getElementById("bookingForm").reset();
}

// Adventure Booking
function bookAdventure() {
  let adv = document.getElementById("adventure").value;
  let adults = parseInt(document.getElementById("advAdults").value);
  let children = parseInt(document.getElementById("advChildren").value);
  let nationality = document.getElementById("nationality").value;
  let guide = document.getElementById("guide").checked;

  if (!adv || !nationality || isNaN(adults) || adults < 1 || isNaN(children) || children < 0) {
    alert("Please fill the form correctly!");
    return;
  }

  let cost = 0;
  if (nationality === "local") {
    cost += adults * 5000 + children * 2000;
    if (guide) cost += adults * 1000 + children * 500;
  } else {
    cost += adults * 10000 + children * 5000;
    if (guide) cost += adults * 1000 + children * 500;
  }

  overallBookings.push(`Adventure: ${adv}, Adults: ${adults}, Children: ${children}`);
  overallCost += cost;

  document.getElementById("overallBooking").textContent = overallBookings.join(" | ");
  document.getElementById("overallCost").textContent = overallCost + " LKR";

  alert(`Thank you for booking: ${adv}\nTotal Cost: ${cost} LKR`);

  document.getElementById("currentBooking").textContent = "None";
  document.getElementById("currentCost").textContent = 0;

  document.getElementById("adventureForm").reset();
}

// Save Favourite (Hotel)
function saveFavourite() {
  let fav = {
    roomType: document.getElementById("roomType").value,
    numRooms: document.getElementById("numRooms").value,
    adults: document.getElementById("adults").value,
    children: document.getElementById("children").value,
    duration: document.getElementById("duration").value,
    extraBed: document.getElementById("extraBed").checked,
    wifi: document.getElementById("wifi").checked,
    poolView: document.getElementById("poolView").checked,
    gardenView: document.getElementById("gardenView").checked,
    promo: document.getElementById("promo").value
  };
  localStorage.setItem("favouriteBooking", JSON.stringify(fav));
  alert("Favourite booking saved!");
}

// Load Favourite (Hotel)
function loadFavourite() {
  let fav = JSON.parse(localStorage.getItem("favouriteBooking"));
  if (fav) {
    document.getElementById("roomType").value = fav.roomType;
    document.getElementById("numRooms").value = fav.numRooms;
    document.getElementById("adults").value = fav.adults;
    document.getElementById("children").value = fav.children;
    document.getElementById("duration").value = fav.duration;
    document.getElementById("extraBed").checked = fav.extraBed;
    document.getElementById("wifi").checked = fav.wifi;
    document.getElementById("poolView").checked = fav.poolView;
    document.getElementById("gardenView").checked = fav.gardenView;
    document.getElementById("promo").value = fav.promo;

    alert("Favourite booking loaded!");
  } else {
    alert("No favourite booking found.");
  }
}

// Save Favourite (Adventure)
function saveAdventureFavourite() {
  let advFav = {
    adventure: document.getElementById("adventure").value,
    advAdults: document.getElementById("advAdults").value,
    advChildren: document.getElementById("advChildren").value,
    nationality: document.getElementById("nationality").value,
    guide: document.getElementById("guide").checked
  };

  if (!advFav.adventure || !advFav.nationality || !advFav.advAdults || !advFav.advChildren) {
    alert("Please fill the adventure form before saving as favourite!");
    return;
  }

  localStorage.setItem("favouriteAdventure", JSON.stringify(advFav));
  alert("Favourite adventure booking saved!");
}

// Load Favourite (Adventure)
function loadAdventureFavourite() {
  let advFav = JSON.parse(localStorage.getItem("favouriteAdventure"));
  if (!advFav) {
    alert("No favourite adventure booking found.");
    return;
  }

  document.getElementById("adventure").value = advFav.adventure;
  document.getElementById("advAdults").value = advFav.advAdults;
  document.getElementById("advChildren").value = advFav.advChildren;
  document.getElementById("nationality").value = advFav.nationality;
  document.getElementById("guide").checked = advFav.guide === true;

  // Update current booking summary
  let cost = 0;
  if (advFav.nationality === "local") {
    cost += advFav.advAdults * 5000 + advFav.advChildren * 2000;
    if (advFav.guide) cost += advFav.advAdults * 1000 + advFav.advChildren * 500;
  } else {
    cost += advFav.advAdults * 10000 + advFav.advChildren * 5000;
    if (advFav.guide) cost += advFav.advAdults * 1000 + advFav.advChildren * 500;
  }

  document.getElementById("currentBooking").textContent = `Adventure: ${advFav.adventure}, Adults: ${advFav.advAdults}, Children: ${advFav.advChildren}`;
  document.getElementById("currentCost").textContent = cost;

  alert("Favourite adventure booking loaded!");
}

// Check Loyalty Points
function checkLoyalty() {
  loyaltyPoints = localStorage.getItem("loyaltyPoints") || 0;
  alert(`You have ${loyaltyPoints} loyalty points!`);
}

// Check Adventure Cost
function checkAdventureCost() {
  let adv = document.getElementById("adventure").value;
  let adults = parseInt(document.getElementById("advAdults").value);
  let children = parseInt(document.getElementById("advChildren").value);
  let nationality = document.getElementById("nationality").value;
  let guide = document.getElementById("guide").checked;

  if (!adv || !nationality || isNaN(adults) || adults < 1 || isNaN(children) || children < 0) {
    alert("Please fill the form correctly to check the cost!");
    return;
  }

  let cost = 0;
  if (nationality === "local") {
    cost += adults * 5000 + children * 2000;
    if (guide) cost += adults * 1000 + children * 500;
  } else {
    cost += adults * 10000 + children * 5000;
    if (guide) cost += adults * 1000 + children * 500;
  }

  alert(`Estimated cost for ${adv}: ${cost} LKR`);
}
