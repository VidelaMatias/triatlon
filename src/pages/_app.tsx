import Layout from "@/components/Layout/layout";
import type { AppProps } from 'next/app'
import '../public/globals.scss'
import Head from "next/head";
type AppPropsAny = AppProps & {
    Component: React.ComponentType;
    pageProps: any
}

export default function MyApp({ Component, pageProps }: AppPropsAny) {
    return (
        <>
        <Head>
            <title key="title">Matias Videla</title>
            <meta key="description" name="description" content={'Matias Videla Triatleta'} />
        </Head>
            <Layout> <Component {...pageProps} /></Layout>
        </>
    )
}
