// local reviews data
const reviews = [
  {
    id: 1,
    name: "susan smith",
    job: "web developer",
    img: "https://www.course-api.com/images/people/person-1.jpeg",
    text: "I'm baby meggings twee health goth +1. Bicycle rights tumeric chartreuse before they sold out chambray pop-up. Shaman humblebrag pickled coloring book salvia hoodie, cold-pressed four dollar toast everyday carry",
  },
  {
    id: 2,
    name: "anna johnson",
    job: "web designer",
    img: "https://www.course-api.com/images/people/person-2.jpeg",
    text: "Helvetica artisan kinfolk thundercats lumbersexual blue bottle. Disrupt glossier gastropub deep v vice franzen hell of brooklyn twee enamel pin fashion axe.photo booth jean shorts artisan narwhal.",
  },
  {
    id: 3,
    name: "peter jones",
    job: "intern",
    img: "https://www.course-api.com/images/people/person-3.jpeg",
    text: "Sriracha literally flexitarian irony, vape marfa unicorn. Glossier tattooed 8-bit, fixie waistcoat offal activated charcoal slow-carb marfa hell of pabst raclette post-ironic jianbing swag.",
  },
  {
    id: 4,
    name: "bill anderson",
    job: "the boss",
    img: "https://www.course-api.com/images/people/person-4.jpeg",
    text: "Edison bulb put a bird on it humblebrag, marfa pok pok heirloom fashion axe cray stumptown venmo actually seitan. VHS farm-to-table schlitz, edison bulb pop-up 3 wolf moon tote bag street art shabby chic. ",
  },
  {
    id: 5,
    name: "sara turner ",
    job: "Recruiter",
    img: "https://www.course-api.com/images/people/person-5.jpeg",
    text: "Talent scout vibes activated, Resume kombucha locavore, LinkedIn hammock put a bird on it, sticky-note meditation flexitarian. Job boards shabby chic, coffee filter cold-pressed ",
  },
];

const imgEl = document.getElementById("person-img");
const authorEl = document.querySelector(".author");
const jobEl = document.querySelector(".job");
const infoEl = document.querySelector(".info");
// const btnPrevEl = document.querySelector(".prev-btn");
// const btnNextEl = document.querySelector(".next-btn");
// const surpriseBtnEl = document.querySelector(".random-btn");
const articleEl = document.querySelector(".review");

const renderReviews = function (person) {
  const { name, job, img: imgUrl, text } = person;
  imgEl.src = imgUrl;
  authorEl.textContent = name;
  jobEl.textContent = job.toUpperCase();
  infoEl.textContent = text;
};

const randomNum = (max, exclude) => {
  let rand = Math.floor(Math.random() * max);
  // To not repeat the same number
  while (rand === exclude) {
    rand = Math.floor(Math.random() * max);
  }
  return rand;
};

const getClosestEl = (selector, descendant) => descendant.closest(selector);

let current = 0;

articleEl.addEventListener("click", function (e) {
  // const btn = e.target.closest(".btn");
  const btn = getClosestEl(".btn", e.target);
  if (!btn) return;
  // console.log(btn);

  if (btn.classList.contains("prev-btn")) {
    current--;
    if (current < 0) current = reviews.length - 1;
  }

  if (btn.classList.contains("next-btn")) {
    current++;
    if (current > reviews.length - 1) current = 0;
  }

  if (btn.classList.contains("random-btn")) {
    const random = randomNum(reviews.length, current);
    current = random;
  }

  renderReviews(reviews[current]);
});
