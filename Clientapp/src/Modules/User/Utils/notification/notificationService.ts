import { initializeApp } from "firebase/app";
import { getMessaging, getToken, onMessage } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "AIzaSyA3iZedXUzOc82iBvzc740DCUSf5wJa4yA",
  authDomain: "discountapp-6bab3.firebaseapp.com",
  projectId: "discountapp-6bab3",
  storageBucket: "discountapp-6bab3.appspot.com",
  messagingSenderId: "237435087776",
  appId: "1:237435087776:web:e8d198b6881abb4b2a92c5",
  measurementId: "G-1ZN3JZ9W6N"
};

const firebaseApp = initializeApp(firebaseConfig);

const messaging = getMessaging(firebaseApp);



export const requestForToken = async () => {
    try {
      let currentToken = localStorage.getItem('fcmToken');
      if (currentToken) {
        console.log("Client Token (from localStorage):", currentToken);
        return currentToken;
      } else {
        currentToken = await getToken(messaging, { vapidKey:'BP_WSuDplavlAe6nJiQC4pCtFDKEyPebApdT-W0HO_5KEfr1EjFK62eVwmXd_QXvvJQH3rg4hHXvY6JuNElrvWU'})
        if (currentToken) {
          console.log("Client Token (generated):", currentToken);
          localStorage.setItem('fcmToken', currentToken);
          return currentToken;
        } else {
          console.log('No registration token available. Request permission to generate one.');
          return null;
        }
      }
    } catch (err) {
      console.error('An error occurred while retrieving token. ', err);
      return null;
    }
  };


export const onMessageListener = () => {
    console.log("working");
    return new Promise((resolve, reject) => {
        onMessage(messaging, (payload) => {
            console.log("On message payload....", payload);
            resolve(payload);
        });
    });
}
