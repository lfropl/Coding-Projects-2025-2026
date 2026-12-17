import { Injectable } from '@angular/core';
import { initializeApp } from 'firebase/app';
import { Auth, getAuth } from 'firebase/auth';
import { Firestore, getFirestore } from 'firebase/firestore';

@Injectable({
  providedIn: 'root',
})
export class FirebaseService {
  firebaseConfig = {
  apiKey: "AIzaSyDGkkcUc9mNoJtsw5_yQDRoB7wBOHl8AIM",
  authDomain: "control-tareas-5b-1868c.firebaseapp.com",
  databaseURL: "https://control-tareas-5b-1868c-default-rtdb.firebaseio.com",
  projectId: "control-tareas-5b-1868c",
  storageBucket: "control-tareas-5b-1868c.firebasestorage.app",
  messagingSenderId: "189683109945",
  appId: "1:189683109945:web:00d024b98afd7add8dbde8"
  };
  public auth: Auth;
  public firebase: Firestore;

  constructor() {
    const app = initializeApp(this.firebaseConfig);
    this.auth = getAuth(app);
    this.firebase = getFirestore(app);
  }
}
