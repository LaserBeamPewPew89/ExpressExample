const express = require("express");
const router = express.Router();
const Post = require("../models/Post");
//Routes

/**
 * GET/
 * Home
 */
router.get("", async (req, res) => {
  //Adding the async
  try {
    const locals = {
      title: "My NodeJs Blog",
      description:
        "A basic blog website created with NodeJs, Mongodb & Express.",
    };

    let perPage = 10; //The number of blog postz that we want to display per page
    let page = req.query.page || 1; //The default is page number 1

    const data = await Post.aggregate([
      {
        $sort: {
          createdAt: -1, //Make the oldest at the top
        },
      },
    ])
      .skip(perPage * page - perPage) //Page 2 = 10 * 2 - 10 = 10 so skip the first 10 posts and the number goes on
      .limit(perPage)
      .exec();

    const count = await Post.countDocuments();
    const nextPage = parseInt(page) + 1;
    const hasNextPage = nextPage <= Math.ceil(count / perPage);
    //Render the homepage
    res.render("index", {
      locals,
      data,
      current: page,
      nextPage: hasNextPage ? nextPage : null,
      currentRoute: "/",
    }); //If we want to paste in mutilple objects you can use the curly brackets
  } catch (error) {
    console.log(error);
  }
});

/* Insert fake data*/
function insertPostData() {
  Post.insertMany([
    {
      title: "Building APIs with Node.js",
      body: "Learn how to use Node.js to build RESTful APIs using frameworks like Express.js",
    },
    {
      title: "Deployment of Node.js applications",
      body: "Understand the different ways to deploy your Node.js applications, including on-premises, cloud, and container environments...",
    },
    {
      title: "Authentication and Authorization in Node.js",
      body: "Learn how to add authentication and authorization to your Node.js web applications using Passport.js or other authentication libraries.",
    },
    {
      title: "Understand how to work with MongoDB and Mongoose",
      body: "Understand how to work with MongoDB and Mongoose, an Object Data Modeling (ODM) library, in Node.js applications.",
    },
    {
      title: "build real-time, event-driven applications in Node.js",
      body: "Socket.io: Learn how to use Socket.io to build real-time, event-driven applications in Node.js.",
    },
    {
      title: "Discover how to use Express.js",
      body: "Discover how to use Express.js, a popular Node.js web framework, to build web applications.",
    },
    {
      title: "Asynchronous Programming with Node.js",
      body: "Asynchronous Programming with Node.js: Explore the asynchronous nature of Node.js and how it allows for non-blocking I/O operations.",
    },
    {
      title: "Learn the basics of Node.js and its architecture",
      body: "Learn the basics of Node.js and its architecture, how it works, and why it is popular among developers.",
    },
    {
      title: "NodeJs Limiting Network Traffic",
      body: "Learn how to limit netowrk traffic.",
    },
    {
      title: "Learn Morgan - HTTP Request logger for NodeJs",
      body: "Learn Morgan.",
    },
  ]);
}
// insertPostData();

/**
 * GET/
 * Post :id
 */
router.get("/post/:id", async (req, res) => {
  try {
    let slug = req.params.id;

    const data = await Post.findById({ _id: slug });

    const locals = {
      title: data.title,
      description:
        "A basic blog website created with NodeJs, Mongodb & Express.",
      currentRoute: `/post/${slug}`,
    };

    // Render the post page
    res.render("post", { locals, data });
  } catch (error) {
    console.log(error);
  }
});

router.post("/search", async (req, res) => {
  try {
    const locals = {
      title: "Search",
      description:
        "A basic blog website created with NodeJs, Mongodb & Express.",
    };
    let searchTerm = req.body.searchTerm;

    //Remove any special characters from the searchTerm
    const searchNoSpecialChar = searchTerm.replace(/[^a-zA-z0-9 ]/g, "");

    const data = await Post.find({
      $or: [
        { title: { $regex: new RegExp(searchNoSpecialChar, "i") } },
        { body: { $regex: new RegExp(searchNoSpecialChar, "i") } },
      ],
    });

    // Render the search page
    res.render("search", { locals, data });
  } catch (error) {
    console.log(error);
  }
});

router.get("/about", (req, res) => {
  // Render the about page
  res.render("about", {
    currentRoute: `/about`,
  });
});

router.get("/contact", (req, res) => {
  // Render the about page
  res.render("contact", {
    currentRoute: `/contact`,
  });
});
module.exports = router;
