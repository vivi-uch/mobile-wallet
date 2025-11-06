// API Service File
// This file contains all functions to communicate with the JSON server
// JSON server is like a fake backend that stores data in db.json file

// The base URL for our JSON server
// Make sure to run "npm run server" in a separate terminal to start the JSON server
const API_URL = "https://690c5b266ad3beba00f83c50.mockapi.io/api  ";

// Function to get a user by email
// This is used for login - we check if the email and password match
export async function getUserByEmail(email) {
  try {
    // Fetch all users from the server
    const response = await fetch(`${API_URL}/users?email=${email}`);
    const users = await response.json();

    // If we found a user, return the first one (emails should be unique)
    if (users.length > 0) {
      return users[0];
    }
    return null;
  } catch (error) {
    console.error("Error fetching user:", error);
    return null;
  }
}

// Function to get a user by ID
// This is used to get the current logged-in user's information
export async function getUserById(userId) {
  try {
    const response = await fetch(`${API_URL}/users/${userId}`);
    if (!response.ok) {
      return null;
    }
    return await response.json();
  } catch (error) {
    console.error("Error fetching user:", error);
    return null;
  }
}

// Function to create a new user (signup)
// This saves a new user to the JSON server
export async function createUser(userData) {
  try {
    const response = await fetch(`${API_URL}/users`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...userData,
        walletBalance: 50000.0, // Give new users a starting balance
        joinDate: new Date().toISOString().split("T")[0],
        createdAt: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to create user");
    }

    return await response.json();
  } catch (error) {
    console.error("Error creating user:", error);
    throw error;
  }
}

// Function to update user's wallet balance
// This is called when a transfer, airtime purchase, or bill payment is made
export async function updateUserBalance(userId, newBalance) {
  try {
    // First, get the current user data
    const user = await getUserById(userId);
    if (!user) {
      throw new Error("User not found");
    }

    // Update only the walletBalance field
    const response = await fetch(`${API_URL}/users/${userId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        walletBalance: newBalance,
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to update balance");
    }

    return await response.json();
  } catch (error) {
    console.error("Error updating balance:", error);
    throw error;
  }
}

// Function to create a new transaction
// This saves transactions (transfers, airtime, bills) to the JSON server
export async function createTransaction(transactionData) {
  try {
    const response = await fetch(`${API_URL}/transactions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...transactionData,
        date: new Date().toISOString().split("T")[0],
        time: new Date().toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
        }),
        status: "completed",
        createdAt: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to create transaction");
    }

    return await response.json();
  } catch (error) {
    console.error("Error creating transaction:", error);
    throw error;
  }
}

// Function to get all transactions for a specific user
// This is used in Dashboard and TransactionHistory pages
export async function getUserTransactions(userId) {
  try {
    const response = await fetch(
      `${API_URL}/transactions?userId=${userId}&_sort=createdAt&_order=desc`
    );
    if (!response.ok) {
      return [];
    }
    return await response.json();
  } catch (error) {
    console.error("Error fetching transactions:", error);
    return [];
  }
}

// Function to update user profile information
// This is used in the Profile page to update user details
export async function updateUser(userId, userData) {
  try {
    const response = await fetch(`${API_URL}/users/${userId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });

    if (!response.ok) {
      throw new Error("Failed to update user");
    }

    return await response.json();
  } catch (error) {
    console.error("Error updating user:", error);
    throw error;
  }
}
