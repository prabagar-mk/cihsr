import { Injectable } from '@angular/core';
import { initializeApp } from 'firebase/app';
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import {
  getFirestore,
  collection,
  doc,
  getDocs,
  query,
  where,
  addDoc,
  setDoc,
  updateDoc,
} from 'firebase/firestore/lite';
import { environment } from '../../environments/environment';

const app = initializeApp(environment.firebaseConfig);
const db = getFirestore(app);
const auth = getAuth();
@Injectable({
  providedIn: 'root',
})
export class DatabaseServicesService {
  constructor() {}

  async getRegistrants() {
    const registrantsCol = collection(db, 'registrations');
    const registrantSnapshot = await getDocs(registrantsCol);
    
    const registrantsList = registrantSnapshot.docs.map((doc) => 
    ({
    docid: doc.id, // Add the document ID
    ...doc.data() // Spread the document data
  }));
    return registrantsList;
  }

  async getRegistrantWithEmail(email: any) {
    const q = query(
      collection(db, 'registrations'),
      where('email', '==', email)
    );
    const querySnapshot = await getDocs(q);
    console.log(querySnapshot);
    // querySnapshot.forEach((doc) => {
    //   // doc.data() is never undefined for query doc snapshots
    //   console.log(doc.id, ' => ', doc.data());
    // });
    return querySnapshot;
  }

  async addData(data: any) {
    const docRef = await addDoc(collection(db, 'registrations'), data);
    return docRef;
  }
  async addRegisteredUser(data: any) {
    //const docRef = await addDoc(collection(db, 'user'), data);
    const docRef = await setDoc(doc(db, "user", data.userAuthId), data);
    return docRef;
  }

  async signUp(userData: any) {
    return createUserWithEmailAndPassword(auth, userData.email, userData.password)
      .then((userCredential) => {
        // Signed up
        const user = userCredential.user;
        console.log(user);
        return user;
        // ...
      })
      .catch((error: any) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        return errorMessage;
        // ..
      });
  }

  async signIn(email: any, password: any) {
    return signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        // Signed in
        const user = userCredential.user;
        return user;
        // ...
      })
      .catch((error: any) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        return errorMessage;
      });
  }

  async fetchUser(uid: any) {
    const q = query(
      collection(db, 'user'),
      where('userAuthId', '==', uid)
    );
    const querySnapshot = await getDocs(q);
    console.log(querySnapshot);
    querySnapshot.forEach((doc) => {
      // doc.data() is never undefined for query doc snapshots
      console.log(doc.id, ' => ', doc.data());

    });
    return querySnapshot;
  }  

  async userSignout() {
    signOut(auth)
      .then(() => {
        // Sign-out successful.
      })
      .catch((error: any) => {
        // An error happened.
      });
  }

  async getApprovedUsersCount() {
    const q = query(
      collection(db, 'registrations'),
      where('paymentStatus', '==', 'paid'),
      where('registrationStatus', '==', 'approved')
    );
    const querySnapshot = await getDocs(q);
    console.log(querySnapshot.docs.length);    
    return querySnapshot.docs.length;
  }

  async updateData(collection: any, dataid: any, data: any){
    console.log(collection);
    console.log(dataid);
    console.log(data);
    const docRef = await updateDoc(doc(db, collection, dataid), data);
    console.log(docRef);
    return docRef;
  }
  // async fetchDocument(collection: any, fieldName: any, fieldValue: any) {
  //   console.log(collection+","+fieldName+","+fieldValue);
  //   const q = query(
  //     collection(db, collection),
  //     where(fieldName, '==', fieldValue)
  //   );
  //   const querySnapshot = await getDocs(q);
  //   console.log(querySnapshot);
  //   querySnapshot.forEach((doc) => {
  //     // doc.data() is never undefined for query doc snapshots
  //     console.log(doc.id, ' => ', doc.data());

  //   });
  //   return querySnapshot;
  // }

  async fetchDocument(regId: any) {
    const q = query(
      collection(db, 'registrations'),
      where('registrationId', '==', regId)
    );
    const querySnapshot = await getDocs(q);
    console.log(querySnapshot);
    // querySnapshot.forEach((doc) => {
    //   // doc.data() is never undefined for query doc snapshots
    //   console.log(doc.id, ' => ', doc.data());
    // });
    return querySnapshot;
  }

  async getEventScanList() {
    const q = query(
      collection(db, 'eventsMaster'),
      where('status', '==', 'active')
    );
    const querySnapshot = await getDocs(q);
    console.log(querySnapshot);
    return querySnapshot;
  }
}
