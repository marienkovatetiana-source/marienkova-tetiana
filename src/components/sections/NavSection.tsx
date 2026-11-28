import avatar from "@/assets/avatar.jpg";
import { Button } from "@/components/Button";
import { Header } from "@/components/Header";
import { resumeHref } from "./links";

export function NavSection() {
  return (
    <Header
      id="nav"
      brandName="Tetiana Marienkova"
      avatar={avatar}
      actions={
        <Button href={resumeHref} variant="soft">
          Resume (PDF)
        </Button>
      }
    />
  );
}
