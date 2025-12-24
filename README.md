# Authentication, Storage, Database with Firebase

### 🫀 ON PROJECT SITE(CODES)
#### 1. install firebase
```npm i firebase```

#### 2. Create Firebase Config file(eg. `firebase.js`)

#### 3. Paste Config code on `firebase.js`

```js 
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_API_KEY,
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};

const app = initializeApp(firebaseConfig);

```

#### 4. Import Auth, Storage and firestore database on `firebase.js`

```js
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

--------------------------------------------------------
export const auth = getAuth();
export const  db = getFirestore();
export const storage = getStorage()

```



### 🧠 ON FIREBASE SITE(CLOUD)
#### 1. Go to Firebase Console
#### 2. Click Add project
- Project Nae
- Continue Button
- Disable: Google Analytics for this project.
- Create Project

#### 3. Add App on our web
- Add app
- select Web
- Write: App nickname
- Register App.
- Copy the Whole Configuration to VSCODE.

Like this.
```js 
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "api key",
  authDomain: "auth Domain",
  projectId: "project id",
  storageBucket: "storage Bucket",
  messagingSenderId: "messaging Sender Id",
  appId: "App Id"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

```
#### 4. Build Firebase Authentication
- Build
- Authentication
- getStart
- Email/Password(this time)
- Save

#### 5. To Save Avatar(image): Firestore
- Build
- Firestore Database
- Create database
- Standard edition
- Next
- Next
- Start in `test mode`
- Create


#### 5. For Storage: BUILD STORAGE
- Build
- Storage
- Get Started
- Start in Test Mode
- Next
