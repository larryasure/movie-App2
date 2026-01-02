import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, query, where, getDocs, updateDoc, doc, orderBy, limit } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAVOWjb6SBtG32YkgSGZEAl_PFoLTK5mS4",
  authDomain: "moviecenter-dd58f.firebaseapp.com",
  projectId: "moviecenter-dd58f",
  storageBucket: "moviecenter-dd58f.firebasestorage.app",
  messagingSenderId: "289488616320",
  appId: "1:289488616320:web:4e46d8238e1f7367d69f65"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
const db = getFirestore(app);

export const saveMovieToDatabase = async (movie) => {
  try {
    const moviesRef = collection(db, "movies");
    const q = query(moviesRef, where("movieId", "==", String(movie.id)));
    const querySnapshot = await getDocs(q);

    if (querySnapshot.docs.length > 0) {
      console.log("Movie already exists in database");
      return querySnapshot.docs[0].data();
    }

    // Create new document with movie data
    const result = await addDoc(moviesRef, {
      movieId: String(movie.id),
      title: movie.title || movie.name || "Unknown",
      posterUrl: movie.poster_path
        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
        : "",
      rating: movie.vote_average || 0,
      description: movie.overview || "",
      releaseDate: movie.release_date || "",
      isFavorite: false,
      searchCount: 1,
      createdAt: new Date(),
    });

    console.log("Movie saved to database:", result.id);
    return result;
  } catch (error) {
    console.error("Error saving movie:", error);
  }
};

// Update search count when a user searches
export const updateSearch = async (search) => {
  try {
    const moviesRef = collection(db, "movies");
    const q = query(moviesRef, where("title", "==", search));
    const querySnapshot = await getDocs(q);

    if (querySnapshot.docs.length > 0) {
      const docRef = doc(db, "movies", querySnapshot.docs[0].id);
      const currentCount = querySnapshot.docs[0].data().searchCount || 0;
      await updateDoc(docRef, {
        searchCount: currentCount + 1,
      });
    }
  } catch (error) {
    console.error("Error updating search:", error);
  }
};

// Fetch trending movies from your database
export const fetchTrendingMovies = async () => {
  try {
    const moviesRef = collection(db, "movies");
    const q = query(moviesRef, orderBy("searchCount", "desc"), limit(10));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("Error fetching trending:", error);
    return [];
  }
};

// Fetch favorite movies
export const fetchFavoriteMovies = async () => {
  try {
    const moviesRef = collection(db, "movies");
    const q = query(moviesRef, where("isFavorite", "==", true));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("Error fetching favorites:", error);
    return [];
  }
};

// Toggle favorite status
export const toggleFavorite = async (documentId, isFavorite) => {
  try {
    const docRef = doc(db, "movies", documentId);
    await updateDoc(docRef, {
      isFavorite: !isFavorite,
    });
  } catch (error) {
    console.error("Error toggling favorite:", error);
  }
};

console.log("Firebase initialized successfully");