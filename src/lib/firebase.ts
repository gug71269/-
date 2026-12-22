import { initializeApp, getApps, getApp } from 'firebase/app';
import { 
  getAuth, 
  GoogleAuthProvider, 
  signInWithPopup, 
  signInAnonymously, 
  signOut, 
  onAuthStateChanged,
  User 
} from 'firebase/auth';
import { 
  getFirestore, 
  collection, 
  addDoc, 
  getDocs, 
  doc, 
  updateDoc, 
  query, 
  where, 
  orderBy, 
  onSnapshot 
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import { Order, Reservation, UserProfile } from '../types';

// Initialize Firebase App
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId || undefined);

const googleProvider = new GoogleAuthProvider();

// Authentication Helpers
export async function loginWithGoogle() {
  try {
    // Clear any active Naver session when logging in with Google
    localStorage.removeItem('hanip_naver_user');
    window.dispatchEvent(new Event('hanip_auth_state_changed'));
    const result = await signInWithPopup(auth, googleProvider);
    return result.user;
  } catch (error) {
    console.error('Google Sign-In error:', error);
    throw error;
  }
}

export async function loginWithNaver(): Promise<any> {
  return new Promise(async (resolve, reject) => {
    try {
      const res = await fetch('/api/auth/naver/url');
      const contentType = res.headers.get('content-type') || '';
      const data =
        res.ok && contentType.includes('application/json')
          ? await res.json()
          : { configured: false };

      if (data.configured && data.url) {
        // Real Naver OAuth 2.0 popup
        const width = 500;
        const height = 650;
        const left = window.screen.width / 2 - width / 2;
        const top = window.screen.height / 2 - height / 2;

        const popup = window.open(
          data.url,
          'naver_oauth_popup',
          `width=${width},height=${height},top=${top},left=${left},scrollbars=yes`
        );

        if (!popup) {
          alert('팝업 차단이 설정되어 있습니다. 팝업 허용 후 다시 시도해 주세요.');
          return reject(new Error('Popup blocked'));
        }

        const handleMessage = (event: MessageEvent) => {
          if (event.data?.type === 'NAVER_AUTH_SUCCESS') {
            const naverUser = event.data.user;
            localStorage.setItem('hanip_naver_user', JSON.stringify(naverUser));
            window.dispatchEvent(new Event('hanip_auth_state_changed'));
            window.removeEventListener('message', handleMessage);
            resolve(naverUser);
          } else if (event.data?.type === 'NAVER_AUTH_ERROR') {
            window.removeEventListener('message', handleMessage);
            alert(`네이버 로그인 실패: ${event.data.error}`);
            reject(new Error(event.data.error));
          }
        };

        window.addEventListener('message', handleMessage);
      } else {
        // Fallback / Demo Naver User when NAVER_CLIENT_ID is not configured in .env yet
        const demoNaverUser = {
          uid: 'naver_demo_7788',
          providerId: 'naver.com',
          displayName: '네이버 회원님',
          email: 'hanip_luxury@naver.com',
          photoURL: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
          phoneNumber: '010-9876-5432'
        };
        localStorage.setItem('hanip_naver_user', JSON.stringify(demoNaverUser));
        window.dispatchEvent(new Event('hanip_auth_state_changed'));
        alert('네이버 로그인(데모)에 성공하였습니다.\n* 실제 네이버 API 연동은 AI Studio Secrets에 NAVER_CLIENT_ID와 NAVER_CLIENT_SECRET을 설정하시면 적용됩니다.');
        resolve(demoNaverUser);
      }
    } catch (err) {
      console.error('Naver login error:', err);
      reject(err);
    }
  });
}

export async function loginAnonymously() {
  try {
    const result = await signInAnonymously(auth);
    return result.user;
  } catch (error) {
    console.error('Anonymous Sign-In error:', error);
    throw error;
  }
}

export async function logoutUser() {
  localStorage.removeItem('hanip_naver_user');
  window.dispatchEvent(new Event('hanip_auth_state_changed'));
  return await signOut(auth);
}

export function subscribeToAuth(callback: (user: any) => void) {
  const getNaverUser = () => {
    try {
      const saved = localStorage.getItem('hanip_naver_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  };

  // Check initial Naver state
  const naverUser = getNaverUser();
  if (naverUser) {
    callback(naverUser);
  }

  const handleCustomAuthChange = () => {
    const currentNaver = getNaverUser();
    if (currentNaver) {
      callback(currentNaver);
    } else {
      callback(auth.currentUser);
    }
  };

  window.addEventListener('hanip_auth_state_changed', handleCustomAuthChange);

  const unsubscribeFirebase = onAuthStateChanged(auth, (firebaseUser) => {
    const currentNaver = getNaverUser();
    if (!currentNaver) {
      callback(firebaseUser);
    }
  });

  return () => {
    window.removeEventListener('hanip_auth_state_changed', handleCustomAuthChange);
    unsubscribeFirebase();
  };
}

// Firestore Order Helpers
export async function createOrder(orderData: Omit<Order, 'id' | 'createdAt' | 'status'>): Promise<string> {
  const newOrder: Omit<Order, 'id'> = {
    ...orderData,
    createdAt: new Date().toISOString(),
    status: '결제완료'
  };
  const docRef = await addDoc(collection(db, 'orders'), newOrder);
  return docRef.id;
}

export async function fetchOrdersByPhoneOrUser(phoneOrUserId: string): Promise<Order[]> {
  try {
    const qUser = query(collection(db, 'orders'), where('userId', '==', phoneOrUserId), orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(qUser);
    if (!snapshot.empty) {
      return snapshot.docs.map(d => ({ id: d.id, ...d.data() } as Order));
    }
    
    // Fallback search by phone
    const qPhone = query(collection(db, 'orders'), where('customerPhone', '==', phoneOrUserId), orderBy('createdAt', 'desc'));
    const phoneSnapshot = await getDocs(qPhone);
    return phoneSnapshot.docs.map(d => ({ id: d.id, ...d.data() } as Order));
  } catch (err) {
    console.error('Error fetching orders:', err);
    return [];
  }
}

export function subscribeAllOrders(callback: (orders: Order[]) => void) {
  const q = query(collection(db, 'orders'), orderBy('createdAt', 'desc'));
  return onSnapshot(q, (snapshot) => {
    const orders = snapshot.docs.map(d => ({ id: d.id, ...d.data() } as Order));
    callback(orders);
  });
}

export async function updateOrderStatus(orderId: string, status: Order['status'], trackingNumber?: string) {
  const docRef = doc(db, 'orders', orderId);
  await updateDoc(docRef, {
    status,
    ...(trackingNumber ? { trackingNumber } : {})
  });
}

// Firestore Consultation Reservation Helpers
export async function createReservation(resData: Omit<Reservation, 'id' | 'createdAt' | 'status'>): Promise<string> {
  const newRes: Omit<Reservation, 'id'> = {
    ...resData,
    createdAt: new Date().toISOString(),
    status: '예약'
  };
  const docRef = await addDoc(collection(db, 'reservations'), newRes);
  return docRef.id;
}

export function subscribeAllReservations(callback: (reservations: Reservation[]) => void) {
  const q = query(collection(db, 'reservations'), orderBy('createdAt', 'desc'));
  return onSnapshot(q, (snapshot) => {
    const reservations = snapshot.docs.map(d => ({ id: d.id, ...d.data() } as Reservation));
    callback(reservations);
  });
}

export async function updateReservationStatus(resId: string, status: Reservation['status']) {
  const docRef = doc(db, 'reservations', resId);
  await updateDoc(docRef, { status });
}
