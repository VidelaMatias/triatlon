import Layout from "@/components/Layout/layout";
import type { AppProps } from 'next/app'
import '../public/globals.scss'
import Head from "next/head";
import { useEffect } from "react";
import { useRouter } from "next/router";
type AppPropsAny = AppProps & {
    Component: any
    pageProps: any
}

export default function MyApp({ Component, pageProps }: AppPropsAny) {

    const router = useRouter();

    useEffect(() => {
      // Redirecciona automáticamente a otra ruta
      router.push('/home');
    }, []);

    return (
        <><Head>
            <title key="title">Matias Videla</title>
            <meta key="description" name="description" content={'Matias Videla Triatleta'} />
        </Head>
        <Layout>
            <Component {...pageProps} />
         </Layout>
         </>
    )
}
