import type { Metadata } from "next";
import Avatar from "@/components/Avatar";
import Pagination from "@/components/Pagination";
import { getUserData } from "@/lib/cookies";
import { getUsers } from "@/lib/api/admin/user";
import { ROUTES } from "@/lib/routes";
import type { AdminUser } from "@/types/user";
import DeleteUserButton from "./_components/DeleteUserButton";
import UserSearch from "./_components/UserSearch";

export const metadata: Metadata = { title: "Users · Admin · Bimba" };
export const dynamic = "force-dynamic";

const PAGE_SIZE = 20;
const ROW = "grid grid-cols-[44px_1fr_auto] items-center gap-x-4 md:grid-cols-[44px_minmax(0,1.6fr)_110px_minmax(0,1.6fr)_110px_auto]";

type Params = Record<string, string | string[] | undefined>;
const one = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value);

const date = (iso?: string | null) => (iso ? new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "Never");

export default async function AdminUsersPage({ searchParams }: { searchParams: Promise<Params> }) {
  const params = await searchParams;
  const pageNumber = Number(one(params.page));
  const page = Number.isInteger(pageNumber) && pageNumber >= 1 ? pageNumber : 1;
  const search = (one(params.search) ?? "").trim().slice(0, 100) || undefined;

  const me = await getUserData();

  let users: AdminUser[] = [];
  let total = 0;
  let totalPages = 1;
  let failed = false;
  try {
    const response = await getUsers({ page, limit: PAGE_SIZE, search });
    users = response.data;
    total = response.meta?.total ?? response.data.length;
    totalPages = Math.max(1, response.meta?.totalPages ?? 1);
  } catch {
    failed = true;
  }

  const hrefFor = (target: number) => {
    const next = new URLSearchParams();
    if (search) next.set("search", search);
    if (target > 1) next.set("page", String(target));
    const text = next.toString();
    return text ? `${ROUTES.adminUsers}?${text}` : ROUTES.adminUsers;
  };

  return (
    <div>
      <h1 className="text-3xl">Users</h1>
      {!failed && (
        <p className="mt-1 text-sm text-muted-foreground">
          {total} {total === 1 ? "account" : "accounts"}
        </p>
      )}

      <div className="mt-6">
        <UserSearch />
      </div>

      {failed ? (
        <p role="alert" className="mt-10 rounded-xl border border-border p-6 text-center text-muted-foreground">
          The users could not be loaded. Is the backend running?
        </p>
      ) : users.length === 0 ? (
        <p className="mt-10 rounded-xl border border-border p-6 text-center text-muted-foreground">{search ? "No user matches this search." : "There are no users yet."}</p>
      ) : (
        <div className="mt-6 overflow-hidden rounded-xl border border-border bg-card/60">
          <div className={`${ROW} hidden border-b border-border px-4 py-3 text-xs font-medium tracking-wide text-muted-foreground uppercase md:grid`}>
            <span aria-hidden />
            <span>User</span>
            <span>Joined</span>
            <span>Activity</span>
            <span>Last active</span>
            <span className="w-11 text-right">
              <span className="sr-only">Actions</span>
            </span>
          </div>
          <ul className="divide-y divide-border">
            {users.map((user) => {
              const summary = `${user.activity.watched} watched · ${user.activity.rated} rated · ${user.activity.liked} liked`;
              const canDelete = user.role !== "admin" && user._id !== me?._id;
              return (
                <li key={user._id} className={`${ROW} px-4 py-3`}>
                  <Avatar username={user.username} imageUrl={user.imageUrl} className="size-11 bg-secondary text-sm font-semibold" />
                  <div className="min-w-0">
                    <p className="flex items-center gap-2">
                      <span className="truncate font-medium">{user.username}</span>
                      {user.role === "admin" && <span className="shrink-0 rounded-full border border-gold/40 bg-gold/10 px-2 py-0.5 text-xs text-gold">Admin</span>}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">{user.email}</p>
                    <p className="truncate text-xs text-muted-foreground md:hidden">
                      {summary} · joined {date(user.createdAt)}
                    </p>
                  </div>
                  <span className="hidden text-sm md:block">{date(user.createdAt)}</span>
                  <span className="hidden truncate text-sm text-muted-foreground md:block">{summary}</span>
                  <span className="hidden text-sm md:block">{date(user.activity.lastActive)}</span>
                  <div className="flex w-11 justify-end">
                    {canDelete && <DeleteUserButton id={user._id} username={user.username} email={user.email} activityCount={user.activity.films} />}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <Pagination page={page} totalPages={totalPages} hrefFor={hrefFor} />
    </div>
  );
}
