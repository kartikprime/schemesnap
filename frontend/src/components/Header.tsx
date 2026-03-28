import SiteNav from "./SiteNav";
import type { Profile } from "../types";

type Props = {
  profile?: Profile | null;
  onNewCheck?: () => void;
};

export default function Header({ profile, onNewCheck }: Props) {
  return <SiteNav variant="app" profile={profile} onNewCheck={onNewCheck} />;
}
