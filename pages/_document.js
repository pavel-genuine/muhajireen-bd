import Document, { Html, Head, Main, NextScript } from 'next/document'

export default class MyDocument extends Document {
  render() {
    return (
      <Html>

        <Head>
          <title>MUHAJIREEN Consultant Ltd</title>
          <meta
            name="description"
            content="Thoughtful Spaces, Meaningful Lives"
          />
          <link rel="icon" type="image/png" href="/images/icon.png" />
          <link rel="apple-touch-icon" href="/images/icon.png" />
          {/* Open Graph Tags */}
          <meta property="og:title" content="MUHAJIREEN Consultant Ltd" />
          <meta property="og:description" content="Secure A Better Future For Your Family" />
          <meta property="og:url" content="" />
          <meta property="og:site_name" content="MUHAJIREEN Consultant Ltd" />
          <meta property="og:image" content="https://muhajireen-bd.vercel.app/images/icon.png" />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    )
  }
}
