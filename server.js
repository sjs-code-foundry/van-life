import { createServer, Model, Response } from "miragejs";

createServer({
  models: {
    vans: Model,
    users: Model,
    transactions: Model,
    reviews: Model,
  },

  seeds(server) {
    server.create("van", {
      id: "1",
      name: "Modest Explorer",
      price: 60,
      description:
        "The Modest Explorer is a van designed to get you out of the house and into nature. This beauty is equipped with solar panels, a composting toilet, a water tank and kitchenette. The idea is that you can pack up your home and escape for a weekend or even longer!",
      imageUrl:
        "https://assets.scrimba.com/advanced-react/react-router/modest-explorer.png",
      type: "simple",
      hostId: "123",
    });
    server.create("van", {
      id: "2",
      name: "Beach Bum",
      price: 80,
      description:
        "Beach Bum is a van inspired by surfers and travelers. It was created to be a portable home away from home, but with some cool features in it you won't find in an ordinary camper.",
      imageUrl:
        "https://assets.scrimba.com/advanced-react/react-router/beach-bum.png",
      type: "rugged",
      hostId: "123",
    });
    server.create("van", {
      id: "3",
      name: "Reliable Red",
      price: 100,
      description:
        "Reliable Red is a van that was made for travelling. The inside is comfortable and cozy, with plenty of space to stretch out in. There's a small kitchen, so you can cook if you need to. You'll feel like home as soon as you step out of it.",
      imageUrl:
        "https://assets.scrimba.com/advanced-react/react-router/reliable-red.png",
      type: "luxury",
      hostId: "456",
    });
    server.create("van", {
      id: "4",
      name: "Dreamfinder",
      price: 65,
      description:
        "Dreamfinder is the perfect van to travel in and experience. With a ceiling height of 2.1m, you can stand up in this van and there is great head room. The floor is a beautiful glass-reinforced plastic (GRP) which is easy to clean and very hard wearing. A large rear window and large side windows make it really light inside and keep it well ventilated.",
      imageUrl:
        "https://assets.scrimba.com/advanced-react/react-router/dreamfinder.png",
      type: "simple",
      hostId: "789",
    });
    server.create("van", {
      id: "5",
      name: "The Cruiser",
      price: 120,
      description:
        "The Cruiser is a van for those who love to travel in comfort and luxury. With its many windows, spacious interior and ample storage space, the Cruiser offers a beautiful view wherever you go.",
      imageUrl:
        "https://assets.scrimba.com/advanced-react/react-router/the-cruiser.png",
      type: "luxury",
      hostId: "789",
    });
    server.create("van", {
      id: "6",
      name: "Green Wonder",
      price: 70,
      description:
        "With this van, you can take your travel life to the next level. The Green Wonder is a sustainable vehicle that's perfect for people who are looking for a stylish, eco-friendly mode of transport that can go anywhere.",
      imageUrl:
        "https://assets.scrimba.com/advanced-react/react-router/green-wonder.png",
      type: "rugged",
      hostId: "123",
    });

    server.create("user", {
      id: "123",
      email: "b@b.com",
      password: "p123",
      name: "Bob",
    });
    server.create("user", {
      id: "456",
      email: "c@c.com",
      password: "p456",
      name: "Carl",
    });
    server.create("user", {
      id: "789",
      email: "d@d.com",
      password: "p789",
      name: "Dave",
    });

    server.create("transaction", {
      id: "1",
      hostId: "123",
      date: "2022-07-10",
      amount: 1200,
      currency: "USD",
    });
    server.create("transaction", {
      id: "2",
      hostId: "123",
      date: "2022-07-18",
      amount: 900,
      currency: "USD",
    });
    server.create("transaction", {
      id: "3",
      hostId: "123",
      date: "2022-07-26",
      amount: 800,
      currency: "USD",
    });
    server.create("transaction", {
      id: "4",
      hostId: "123",
      date: "2022-07-30",
      amount: 1100,
      currency: "USD",
    });
    server.create("transaction", {
      id: "5",
      hostId: "123",
      date: "2022-08-12",
      amount: 800,
      currency: "USD",
    });
    server.create("transaction", {
      id: "6",
      hostId: "123",
      date: "2022-08-17",
      amount: 600,
      currency: "USD",
    });
    server.create("transaction", {
      id: "7",
      hostId: "123",
      date: "2022-09-01",
      amount: 600,
      currency: "USD",
    });
    server.create("transaction", {
      id: "8",
      hostId: "123",
      date: "2022-09-05",
      amount: 900,
      currency: "USD",
    });
    server.create("transaction", {
      id: "9",
      hostId: "123",
      date: "2022-09-11",
      amount: 750,
      currency: "USD",
    });
    server.create("transaction", {
      id: "10",
      hostId: "123",
      date: "2022-09-19",
      amount: 750,
      currency: "USD",
    });
    server.create("transaction", {
      id: "11",
      hostId: "123",
      date: "2022-10-03",
      amount: 500,
      currency: "USD",
    });
    server.create("transaction", {
      id: "12",
      hostId: "123",
      date: "2022-10-04",
      amount: 800,
      currency: "USD",
    });
    server.create("transaction", {
      id: "13",
      hostId: "123",
      date: "2022-10-09",
      amount: 700,
      currency: "USD",
    });
    server.create("transaction", {
      id: "14",
      hostId: "123",
      date: "2022-10-19",
      amount: 250,
      currency: "USD",
    });
    server.create("transaction", {
      id: "15",
      hostId: "123",
      date: "2022-10-25",
      amount: 450,
      currency: "USD",
    });
    server.create("transaction", {
      id: "16",
      hostId: "123",
      date: "2022-11-10",
      amount: 560,
      currency: "USD",
    });
    server.create("transaction", {
      id: "17",
      hostId: "123",
      date: "2022-11-23",
      amount: 980,
      currency: "USD",
    });
    server.create("transaction", {
      id: "18",
      hostId: "123",
      date: "2022-12-01",
      amount: 720,
      currency: "USD",
    });
    server.create("transaction", {
      id: "19",
      hostId: "456",
      date: "2022-08-13",
      amount: 1000,
      currency: "USD",
    });
    server.create("transaction", {
      id: "20",
      hostId: "456",
      date: "2022-08-15",
      amount: 1200,
      currency: "USD",
    });
    server.create("transaction", {
      id: "21",
      hostId: "456",
      date: "2022-08-22",
      amount: 500,
      currency: "USD",
    });
    server.create("transaction", {
      id: "22",
      hostId: "456",
      date: "2022-08-29",
      amount: 1200,
      currency: "USD",
    });
    server.create("transaction", {
      id: "23",
      hostId: "456",
      date: "2022-09-09",
      amount: 600,
      currency: "USD",
    });
    server.create("transaction", {
      id: "24",
      hostId: "456",
      date: "2022-09-19",
      amount: 900,
      currency: "USD",
    });
    server.create("transaction", {
      id: "25",
      hostId: "456",
      date: "2022-10-01",
      amount: 800,
      currency: "USD",
    });
    server.create("transaction", {
      id: "26",
      hostId: "456",
      date: "2022-10-09",
      amount: 1200,
      currency: "USD",
    });
    server.create("transaction", {
      id: "27",
      hostId: "456",
      date: "2022-10-14",
      amount: 660,
      currency: "USD",
    });
    server.create("transaction", {
      id: "28",
      hostId: "456",
      date: "2022-10-25",
      amount: 1250,
      currency: "USD",
    });
    server.create("transaction", {
      id: "29",
      hostId: "456",
      date: "2022-11-13",
      amount: 600,
      currency: "USD",
    });
    server.create("transaction", {
      id: "30",
      hostId: "456",
      date: "2022-11-24",
      amount: 1200,
      currency: "USD",
    });
    server.create("transaction", {
      id: "31",
      hostId: "789",
      date: "2022-08-11",
      amount: 900,
      currency: "USD",
    });
    server.create("transaction", {
      id: "32",
      hostId: "789",
      date: "2022-08-12",
      amount: 800,
      currency: "USD",
    });
    server.create("transaction", {
      id: "33",
      hostId: "789",
      date: "2022-08-24",
      amount: 900,
      currency: "USD",
    });
    server.create("transaction", {
      id: "34",
      hostId: "789",
      date: "2022-08-30",
      amount: 1150,
      currency: "USD",
    });
    server.create("transaction", {
      id: "35",
      hostId: "789",
      date: "2022-09-07",
      amount: 600,
      currency: "USD",
    });
    server.create("transaction", {
      id: "36",
      hostId: "789",
      date: "2022-09-18",
      amount: 1200,
      currency: "USD",
    });
    server.create("transaction", {
      id: "37",
      hostId: "789",
      date: "2022-10-02",
      amount: 500,
      currency: "USD",
    });
    server.create("transaction", {
      id: "38",
      hostId: "789",
      date: "2022-10-08",
      amount: 1500,
      currency: "USD",
    });
    server.create("transaction", {
      id: "39",
      hostId: "789",
      date: "2022-10-14",
      amount: 1220,
      currency: "USD",
    });
    server.create("transaction", {
      id: "40",
      hostId: "789",
      date: "2022-10-23",
      amount: 670,
      currency: "USD",
    });
    server.create("transaction", {
      id: "41",
      hostId: "789",
      date: "2022-11-15",
      amount: 800,
      currency: "USD",
    });
    server.create("transaction", {
      id: "42",
      hostId: "789",
      date: "2022-11-26",
      amount: 1100,
      currency: "USD",
    });

    server.create("review", {
      id: "1",
      hostId: "123",
      date: "2022-12-01",
      rating: 5,
      name: "Elliot",
      text: "The beach bum is such an awesome van! Such a comfortable trip. We had it for 2 weeks and there was not a single issue. Super clean when we picked it up and the host is very affable and understanding. Highly recommend!",
    });
    server.create("review", {
      id: "2",
      hostId: "123",
      date: "2022-11-23",
      rating: 5,
      name: "Sandy",
      text: "This is our third time using the Modest Explorer for our travels and we love it! No complaints, absolutely perfect!",
    });
    server.create("review", {
      id: "3",
      hostId: "123",
      date: "2022-11-14",
      rating: 3,
      name: "Dave Lister",
      text: "Toilet was destroyed, took me a day to clean.  Otherwise, good enough.",
    });
    server.create("review", {
      id: "4",
      hostId: "123",
      date: "2022-11-01",
      rating: 1,
      name: "Kilroy",
      text: "This review exists only to prove the date filtering works.  If you can see it, get that working!",
    });
    server.create("review", {
      id: "5",
      hostId: "123",
      date: "2022-11-29",
      rating: 4,
      name: "Kilroy",
      text: "This review validates the sorting function.  Well done if you can see it in the right place!",
    });
    server.create("review", {
      id: "6",
      hostId: "456",
      date: "2022-12-03",
      rating: 4,
      name: "Maggie",
      text: "A true luxury experience!  Thoroughly reccommended!  Only missing some diesel when we set off.",
    });
    server.create("review", {
      id: "7",
      hostId: "456",
      date: "2022-12-01",
      rating: 4,
      name: "Rufus",
      text: "Being 6ft 7in, I struggle to fit in most vans, but not this one!  Could use a service, though.",
    });
    server.create("review", {
      id: "8",
      hostId: "456",
      date: "2022-11-16",
      rating: 3,
      name: "Mavis",
      text: "Hob was stained and rusted from repeated use, I expect better for $100 a day.",
    });
    server.create("review", {
      id: "9",
      hostId: "456",
      date: "2022-11-01",
      rating: 4,
      name: "Morgan",
      text: "I really shouldn't be here, if I am, examine the date filtering in your code.",
    });

    server.create("review", {
      id: "10",
      hostId: "789",
      date: "2022-12-05",
      rating: 5,
      name: "Bella",
      text: "Dreamfinder was something I previously thought impossible, a budget van that even a 6ft 3in amazon like myself can stand up in!  Couldn't be happier.",
    });
    server.create("review", {
      id: "11",
      hostId: "789",
      date: "2022-12-03",
      rating: 5,
      name: "Magnus",
      text: "Never had so much fun for so little!",
    });
    server.create("review", {
      id: "12",
      hostId: "789",
      date: "2022-11-13",
      rating: 5,
      name: "Harold",
      text: "Fun fact: My grandfather captained an actual heavy cruiser in the Far East during World War Two.  I think he would approve of Cruiser.",
    });
    server.create("review", {
      id: "13",
      hostId: "789",
      date: "2022-11-02",
      rating: 4,
      name: "Gordon",
      text: "Something's not working right if my review is showing up, examine the date filtering.",
    });
  },

  routes() {
    this.namespace = "api";
    this.logging = false;
    // this.timing = 2000  // => mock a 2 second delay in server response

    this.get("/vans", (schema, request) => {
      return schema.vans.all();
      // return new Response(400, {}, { error: "Error fetching data" });
    });

    this.get("/vans/:id", (schema, request) => {
      const id = request.params.id;
      return schema.vans.find(id);
      // return new Response(400, {}, { error: "Error fetching data" });
    });

    this.get("/host/income", (schema, request) => {
      // Use localStorage for now
      const userId = localStorage.getItem("userId");
      return schema.transactions.where({ hostId: userId });
      // return new Response(400, {}, { error: "Error fetching data" });
    });

    this.get("/host/vans", (schema, request) => {
      // Use localStorage for now
      const userId = localStorage.getItem("userId");
      return schema.vans.where({ hostId: userId });
      // return new Response(400, {}, { error: "Error fetching data" });
    });

    this.get("/host/vans/:id", (schema, request) => {
      // Use localStorage for now
      const userId = localStorage.getItem("userId");
      const id = request.params.id;
      return schema.vans.where({ id, hostId: userId });
      // return new Response(400, {}, { error: "Error fetching data" });
    });

    this.get("/host/reviews", (schema, request) => {
      // Use localStorage for now
      const userId = localStorage.getItem("userId");
      return schema.reviews.where({ hostId: userId });
      // return new Response(400, {}, { error: "Error fetching data" });
    });

    this.post("/login", (schema, request) => {
      const { email, password } = JSON.parse(request.requestBody);
      // ⚠️ This is an extremely naive version of authentication. Please don't
      // do this in the real world, and never save raw text passwords
      // in your database 😅
      const foundUser = schema.users.findBy({ email, password });
      if (!foundUser) {
        return new Response(
          401,
          {},
          { message: "No user with those credentials found!" },
        );
      }

      // At the very least, don't send the password back to the client 😅
      foundUser.password = undefined;
      return {
        user: foundUser,
        token: "Enjoy your pizza, here's your tokens.",
      };
    });
  },
});
