import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, Download, MapPin } from "lucide-react";
import { profile } from "../../data/profile";
import { GithubIcon, LinkedinIcon } from "../ui/social-icons";
import { Button } from "../ui/button";
import PageContainer from "../layout/PageContainer";

function Portrait() {
  return (
    <div className="portrait">
      <svg aria-hidden="true" viewBox="0 0 480 480" fill="none" className="absolute inset-0 size-full text-brand">
        {Array.from({ length: 32 }, (_, i) => (
          <ellipse key={i} cx="240" cy="240" rx="226" ry="161"
            transform={`rotate(${i * 5.625} 240 240)`} stroke="currentColor" strokeWidth=".85" opacity=".48" />
        ))}
        <circle cx="240" cy="240" r="236" stroke="currentColor" strokeDasharray="1 7" />
        <path fill="currentColor" d="M398 52 Q400 74 422 76 Q400 78 398 100 Q396 78 374 76 Q396 74 398 52Z" />
      </svg>
      <div className="absolute inset-[18%] overflow-hidden rounded-full border-[5px] border-background bg-muted">
        <Image src={profile.photo} alt={profile.displayName} fill priority sizes="(max-width: 767px) 150px, 285px"
          className="object-cover" />
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="overflow-hidden border-b border-border">
      <PageContainer className="grid items-center gap-5 py-9 md:grid-cols-[1.4fr_1fr] md:gap-4 md:py-16 lg:py-20">
        <div className="flex flex-col items-center text-center md:items-start md:text-left">
          {profile.available && <Link href="/contact" className="inline-flex items-center gap-2.5 text-sm font-medium text-muted-foreground hover:text-foreground">
            <span aria-hidden="true" className="status size-2 bg-emerald-500 ring-4 ring-emerald-500/15" />
            Available for freelance work
          </Link>}
          <h1 className="mt-5 text-[clamp(2.4rem,7vw,5.25rem)] font-bold leading-[1.04] tracking-[-.055em]">
            {profile.displayName}<span className="text-brand">.</span>
          </h1>
          <p className="mt-3 text-balance text-[clamp(1.3rem,2.65vw,2.1rem)] font-semibold leading-tight tracking-tight text-brand">{profile.heroTagline}</p>
          <p className="mt-5 max-w-[54ch] text-pretty text-base leading-[1.7] text-muted-foreground lg:text-lg">{profile.heroSummary}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button asChild variant="accent" className="px-5"><Link href="#work">View work <ArrowDownRight /></Link></Button>
            <Button asChild variant="outline" className="px-5"><a href={profile.resumeUrl} download><Download /> Download CV</a></Button>
          </div>
          <div className="mt-5 flex items-center gap-1 text-muted-foreground md:-ml-2">
            <a href={profile.github} aria-label="GitHub" className="grid size-10 place-items-center rounded-full hover:bg-muted hover:text-foreground"><GithubIcon className="size-5" /></a>
            <a href={profile.linkedin} aria-label="LinkedIn" className="grid size-10 place-items-center rounded-full hover:bg-muted hover:text-foreground"><LinkedinIcon className="size-5" /></a>
            <span className="ml-3 flex items-center gap-1.5 border-l border-border pl-4 text-sm"><MapPin size={15} />Based in {profile.location}</span>
          </div>
        </div>
        <Portrait />
      </PageContainer>
    </section>
  );
}
