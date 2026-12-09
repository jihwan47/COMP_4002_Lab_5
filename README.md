## LAB 5.2 - Role-based Authorization

1. What change i wanted to make
I wanted to add role-based authorization to the app so that not every users has the same permission only admin has the permission. For 5.2, only the user who has the “admin” role can add new roles on the organization page while the other users cannot see the add component.

2. What tools i used
I used Clerk which I already set up for Lab 5.1. In the clerk, I added role: admin to the user’s metadata and customized the session token so that the role is included in it. Session token will be read by getAuth in the backend to verify if the user has the admin role or not. I created “requireAdmin” middleware that uses “getAuth” to read the role from the session claims. 

3. How this change affets the user experience
Users will now have differnet roles and differnt page components based on their roles. logged-in admin will now see the add role component box on the organization page and add role but the other users will not see the add role component box on the organization page. When a regular user sends a request diretly to the API, it will be rejected and send 403 forbidden error.

4. How this change affects my understanding of the app
This change helped me understnad the difference between authentication and authorization using clerk. When a user sends a request to API, if authentication asks, "Who is this user" and return 401 error when it fails, while authorization answers "WHat is this user allowed to do" and returns 403. I also learned that the real security must be implemented on te backend environment because anyone can send requests to the API directly.