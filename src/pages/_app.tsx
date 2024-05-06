import Layout from "@/components/Layout/layout";
import type { AppProps } from 'next/app'
import '../public/globals.scss'
type AppPropsAny = AppProps & {
    Component: any
    pageProps: any
  }

export default function MyApp({ Component, pageProps }: AppPropsAny) {
    return (
      <Layout>
        <Component {...pageProps} />
      </Layout>
    )
  }
