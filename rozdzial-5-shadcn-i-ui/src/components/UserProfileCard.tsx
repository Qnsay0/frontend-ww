import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import { User } from "../types/User";
import { buttonVariants } from "@/src/components/ui/button";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/src/components/ui/avatar";
import Link from "next/link";
import PizzaIcon from "@/src/components/GamerIcon";

interface UserProfileCardProps {
  user: User;
}

export function UserProfileCard({ user }: UserProfileCardProps) {
  const { id, name, role, gamer } = user;

  const profileUrl: string = `/users/${id}`;

  return (
    <Card className="group @container relative mx-auto max-w-none w-full pt-6 overflow-hidden border bg-background transition-shadow hover:shadow-md">
      <div className="flex flex-col @md:flex-row items-center @md:items-start gap-5 px-6">
        <div className="shrink-0">
          <Avatar className="size-24 border shadow-sm">
            <AvatarImage src={""} alt={name} />
          </Avatar>
        </div>

        <CardHeader className="flex-1 grid grid-cols-1! text-center @md:text-left @md:grid-cols-[1fr_auto] p-0 w-full mt-2 @md:mt-1">
          <div className="space-y-1">
            <CardTitle className="font-bold text-2xl tracking-tight transition-colors hover:text-primary">
              {name}
            </CardTitle>
            <CardDescription className="text-base font-medium">
              {role}
            </CardDescription>
          </div>

          <CardAction className="absolute right-4 top-4 @md:static @md:ml-auto">
            {gamer && (
              <div className="size-10 grid place-items-center rounded-full bg-amber-50 text-amber-500 border border-amber-100/50 shadow-sm">
                <PizzaIcon />
              </div>
            )}
          </CardAction>
        </CardHeader>
      </div>

      <CardFooter className="mt-6 px-6 pb-6 flex justify-center @md:justify-start">
        <Link
          className={buttonVariants({
            size: "lg",
            className:
              "w-full @md:w-fit opacity-0 pointer-events-none transition-opacity duration-200 group-hover:opacity-100 group-hover:pointer-events-auto",
          })}
          href={profileUrl}
        >
          Profile Details
        </Link>
      </CardFooter>
    </Card>
  );
}
