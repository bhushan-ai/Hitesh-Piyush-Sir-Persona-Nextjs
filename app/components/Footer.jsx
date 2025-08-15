import { Dock, DockIcon } from "@/components/magicui/dock";
import { buttonVariants } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

import {
  Github,
  Linkedin,
  LinkedinIcon,
  MailIcon,
  X,
  XIcon,
} from "lucide-react";
import Link from "next/link";
import React from "react";

const icons = {
  linkedin: (props) => <LinkedinIcon {...props} />,
  X: (props) => <XIcon {...props} />,
  github: (props) => <Github {...props} />,
  email: (props) => <MailIcon {...props} />,
};

const data = {
  social: {
    GitHub: {
      name: "GitHub",
      url: "https://github.com/bhushan-ai",
      icon: icons.github,
    },
    LinkedIn: {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/bhushan-ai/",
      icon: icons.linkedin,
    },
    X: {
      name: "X",
      url: "https://x.com/bhushann_ai",
      icon: icons.X,
    },
    email: {
      name: "Send Email",
      url: "mailto:bhushaningole2004@gmail.com",
      icon: icons.email,
    },
  },
};

function Footer() {
  return (
    <div className="flex items-center justify-center">
      <TooltipProvider>
        <Dock direction="middle" className="mt-3 ">
          {Object.entries(data.social).map(([name, social]) => (
            <DockIcon key={name}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link
                    target="_blank"
                    href={social.url}
                    aria-label={social.name}
                    className={cn(
                      buttonVariants({ variant: "ghost", size: "icon" }),
                      "size-12 rounded-full"
                    )}
                  >
                    <social.icon className="size-4" />
                  </Link>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{name}</p>
                </TooltipContent>
              </Tooltip>
            </DockIcon>
          ))}{" "}
        </Dock>
      </TooltipProvider>
    </div>
  );
}

export default Footer;
