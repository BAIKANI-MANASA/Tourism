// Page sections
const home = document.getElementById("home");
const places = document.getElementById("places");
const details = document.getElementById("details");

// Detail elements
const detailImg = document.getElementById("detail-img");
const detailTitle = document.getElementById("detail-title");
const detailDesc = document.getElementById("detail-desc");

function showPlaces() {
    home.style.display = "none";
    places.style.display = "block";
}

function goBack() {
    places.style.display = "none";
    home.style.display = "flex";
}

function backToPlaces() {
    details.style.display = "none";
    places.style.display = "block";
}

function showDetails(place) {
    places.style.display = "none";
    details.style.display = "block";

    const data = {
        taj: {
            title: "Taj Mahal",
            img: "https://thumbs.dreamstime.com/b/taj-mahal-sunset-light-agra-india-72653577.jpg",
            desc: "The Taj Mahal is a magnificent white marble mausoleum located in Agra, India. Built by Mughal Emperor Shah Jahan in memory of his wife Mumtaz Mahal, it is a UNESCO World Heritage Site and one of the Seven Wonders of the World."
        },
        paris: {
            title: "Paris",
            img: "https://media.istockphoto.com/id/635758088/photo/sunrise-at-the-eiffel-tower-in-paris-along-the-seine.jpg?s=612x612&w=0&k=20&c=rdy3aU1CDyh66mPyR5AAc1yJ0yEameR_v2vOXp2uuMM=",
            desc: "Paris is the capital city of France, known for its art, fashion, culture, and iconic landmarks like the Eiffel Tower and Louvre Museum."
        },
        bali: {
            title: "Bali",
            img: "https://t4.ftcdn.net/jpg/03/99/76/67/360_F_399766792_yo0SPBzuwGqDpdJQ8eAYqGrIeackWI8L.jpg",
            desc: "Bali is an Indonesian island famous for its forested volcanic mountains, beaches, coral reefs, and deeply rooted spiritual traditions."
        },
        london: {
            title: "London",
            img: "https://media.istockphoto.com/id/1388339818/photo/a-classic-red-telephone-booth-in-front-of-the-big-ben-clocktower-in-london.jpg?s=612x612&w=0&k=20&c=gT4YX-hWMVXHqZj0GSIegrWMaMRpIAldnmd36t6uP8g=",
            desc: "London is the capital of England and one of the world’s leading cultural, financial, and historical cities."
        },
        newyork: {
            title: "New York",
            img: "https://media.istockphoto.com/id/1454217037/photo/statue-of-liberty-and-new-york-city-skyline-with-manhattan-financial-district-world-trade.jpg?s=612x612&w=0&k=20&c=6V54_qVlDfo59GLEdY2W8DOjLbbHTJ9y4AnJ58a3cis=",
            desc: "New York City is known as the city that never sleeps, offering iconic attractions like Times Square, Central Park, and the Statue of Liberty."
        },
        dubai: {
            title: "Dubai",
            img: "https://media.istockphoto.com/id/467829216/photo/dubai-marina.jpg?s=612x612&w=0&k=20&c=5KNh7wGSoP9i-UJzT-LtUfXgLHKKoBlPAK67R0LHRQY=",
            desc: "Dubai is a modern luxury city in the UAE, famous for its skyscrapers, shopping festivals, and world-class infrastructure."
        }
    };

    detailTitle.innerText = data[place].title;
    detailImg.src = data[place].img;
    detailDesc.innerText = data[place].desc;
}
