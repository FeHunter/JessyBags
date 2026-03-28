// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";
import { toast } from "react-toastify";
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAMB6tOUDDyqulGoJoOLIYS-a9i_m5RoNw",
  authDomain: "lalunejessybags.firebaseapp.com",
  databaseURL: "https://lalunejessybags-default-rtdb.firebaseio.com",
  projectId: "lalunejessybags",
  storageBucket: "lalunejessybags.appspot.com",
  messagingSenderId: "748327107861",
  appId: "1:748327107861:web:10f2069491cf20ca1c3d1c"
};
// Initialize Firebase
export const app = initializeApp(firebaseConfig);

// Define Firebase routes
const root = "https://lalunejessybags-default-rtdb.firebaseio.com/"

export const firebaseRoutes = {
    homePage: `${root}HomePageInformations.json`,
    products: `${root}ProductsList.json`,
    aboutMeTxt: `${root}AboutMeText.json`,
    socialNetworks: `${root}SocialNetworks.json`,
    contacts: `${root}Contacts.json`,
    userCart: `${root}UserCart.json`,
};

export function firebaseDBPath (uid, customEndPath) {
  const custom = customEndPath ? `${customEndPath}/` : ""
  const api = {
    // usersInformations: `users/${uid}/infos/`,
    // userEventsDrafts: `users/${uid}/eventsDrafts/`,
    // adminAddEvent: `events/${custom}`,
    ProductsList: `ProductsList/${custom}`
  }
  return api
};


// Inicialize o Storage
const storage = getStorage(app);
export { storage };


// DEFAULT LOAD PRODUCTS
export async function loadProducts () {
  const responde = await fetch(firebaseRoutes.products, {method: 'GET'});
  const data = await responde.json()
  if (responde.ok){
    return convertData(data)
  }
  return null
}

// GET - LOAD SOCIAL NETWORKS
export async function getSocialNetWorks () {
  const response = await fetch(firebaseRoutes.socialNetworks, {method: 'GET'});
  const data = await response.json()
  if (response.ok){
    return data
  }
  return null
}
// POST - UPDATE SOCIAL NETWORKS
export async function postSocialNetwork (values){
  await fetch(firebaseRoutes.socialNetworks, {
    method: 'PUT',
    headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
    },
    body: JSON.stringify(values) 
  }).then ((data)=> {
      if (!data.ok){
          throw new Error(data.status)
      }
  })
  // Reload Page
  setTimeout(() => {
    location.reload()
  }, 1000);
}



// GET - LOAD ABOUT ME TEXT
export async function loadFromtFirebase (routeUrl, callConvertData){
  const response = await fetch(routeUrl)
  const data = await response.json()
  if (response.ok){
    if (callConvertData){
      return convertData(data)
    }
    return data
  }
  return null
}
// POST - UPDATE ABOUT ME TEXT
export async function uploadToFirebase (routeUrl, method, values){
  await fetch(routeUrl, {
    method: method,
    headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
    },
    body: JSON.stringify(values)
  }).then ((data)=> {
    if (!data.ok){
        toast("Something went wrong, try again!")
        throw new Error(data.status)
    }else {
      toast("Success!")
    }
})
}

/* CONVERT DATA FROM FIREBASE TO ARRAY OF OBJECTS */
function convertData(data) {
  if (data){
    const ids = Object.keys(data);
    const objs = Object.values(data);
    return objs.map((obj, i) => {
      return { id: ids[i], ...obj };
    });
  }
}

export async function loadCart() {
  try {
      const response = await fetch(firebaseRoutes.userCart, { method: 'GET' });
      const data = await response.json();
      if (response.ok) {
          return data || {}; // Retorna o carrinho ou um objeto vazio se não houver dados
      }
      throw new Error("Failed to fetch cart data");
  } catch (error) {
      console.error("Error loading cart:", error);
      return null;
  }
}

// Função para atualizar o carrinho no Firebase
export async function updateCart(cartData) {
  try {
      await fetch(firebaseRoutes.userCart, {
          method: 'PUT',
          headers: {
              'Content-Type': 'application/json',
          },
          body: JSON.stringify(cartData),
      });
  } catch (error) {
      console.error("Error updating cart:", error);
  }
}
