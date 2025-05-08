
import { ReactNode } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

interface ContentCardProps {
  title: string;
  description?: string;
  author: {
    name: string;
    avatar?: string;
    initials: string;
  };
  date: string;
  footer?: ReactNode;
  className?: string;
  children: ReactNode;
}

const ContentCard = ({
  title,
  description,
  author,
  date,
  footer,
  className,
  children,
}: ContentCardProps) => {
  return (
    <Card className={cn("overflow-hidden transition-all hover:shadow-md", className)}>
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="mb-1">{title}</CardTitle>
            {description && <CardDescription>{description}</CardDescription>}
          </div>
        </div>
      </CardHeader>
      <CardContent>{children}</CardContent>
      <CardFooter className="flex justify-between border-t p-4">
        <div className="flex items-center space-x-2">
          <Avatar className="h-8 w-8">
            <AvatarImage src={author.avatar} alt={author.name} />
            <AvatarFallback className="bg-ocean text-white">
              {author.initials}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-medium">{author.name}</p>
            <p className="text-xs text-muted-foreground">{date}</p>
          </div>
        </div>
        {footer && <div>{footer}</div>}
      </CardFooter>
    </Card>
  );
};

export default ContentCard;
