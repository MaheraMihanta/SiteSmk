export type AuthTokens = {
  access: string;
  refresh: string;
};

export type NewsItem = {
  id: number;
  title: string;
  summary: string;
  content: string;
  date: string;
  image: string;
};

export type FinanceTransaction = {
  label: string;
  amount: number;
  type: "income" | "expense";
};

export type FinanceSummary = {
  totalCollected: number;
  totalSpent: number;
  balance: number;
  currency: string;
  recentTransactions: FinanceTransaction[];
};

export type Entity = {
  id: number;
  code: string;
  name: string;
  city: string;
  contact: string;
  members: number;
  leader: string;
  description: string;
  isNationalOffice: boolean;
};

export type PostMedia = {
  id: number;
  type: "photo" | "video" | "document";
  name: string;
  url: string;
};

export type FeedPost = {
  id: number;
  author: {
    name: string;
    avatar: string;
    entity: string;
  };
  content: string;
  likes: number;
  comments: number;
  createdAt: string;
  media: PostMedia[];
};

export type ChatMessage = {
  id: number;
  author: string;
  message: string;
  time: string;
  createdAt: string;
};

export type UserSummary = {
  id: number;
  username: string;
  email: string;
  display_name: string;
  first_name: string;
  last_name: string;
  role: string;
  entity?: {
    id: number;
    name: string;
    city: string;
    isNationalOffice: boolean;
  } | null;
};

export type Profile = {
  name: string;
  bio: string;
  entity: string;
  city: string;
  joinedDate: string;
  postsCount: number;
  friends: number;
  email: string;
  role: string;
  avatar: string;
  cover: string;
};

export type MyProfileResponse = {
  profile: Profile;
  recentPosts: FeedPost[];
};

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "";
const TOKENS_KEY = "young_faith_tokens";
const AUTH_EVENT = "young-faith-auth-change";

const isBrowser = () => typeof window !== "undefined";

const dispatchAuthChange = () => {
  if (isBrowser()) {
    window.dispatchEvent(new Event(AUTH_EVENT));
  }
};

