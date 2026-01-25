import { BsTwitter } from "react-icons/bs";
import { RiHome7Fill } from "react-icons/ri";
import { FaBell, FaBookmark, FaEnvelope, FaHashtag, FaList, FaUser } from "react-icons/fa";
import { useState, useEffect } from "react";
import { Inter } from "next/font/google";
import { CredentialResponse, GoogleLogin } from "@react-oauth/google"
import FeedCard from "@/components/FeedCard";
import toast from "react-hot-toast";
import { graphqlClient } from "@/clients/api";
import { verifyUserGoogleTokenQuery } from "@/graphql/query/user";

const inter = Inter({ subsets: ["latin"] });
interface twitterSideBarMenuItems {
  title: string;
  icon: React.ReactNode;
}

const sideBarMenuItems: twitterSideBarMenuItems[] = [
  {
    title: "Home",
    icon: <RiHome7Fill />
  },
  {
    title: "Explore",
    icon: <FaHashtag />
  },
  {
    "title": "Notifications",
    "icon": <FaBell />
  },
  {
    "title": "Messages",
    "icon": <FaEnvelope />
  },
  {
    "title": "Bookmarks",
    "icon": <FaBookmark />
  },
  {
    "title": "Lists",
    "icon": <FaList />
  },
  {
    "title": "Profile",
    "icon": <FaUser />
  },
]

export default function Home() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Initialize dark mode state based on HTML class
    setIsDark(document.documentElement.classList.contains('dark'));
  }, []);

  const toggleDarkMode = () => {
    document.documentElement.classList.toggle('dark');
    setIsDark(!isDark);
  };

  const handleLoginWithGoogle = async (cred: CredentialResponse) => {
    const googleToken = cred.credential;
    if(!googleToken) return toast.error(`Google token not founnd`);
    const { verifyGoogleToken } = await graphqlClient.request(
      verifyUserGoogleTokenQuery,
      {token: googleToken})

    toast.success('verified success');
    if(verifyGoogleToken) window.localStorage.setItem('__twitter_token', verifyGoogleToken )
  }

  return (
    <div>
      <div className="grid grid-cols-12 h-screen w-screen px-56">
        <div className="col-span-3 pt-8 pr-6">
          <div className="flex items-center gap-2">
            <div className="dark:hover:bg-gray-800 hover:bg-gray-200 cursor-pointer text-3xl w-fit rounded-full p-2 transition-all">
              <BsTwitter />
            </div>
            <button
              onClick={toggleDarkMode}
              className="px-2 py-1 bg-gray-800 hover:bg-slate-600 dark:hover:bg-gray-600 text-white cursor-pointer rounded-full transition-all font-semibold text-base"
            >
              {isDark ? '☀️ ' : '🌙'}
            </button>
          </div>
          <div className="mt-4 text-xl">
            <ul className="flex flex-col gap-2">
              {sideBarMenuItems.map((item) => {
                return (
                  <li key={item.title} className="flex items-center gap-4 justify-start hover:bg-gray-200 dark:hover:bg-gray-800 w-fit cursor-pointer rounded-full px-5 py-2 transition-all">
                    <span>{item.icon}</span>
                    <span>{item.title}</span>
                  </li>
                )
              })}
            </ul>
          <button className="px-4 py-2 mt-6 w-full font-bold bg-blue-500 hover:bg-blue-600 text-white cursor-pointer rounded-full transition-all ">Tweet</button>
          </div>
        </div>
        <div className="col-span-6 border-r border-l border-gray-400 dark:border-gray-700 overflow-scroll h-screen">
          <FeedCard />
          <FeedCard />
          <FeedCard />
          <FeedCard />
          <FeedCard />
          <FeedCard />
          <FeedCard />
          <FeedCard />
          <FeedCard />
          <FeedCard />
          <FeedCard />
        </div>
        <div className="col-span-3 p-5">
          <div className="p-5 rounded-lg pr-5 dark:bg-slate-700">
            <h1 className="my-2 text-xl">New to Twitter ?</h1>
            <GoogleLogin onSuccess={handleLoginWithGoogle} />
          </div>
        </div>
      </div>
    </div>
  );
}
