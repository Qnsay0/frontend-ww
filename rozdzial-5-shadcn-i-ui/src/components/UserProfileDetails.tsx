import { User } from "@/src/types/User";
import Image from "next/image";
import PizzaIcon from "@/src/components/GamerIcon";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";

interface UserProfileDetailsProps {
  user: User;
}

export function UserProfileDetails({ user }: UserProfileDetailsProps) {
  const { name, role, gamer, description } = user;

  return (
    <Card className="@container relative max-w-full h-full flex flex-col min-h-64 overflow-hidden border shadow-sm p-0 gap-0 transition-shadow hover:shadow-md duration-300">
      <div className="relative w-full h-32 @lg:h-40 bg-gradient-to-tr from-blue-100 via-blue-300 to-indigo-400" />

      <div className="flex flex-col items-center -mt-16 px-6 pb-6 relative z-10">
        <div className="relative">
          <div className="rounded-full size-24 @lg:size-32 bg-background p-1.5 shadow-sm">
            <div className="relative w-full h-full rounded-full overflow-hidden bg-muted"></div>
          </div>

          {gamer && (
            <div className="absolute bottom-1 right-1 size-8 @lg:size-10 bg-amber-100 text-amber-600 rounded-full border-2 border-background grid place-items-center shadow-sm">
              <PizzaIcon />
            </div>
          )}
        </div>

        <CardHeader className="w-full pt-4 pb-3 px-0 text-center space-y-1">
          <CardTitle className="font-bold text-xl @md:text-2xl tracking-tight leading-tight">
            {name}
          </CardTitle>
          <CardDescription className="text-primary/80 font-medium text-sm @md:text-base">
            {role}
          </CardDescription>
        </CardHeader>

        <CardContent className="px-0 pb-0 pt-1 text-center w-full">
          <p className="text-muted-foreground text-sm leading-relaxed @lg:max-w-sm mx-auto">
            {description}
          </p>
        </CardContent>
      </div>
    </Card>
  );
}
