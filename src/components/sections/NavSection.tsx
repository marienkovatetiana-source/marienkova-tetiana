import avatar from "@/assets/avatar.jpg";
import { Button } from "@/components/Button";
import { Header } from "@/components/Header";
import { linkedinHref, resumeHref } from "./links";

export function NavSection() {
  return (
    <Header
      id="nav"
      brandName="Tetiana Marienkova"
      avatar={avatar}
      actions={
        <>
          <Button href={linkedinHref} variant="ghost">
            LinkedIn
          </Button>
          <Button href={resumeHref} variant="soft">
            Resume (PDF)
          </Button>
        </>
      }
    />
  );
}
