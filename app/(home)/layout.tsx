
import Footer from "@/components/home/footer";
import Header from "@/components/home/header";
// import { NavbarV1 } from "@/components/pages/NavbarV1";
import { getServerSession } from "next-auth";
import React, { ReactNode } from "react";

export default async function HomeLayout({
  children,
}: {
  children: ReactNode;
}) {
  // const session = await getServerSession(authOptions);
  return (
   <div>
      <Header />
      {children}
      <Footer />
   </div>
  );
}
