import { useEffect, useState } from "react";
import { LogIn, PanelLeftIcon, PenSquare, Plus, UserRound } from "lucide-react";
import { getConversations } from "../features/getConversations.js";
import { useDispatch, useSelector } from "react-redux";
import {
  addConversation,
  setConversations,
  setSelectedConversation,
} from "../redux/conversationSlice.js";
import { createConversation } from "../features/createConversation.js";

const SideBar = ({ isLoadingUser, onLogin }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const dispatch = useDispatch();
  const conversations = useSelector((state) => state.conversation.conversations);
  const selectedConversation = useSelector((state) => state.conversation.selectedConversation);
  const userData = useSelector((state) => state.user.userData);
  const [failedAvatarUrl, setFailedAvatarUrl] = useState(null);
  const avatarUrl = typeof userData?.avatar === "string" && userData.avatar.startsWith("https://")
    ? userData.avatar
    : null;

  useEffect(() => {
    let isMounted = true;

    if (!userData) {
      dispatch(setConversations([]));
      dispatch(setSelectedConversation(null));
      return () => {
        isMounted = false;
      };
    }

    const loadConversations = async () => {
      try {
        const data = await getConversations();
        if (!Array.isArray(data)) {
          throw new TypeError("The conversations response must be an array.");
        }
        if (isMounted) {
          dispatch(setConversations(data));
        }
      } catch (error) {
        console.error("Error fetching conversations:", error);
        if (isMounted) {
          setErrorMessage("Couldn't load conversations. Please try again.");
        }
      }
    };

    loadConversations();
    return () => {
      isMounted = false;
    };
  }, [dispatch, userData]);

  const handleCreateConversation = async () => {
    setErrorMessage("");
    try {
      const conversation = await createConversation();
      if (!conversation?._id) {
        throw new Error("The create conversation response did not include an ID.");
      }
      dispatch(addConversation(conversation));
      dispatch(setSelectedConversation(conversation));
    } catch (error) {
      console.error("Error creating conversation:", error);
      setErrorMessage("Couldn't create a chat. Please try again.");
    }
  };

  return (
    <aside className={`fixed lg:static inset-y-0 left-0 z-50
      ${collapsed ? "w-[72px]" : "w-[270px]"} h-screen shrink-0
      bg-[#0d0f14] border-r border-white/[0.06] transition-[width] duration-150`}>

      <div className="flex flex-col h-full">

        <div className={`flex items-center gap-2.5 px-4 py-4 border-b border-white/[0.06] ${collapsed ? "px-3" : ""}`}>
          <button
            type="button"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-expanded={!collapsed}
            className="hidden lg:flex items-center justify-center
            w-7 h-7 rounded-lg text-slate-500
            hover:text-slate-200 hover:bg-white/[0.05]
            transition-colors duration-150
            bg-transparent border-none cursor-pointer"
            onClick={() => setCollapsed((value) => !value)}
          >
            <PanelLeftIcon />
          </button>
          {!collapsed && (
            <>
              <span className="text-[16px] font-semibold text-slate-100 tracking-tight flex-1">
                AgeNova AI
              </span>
              <span className="text-[10px] font-medium text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded-full tracking-wide">
                free
              </span>
            </>
          )}
          <button
            type="button"
            aria-label="Create a new chat"
            title="New chat"
            className="flex items-center justify-center w-7 h-7 rounded-lg text-slate-500 hover:text-slate-200 hover:bg-white/[0.05] transition-colors duration-150 bg-transparent border-none cursor-pointer"
            onClick={handleCreateConversation}
          >
            <PenSquare size={14} />
          </button>
        </div>

        <div className={`px-4 pt-4 pb-1 ${collapsed ? "px-3" : ""}`}>
          <button
            type="button"
            title="New chat"
            aria-label="Create a new chat"
            className="w-full flex items-center justify-center gap-2 text-sm font-medium text-white bg-linear-to-br from-indigo-500 to-violet-700 rounded-xl py-[10px] border-none cursor-pointer hover:opacity-90 transition-opacity duration-150"
            onClick={handleCreateConversation}
          >
            <Plus size={15} />
            {!collapsed && "New Chat"}
          </button>
        </div>

        {errorMessage && (
          <p role="alert" className="px-4 py-2 text-xs text-red-400">
            {errorMessage}
          </p>
        )}

        {!collapsed && (
          <nav aria-label="Conversations" className="flex-1 overflow-y-auto px-2 py-2">
            {conversations.map((conversation) => (
              <button
                type="button"
                key={conversation._id}
                title={conversation.title || "New Chat"}
                aria-current={selectedConversation?._id === conversation._id ? "true" : undefined}
                className="w-full truncate rounded-lg px-3 py-2 text-left text-sm text-slate-300 hover:bg-white/[0.05]"
                onClick={() => dispatch(setSelectedConversation(conversation))}
              >
                {conversation.title || "New Chat"}
              </button>
            ))}
          </nav>
        )}

        <div className={`mt-auto border-t border-white/[0.06] ${collapsed ? "p-2" : "p-3"}`}>
          {userData ? (
            <div
              className={`flex items-center gap-3 rounded-xl px-2 py-2 ${collapsed ? "justify-center" : ""}`}
              aria-label={`Signed in as ${userData.name || userData.email || "user"}`}
              title={collapsed ? userData.name || userData.email || "Account" : undefined}
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-indigo-500/15 text-indigo-300">
                {avatarUrl && failedAvatarUrl !== avatarUrl ? (
                  <img
                    src={avatarUrl}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                    onError={() => setFailedAvatarUrl(avatarUrl)}
                  />
                ) : (
                  <UserRound size={18} />
                )}
              </div>
              {!collapsed && (
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-slate-100">
                    {userData.name || "Signed in"}
                  </p>
                  {userData.email && (
                    <p className="truncate text-xs text-slate-500">{userData.email}</p>
                  )}
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={onLogin}
              disabled={isLoadingUser}
              aria-label={isLoadingUser ? "Checking account" : "Sign in with Google"}
              title={collapsed ? "Sign in with Google" : undefined}
              className={`flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left text-slate-300 transition-colors hover:bg-white/[0.05] hover:text-white disabled:cursor-wait disabled:opacity-60 ${collapsed ? "justify-center" : ""}`}
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/[0.06]">
                <LogIn size={17} />
              </span>
              {!collapsed && (
                <span className="min-w-0">
                  <span className="block text-sm font-medium text-slate-100">
                    {isLoadingUser ? "Checking account..." : "Sign in"}
                  </span>
                  <span className="block text-xs text-slate-500">Continue with Google</span>
                </span>
              )}
            </button>
          )}
        </div>
      </div>
    </aside>
  );
};

export default SideBar;
