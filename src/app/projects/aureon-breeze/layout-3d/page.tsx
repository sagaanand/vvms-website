import { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { prisma, ensureDbInitialized } from "@/lib/prisma";
import { getViewerSessionFromCookies, isAdminAuthenticated } from "@/lib/adminAuth";
import ProjectLayout3DClient from "@/components/ProjectLayout3DClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "3D Master Layout Availability | AUREON BREEZE | VVMS",
  robots: { index: false, follow: false },
};

export default async function AureonBreeze3DLayoutPage() {
  const isAdmin = isAdminAuthenticated();
  let viewerName: string | null = null;

  await ensureDbInitialized();

  if (!isAdmin) {
    const viewerSession = getViewerSessionFromCookies();
    if (!viewerSession) {
      redirect("/viewer/login");
    }
    const user = await prisma.viewerUser.findUnique({
      where: { id: viewerSession.userId },
      select: { name: true, isActive: true },
    });
    if (!user || !user.isActive) {
      redirect("/viewer/login");
    }
    viewerName = user.name;
  }

  const project = await prisma.project.findUnique({
    where: { slug: "aureon-breeze" },
    include: {
      plots: {
        orderBy: [{ phase: "asc" }, { plotNumber: "asc" }],
      },
    },
  });

  if (!project) {
    notFound();
  }

  return (
    <ProjectLayout3DClient
      projectName={project.name}
      masterLayoutImage={
        project.masterLayoutImage || "/images/projects/aureon-breeze/master-layout.jpg"
      }
      plots={project.plots}
      canEdit={isAdmin}
      viewerName={viewerName}
    />
  );
}
