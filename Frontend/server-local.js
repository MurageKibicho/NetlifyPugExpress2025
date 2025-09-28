'use strict';
const app = require('./express/server');
const path = require('path');

// Load View Engine
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');

// Local request handlers.
app.get('/', (req, res) => {
  res.render('index');
});

// Route Files.
let page1 = require('./routes/page1');
let page2 = require('./routes/page2');
let page3 = require('./routes/page3');
let page4 = require('./routes/page4');

let pageBlogs = require('./routes/blogs');
let pageChallenges = require('./routes/challenges');
let pageEvents = require('./routes/events');
let pageJobs = require('./routes/jobs');
let pageLeaderboard = require('./routes/leaderboard');

app.use('/page1', page1);
app.use('/page2', page2);
app.use('/page3', page3);
app.use('/page4', page4);

app.use('/blogs', pageBlogs);
app.use('/challenges', pageChallenges);
app.use('/events', pageEvents);
app.use('/jobs', pageJobs);
app.use('/leaderboard', pageLeaderboard);


// Start Server.
let port = 3005;
app.listen(port, function(){
  console.log(`Server started on port ${port}...`);
});