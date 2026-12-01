//Object with functions to export and use them somewhere else
//api client or module to make api calls, put all urls in one file inside of react

//Create request function to make api calls

//will have url, but needs options in case of posting
//fetch will go to the url, get or post or update with the options, and will give me a response.

const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

async function request(url, options = {}) {
  const response = await fetch(url, {
    ...options, //if we receive options we spread them, if not code will ignore it
    credentials: "include", //send and receive cookies
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    }, //if in the options we send extra headers, we want to extract them into our headers
  });

  //Ensure we receiving JSON objects PARSE
  const data = await response.json().catch(() => {}); //catch is just for this convertion to json

  if (!response.ok) {
    throw new Error(data.error || data.message || "Request Failed");
  }
  //if the response is not ok, we throw an error with the data.error or a default message

  return data;
}

export const api = {
  checkHealth: () => request("/api/health"),
  listProducts: () => request("/api/products"),
  getProduct: (id) => request(`/api/products/${id}`),
  listStockProducts: () => request(`/api/profiles/stock`),
  addNewBatch: (id) => request(`/api/profiles/stock/${id}/batch`),
  register: (clinicName, email, password) =>
    request("/api/register", {
      method: "POST",
      body: JSON.stringify({
        clinicName,
        email,
        password,
      }),
    }),
  login: (email, password) =>
    request("/api/login", {
      method: "POST",
      body: JSON.stringify({
        email,
        password,
      }),
    }),
  getProfile: () => request("/api/profiles/me"),
  logout: () =>
    request("/api/logout", {
      method: "POST",
    }),
};

/*
// AUTHENTICATION (USER LOGIN)

//POST REQUEST TO MY API LOGIN ROUTE
export async function login(email, password) {

    const response = await fetch(`${API_URL}/api/login`, {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            userEmail: email,
            userPassword: password
        })
    });

    const data = await response.json();
    return data;
}

export function findUserByEmail(email) {}

export function createUser({})

export function verifyPassword (email, password) {}

export function getPublicUser (id) {}

export function deleteSession (sid) {

}

export function deleteExpiredSessions () {}

*/
