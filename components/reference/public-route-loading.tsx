"use client";

import { usePathname } from "next/navigation";
import {
  BlogIndexSkeleton,
  PostLoadingSkeleton,
  TaxonomyLoadingSkeleton,
} from "@/components/blog/loading-skeletons";
import {
  AboutSkeleton,
  AppSkeleton,
  BeltsSkeleton,
  CollabSkeleton,
  ContactSkeleton,
  DbPageSkeleton,
  FaqSkeleton,
  FamilySkeleton,
  HomeSkeleton,
  LoadingLabel,
  TechniqueSkeleton,
  TechniquesSkeleton,
} from "@/components/reference/public-skeletons";
import { SpaceShell } from "@/components/reference/space-shell";

export function PublicRouteLoading() {
  const pathname = usePathname();

  if (pathname === "/") {
    return (
      <SpaceShell appDownloadUrl="">
        <LoadingLabel label="در حال بارگذاری صفحه اصلی…" />
        <HomeSkeleton />
      </SpaceShell>
    );
  }
  if (pathname === "/blog") return <BlogIndexSkeleton />;
  if (pathname.startsWith("/blog/category/")) {
    return <TaxonomyLoadingSkeleton label="در حال بارگذاری دسته بندی…" />;
  }
  if (pathname.startsWith("/blog/tag/")) {
    return <TaxonomyLoadingSkeleton label="در حال بارگذاری برچسب…" />;
  }
  if (pathname.startsWith("/blog/")) return <PostLoadingSkeleton />;
  if (pathname === "/techniques") {
    return (
      <>
        <LoadingLabel label="در حال بارگذاری فن ها…" />
        <TechniquesSkeleton />
      </>
    );
  }
  if (/^\/techniques\/[^/]+\/[^/]+$/.test(pathname)) {
    return (
      <SpaceShell appDownloadUrl="">
        <LoadingLabel label="در حال بارگذاری صفحه فن…" />
        <TechniqueSkeleton />
      </SpaceShell>
    );
  }
  if (pathname.startsWith("/techniques/")) {
    return (
      <>
        <LoadingLabel label="در حال بارگذاری خانواده فن…" />
        <FamilySkeleton />
      </>
    );
  }
  if (pathname === "/about") {
    return (
      <>
        <LoadingLabel label="در حال بارگذاری درباره تک یار…" />
        <AboutSkeleton />
      </>
    );
  }
  if (pathname === "/contact") {
    return (
      <>
        <LoadingLabel label="در حال بارگذاری تماس…" />
        <ContactSkeleton />
      </>
    );
  }
  if (pathname === "/collab") {
    return (
      <>
        <LoadingLabel label="در حال بارگذاری همکاری…" />
        <CollabSkeleton />
      </>
    );
  }
  if (pathname === "/faq") {
    return (
      <>
        <LoadingLabel label="در حال بارگذاری پرسش های متداول…" />
        <FaqSkeleton />
      </>
    );
  }
  if (pathname === "/belts") {
    return (
      <>
        <LoadingLabel label="در حال بارگذاری کمربندها…" />
        <BeltsSkeleton />
      </>
    );
  }
  if (pathname === "/app") {
    return (
      <>
        <LoadingLabel label="در حال بارگذاری اپ تک یار…" />
        <AppSkeleton />
      </>
    );
  }
  return (
    <>
      <LoadingLabel label="در حال بارگذاری برگه…" />
      <DbPageSkeleton />
    </>
  );
}
