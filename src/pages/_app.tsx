import Layout from "@/components/Layout/layout";
import type { AppProps } from "next/app";
import "@/styles/globals.scss";
import Head from "next/head";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next"
import PageTransitionLoader from "@/components/TransicionLoader/TransicionLoader";

export default function MyApp({ Component, pageProps }: AppProps) {
    return (
        <>
            <Head>
                <title key="title">Matias Videla</title>
                <meta key="description" name="description" content="Matias Videla Triatleta" />
                <meta key="theme-color" name="theme-color" content="#424141" />
            </Head>
            <Analytics />
            <SpeedInsights />
            <Layout>
                <PageTransitionLoader />
                <Component {...pageProps} />
            </Layout>
        </>
    );
}
