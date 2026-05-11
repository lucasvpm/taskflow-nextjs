"use client";

import { createContext, useContext, useState } from "react";

type UserRole = "ADMIN" | "MANAGER" | "MEMBER";

interface User {
	id: string;
	name: string;
	email: string;
	role: UserRole;
}

interface UserContextData {
	user: User | null;
	setUser: React.Dispatch<React.SetStateAction<User | null>>;
	isAuthenticated: boolean;
	logout: () => void;
}

const UserContext = createContext<UserContextData | null>(null);

export function UserProvider({
	children,
	initialUser,
}: {
	children: React.ReactNode;
	initialUser: User | null;
}) {
	const [user, setUser] = useState<User | null>(initialUser);

	function logout() {
		setUser(null);
	}

	return (
		<UserContext.Provider
			value={{
				user,
				setUser,
				isAuthenticated: !!user,
				logout,
			}}
		>
			{children}
		</UserContext.Provider>
	);
}

export function useUser() {
	const context = useContext(UserContext);

	if (!context) {
		throw new Error("useUser deve ser usado dentro de UserProvider");
	}

	return context;
}
