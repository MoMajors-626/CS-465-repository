\# CS 465 Full Stack Development

\## Travlr Getaways



\### Architecture



For this project, I worked with two different types of frontend development. The customer-facing website used Express, HTML, JavaScript, and Handlebars templates. This allowed the server to handle requests and display trip information. The admin side used Angular to create a single-page application. I found Angular more interactive because I could add, edit, and delete trips without having to reload the entire website each time. Both approaches worked, but Angular made managing trip information easier. I used MongoDB for the backend because it uses  a NoSQL database that stores information in flexible documents instead of traditional tables. Mongoose helped connect MongoDB to the Express application and allowed me to create schemas for organizing the data.



\### Functionality



A JSON is different from JavaScript because JSON is mainly used to store and exchange data, while JavaScript is used to write the logic that makes an application work. In my Travlr project, JSON helped connect the frontend and backend. When Angular requested trip information, the Express API returned the data in JSON format. Angular then used that information to display the trip cards. This allowed both sides of the application to communicate without having to share the same code.



I also refactored several parts of the application as I worked through the course. One example was moving the original static trip information into MongoDB so the website could retrieve updated information through the API. I also created  reusable Angular components for the trip cards, navigation bar, and login form. Instead of repeating the same HTML and logic for every trip, I could use one component to display different trip records. This made the application easier to update and maintain. I also added a JWT interceptor so authentication could be handled in one place instead of adding the token manually to every API request.



\### Testing



Throughout this project, I tested the API endpoints to make sure the frontend and backend were communicating correctly. I used GET requests to retrieve trip information, POST requests to add new trips and register users, PUT requests to update existing trips, and DELETE requests to remove trips. Each endpoint had a specific purpose, and testing them helped me find problems with the routes, controllers, and database connections.



Adding authentication made testing more complicated because the protected endpoints required a valid JSON Web Token. I tested registration and login using PowerShell and curl instead of Postman. I also tested the security by sending requests with valid and invalid tokens. The valid token allowed me to update a trip, while the invalid token returned a 401 Unauthorized response. After connecting the JWT interceptor to Angular, I tested the Edit Trip feature again to make sure the token was being sent automatically. This helped me understand how authentication works between the frontend, Express API, and MongoDB.



\### Reflection



This course helped me better understand how a full stack application is built and how all the different parts work together. Before working on Travlr, I had experience with programming, but this project gave me more hands-on experience connecting a frontend, backend, and database. I learned how to work with Express, Angular, MongoDB, and Node.js, along with building API endpoints and adding authentication. Some parts were frustrating when the code didn't work the first time, but troubleshooting those problems helped me understand what was actually happening instead of just following the guide.



I want to continue building my skills in application development, databases, and cloud-based systems. Working on Travlr gave me experience with tools and concepts that are used in real development projects, including REST APIs, reusable components, GitHub, and JWT authentication. I feel more comfortable working across different parts of an application now, and I think this project gives me something useful to show employers because it demonstrates that I can build, connect, test, and troubleshoot a full stack application.