export const getTokens = (): AuthTokens | null => {
  if (!isBrowser()) {
    return null;
  }

  const raw = window.localStorage.getItem(TOKENS_KEY);
  if (!raw) {
    return null;
  }

  try {
    const parsed = JSON.parse(raw) as AuthTokens;
    if (!parsed.access || !parsed.refresh) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
};

export const saveTokens = (tokens: AuthTokens) => {
  if (!isBrowser()) {
    return;
  }
  window.localStorage.setItem(TOKENS_KEY, JSON.stringify(tokens));
  dispatchAuthChange();
};

export const clearTokens = () => {
  if (!isBrowser()) {
    return;
  }
  window.localStorage.removeItem(TOKENS_KEY);
  dispatchAuthChange();
};

export const isAuthenticated = () => Boolean(getTokens()?.access);

export const subscribeAuthChanges = (listener: () => void) => {
  if (!isBrowser()) {
    return () => undefined;
  }

  const handler = () => listener();
  window.addEventListener(AUTH_EVENT, handler);
  window.addEventListener("storage", handler);

  return () => {
    window.removeEventListener(AUTH_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
};

const toApiUrl = (path: string) => {
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  if (!API_BASE_URL) {
    return path;
  }
  return `${API_BASE_URL}${path}`;
};

const extractError = async (response: Response) => {
  try {
    const contentType = response.headers.get("content-type") ?? "";
    if (contentType.includes("application/json")) {
      const body = await response.json();
      if (body?.detail) {
        return String(body.detail);
      }
      if (Array.isArray(body?.non_field_errors) && body.non_field_errors.length > 0) {
        return String(body.non_field_errors[0]);
      }
      if (body && typeof body === "object") {
        const firstValue = Object.values(body)[0];
        if (Array.isArray(firstValue) && firstValue.length > 0) {
          return String(firstValue[0]);
        }
        if (typeof firstValue === "string") {
          return firstValue;
        }
      }
      return JSON.stringify(body);
    }
    return await response.text();
  } catch {
    return `Hadisoana HTTP ${response.status}`;
  }
};

const maybeRefreshAccessToken = async (): Promise<string | null> => {
  const tokens = getTokens();
  if (!tokens?.refresh) {
    return null;
  }

  const response = await fetch(toApiUrl("/api/auth/refresh/"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refresh: tokens.refresh }),
  });

  if (!response.ok) {
    clearTokens();
    return null;
  }

  const data = await response.json();
  const nextTokens: AuthTokens = {
    access: data.access,
    refresh: data.refresh || tokens.refresh,
  };
  saveTokens(nextTokens);
  return nextTokens.access;
};

const request = async <T>(
  path: string,
  init: RequestInit = {},
  options: { auth?: boolean; retryOn401?: boolean } = {},
): Promise<T> => {
  const { auth = false, retryOn401 = true } = options;
  const headers = new Headers(init.headers || {});
  const hasJsonBody = Boolean(init.body) && !(init.body instanceof FormData);

  // Only set JSON content type for requests that actually send a JSON body.
  if (hasJsonBody && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  if (auth) {
    const access = getTokens()?.access;
    if (access) {
      headers.set("Authorization", `Bearer ${access}`);
    }
  }

  const response = await fetch(toApiUrl(path), {
    ...init,
    headers,
  });

  if (response.status === 401 && auth && retryOn401) {
    const refreshedToken = await maybeRefreshAccessToken();
    if (!refreshedToken) {
      throw new Error("Tapitra ny fivoriana. Midira indray.");
    }

    const retryHeaders = new Headers(init.headers || {});
    if (hasJsonBody && !retryHeaders.has("Content-Type")) {
      retryHeaders.set("Content-Type", "application/json");
    }
    retryHeaders.set("Authorization", `Bearer ${refreshedToken}`);

    const retryResponse = await fetch(toApiUrl(path), {
      ...init,
      headers: retryHeaders,
    });

    if (!retryResponse.ok) {
      throw new Error(await extractError(retryResponse));
    }

    if (retryResponse.status === 204) {
      return null as T;
    }

    const retryContentType = retryResponse.headers.get("content-type") ?? "";
    if (retryContentType.includes("application/json")) {
      return (await retryResponse.json()) as T;
    }

    return (await retryResponse.text()) as T;
  }

  if (!response.ok) {
    throw new Error(await extractError(response));
  }

  if (response.status === 204) {
    return null as T;
  }

  const contentType = response.headers.get("content-type") ?? "";
  if (contentType.includes("application/json")) {
    return (await response.json()) as T;
  }

  return (await response.text()) as T;
};

export const login = async (email: string, password: string) => {
  const payload = await request<{ access: string; refresh: string; user: UserSummary }>("/api/auth/login/", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });

  saveTokens({ access: payload.access, refresh: payload.refresh });
  return payload.user;
};

export const fetchMe = async () => {
  try {
    return await request<UserSummary>("/api/auth/me/", { method: "GET" }, { auth: true });
  } catch (error) {
    clearTokens();
    throw error;
  }
};

export const fetchNews = () => request<NewsItem[]>("/api/ministry/news/", { method: "GET" });

export const fetchFinanceSummary = async () => {
  const data = await request<
    Omit<FinanceSummary, "totalCollected" | "totalSpent" | "balance" | "recentTransactions"> & {
      totalCollected: string | number;
      totalSpent: string | number;
      balance: string | number;
      recentTransactions: Array<{ label: string; amount: string | number; type: "income" | "expense" }>;
    }
  >("/api/ministry/finance/summary/", { method: "GET" });

  return {
    ...data,
    totalCollected: Number(data.totalCollected),
    totalSpent: Number(data.totalSpent),
    balance: Number(data.balance),
    recentTransactions: data.recentTransactions.map((tx) => ({
      ...tx,
      amount: Number(tx.amount),
    })),
  } satisfies FinanceSummary;
};

export const fetchEntities = () => request<Entity[]>("/api/ministry/entities/", { method: "GET" });

export const fetchPosts = () => request<FeedPost[]>("/api/ministry/posts/", { method: "GET" });

export const createPost = async (params: { content: string; files?: File[] }) => {
  const formData = new FormData();
  formData.append("content", params.content);
  params.files?.forEach((file) => formData.append("media", file));

  return request<FeedPost>(
    "/api/ministry/posts/",
    {
      method: "POST",
      body: formData,
    },
    { auth: true },
  );
};

export const fetchChatMessages = () =>
  request<ChatMessage[]>("/api/ministry/chat/messages/", {
    method: "GET",
  });

export const sendChatMessage = (message: string) =>
  request<ChatMessage>(
    "/api/ministry/chat/messages/",
    {
      method: "POST",
      body: JSON.stringify({ message }),
    },
    { auth: true },
  );

export const fetchMyProfile = () =>
  request<MyProfileResponse>(
    "/api/ministry/profile/me/",
    {
      method: "GET",
    },
    { auth: true },
  );

export const updateMyProfile = (params: {
  displayName?: string;
  bio?: string;
  avatarFile?: File;
  coverFile?: File;
}) => {
  const formData = new FormData();

  if (params.displayName !== undefined) {
    formData.append("display_name", params.displayName);
  }
  if (params.bio !== undefined) {
    formData.append("bio", params.bio);
  }
  if (params.avatarFile) {
    formData.append("avatar", params.avatarFile);
  }
  if (params.coverFile) {
    formData.append("cover", params.coverFile);
  }

  return request<MyProfileResponse>(
    "/api/ministry/profile/me/",
    {
      method: "PATCH",
      body: formData,
    },
    { auth: true },
  );
};

