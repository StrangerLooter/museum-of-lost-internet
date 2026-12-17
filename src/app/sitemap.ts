import type { MetadataRoute } from "next";
import {
  getAllArtifacts,
  getAllCommunities,
  getAllEras,
  getAllWebsites,
} from "@/lib/domain/repository";
import { RECONSTRUCTIONS } from "@/lib/data/reconstructions";

const BASE_URL = "https://museumoflostinternet.org";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/museum",
    "/poster",
    "/timeline",
    "/eras",
    "/archive",
    "/artifacts",
    "/communities",
    "/discover",
    "/laboratory",
    "/about",
    "/sources",
    "/contribute",
    "/privacy",
    "/terms",
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
  }));

  const eraRoutes = getAllEras().map((e) => ({
    url: `${BASE_URL}/eras/${e.slug}`,
    lastModified: new Date(),
  }));

  const siteRoutes = getAllWebsites().map((w) => ({
    url: `${BASE_URL}/archive/${w.slug}`,
    lastModified: new Date(),
  }));

  const artifactRoutes = getAllArtifacts().map((a) => ({
    url: `${BASE_URL}/artifacts/${a.slug}`,
    lastModified: new Date(),
  }));

  const communityRoutes = getAllCommunities().map((c) => ({
    url: `${BASE_URL}/communities/${c.slug}`,
    lastModified: new Date(),
  }));

  const labRoutes = RECONSTRUCTIONS.map((r) => ({
    url: `${BASE_URL}/laboratory/${r.slug}`,
    lastModified: new Date(),
  }));

  return [
    ...staticRoutes,
    ...eraRoutes,
    ...siteRoutes,
    ...artifactRoutes,
    ...communityRoutes,
    ...labRoutes,
  ];
}
