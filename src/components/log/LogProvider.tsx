"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import FilmSearch from "@/components/FilmSearch";
import LogForm from "@/components/log/LogForm";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useAuth } from "@/lib/context/AuthContext";
import { promptLogin } from "@/lib/login-prompt";
import type { Movie } from "@/types/movie";

interface LogContextProps {
  // opens the Log window. With a film it goes straight to stars, heart and date; without one it starts with a search.
  openLog: (movie?: Movie) => void;
}

const LogContext = createContext<LogContextProps | undefined>(undefined);

// One Log window for the whole site, opened from the navbar, the film page and the profile.
export default function LogProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const [open, setOpen] = useState(false);
  const [movie, setMovie] = useState<Movie | null>(null);
  const [fromFilm, setFromFilm] = useState(false); // opened on a specific film (no "choose a different film")

  const openLog = useCallback(
    (start?: Movie) => {
      if (!isAuthenticated) {
        promptLogin(router, "Log in to log films");
        return;
      }
      setMovie(start ?? null);
      setFromFilm(!!start);
      setOpen(true);
    },
    [isAuthenticated, router],
  );

  return (
    <LogContext.Provider value={{ openLog }}>
      {children}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg p-5">
          <DialogTitle className="text-xl">Log a film</DialogTitle>
          <DialogDescription className="mt-1 mb-4 text-sm text-muted-foreground">
            {movie ? "Rate it, like it and say when you watched it." : "Search for a film you have watched."}
          </DialogDescription>
          {movie ? (
            <LogForm
              key={movie._id}
              movie={movie}
              onChangeFilm={fromFilm ? undefined : () => setMovie(null)}
              onDone={() => setOpen(false)}
            />
          ) : (
            <FilmSearch onPick={setMovie} placeholder="Search for a film" />
          )}
        </DialogContent>
      </Dialog>
    </LogContext.Provider>
  );
}

export function useLog() {
  const context = useContext(LogContext);
  if (!context) throw new Error("useLog must be used within a LogProvider");
  return context;
}
