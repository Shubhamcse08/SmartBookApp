import { useState, useEffect } from "react";
import { auth, db } from "../firebase";
import { signOut } from "firebase/auth";
import {
  collection,
  addDoc,
  query,
  where,
  onSnapshot,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();
  const user = auth.currentUser;

  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [bookmarks, setBookmarks] = useState([]);

  // ✅ Real-time listener
  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, "bookmarks"),
      where("uid", "==", user.uid)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setBookmarks(data);
    });

    return () => unsubscribe();
  }, [user]);

  // ✅ Add bookmark
  const handleAddBookmark = async () => {
    if (!title || !url) return;

    await addDoc(collection(db, "bookmarks"), {
      title,
      url,
      uid: user.uid,
      createdAt: new Date(),
    });

    setTitle("");
    setUrl("");
  };

  // ✅ Delete bookmark
  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "bookmarks", id));
  };

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-2xl mx-auto bg-white p-6 rounded-2xl shadow-lg">

        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-xl font-bold">
              Welcome, {user?.displayName}
            </h1>
            <p className="text-sm text-gray-500">
              {user?.email}
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-1 rounded"
          >
            Logout
          </button>
        </div>

        <div className="mb-6">
          <h2 className="font-semibold mb-2">Create Bookmark</h2>

          <input
            type="text"
            placeholder="Bookmark Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border p-2 rounded mb-2"
          />

          <input
            type="text"
            placeholder="Bookmark URL"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="w-full border p-2 rounded mb-2"
          />

          <button
            onClick={handleAddBookmark}
            className="w-full bg-blue-600 text-white py-2 rounded"
          >
            Add Bookmark
          </button>
        </div>

        <div>
          <h2 className="font-semibold mb-2">Your Bookmarks</h2>

          {bookmarks.length === 0 ? (
            <p className="text-gray-500">No bookmarks yet</p>
          ) : (
            bookmarks.map((bookmark) => (
              <div
                key={bookmark.id}
                className="border p-3 rounded mb-2 flex justify-between items-center"
              >
                <div>
                  <p className="font-medium">{bookmark.title}</p>
                  <p className="text-sm text-gray-500">{bookmark.url}</p>
                </div>

                <button
                  onClick={() => handleDelete(bookmark.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
