import Head from "@docusaurus/Head";
import React, { type ReactNode } from "react";

export default function Root({ children }: { children: ReactNode }) {
  return (
    <>
      <Head>
        <html data-typography="3.1" />
      </Head>
      {children}
    </>
  );
}
