// AuthenticationService.js

class AuthenticationService {
  static async login(username, password) {
    // // Implement your authentication logic here, for example, make an API call
    // // and return the user data or throw an error if authentication fails.
    // try {
    //   const response = await fetch('/api/login', {
    //     method: 'POST',
    //     headers: {
    //       'Content-Type': 'application/json',
    //     },
    //     body: JSON.stringify({ username, password }),
    //   });

    //   if (!response.ok) {
    //     throw new Error('Authentication failed');
    //   }

    //   return response.json();
    // } catch (error) {
    //   throw error;
    // }

    //
    // Simulate authentication without making an API call
    // You can replace this with your actual authentication logic
    
    // Check if the provided username and password match some predefined values
    if (username === 'demo' && password === 'password') {
      // Return a mock user data or token
      return {
        username: 'demo',
        token: 'mockAuthToken',
      };
    } else {
      // If authentication fails, throw an error
      throw new Error('Authentication failed');
    }
  }
}

export default AuthenticationService;
