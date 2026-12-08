import "react-toastify/dist/ReactToastify.min.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import '../node_modules/react-modal-video/scss/modal-video.scss';
import '../styles/animate.css'
import '../styles/flaticon.css'
import "../styles/font-awesome.min.css";
import "../styles/themify-icons.css";
import '../styles/sass/style.scss'
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { ToastContainer } from 'react-toastify';
import { PersistGate } from "redux-persist/integration/react";
import { store, persistor } from "../store/index";
import { Provider } from "react-redux";
import { ReactLenis } from 'lenis/react'
import { ParallaxProvider } from 'react-scroll-parallax';
import 'react-toastify/dist/ReactToastify.css';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Head from 'next/head'

function MyApp({ Component, pageProps }) {
  return (
    <div>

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
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <ParallaxProvider>
            <ReactLenis root>
              <Component {...pageProps} />
            </ReactLenis>
          </ParallaxProvider>
        </PersistGate>
      </Provider>
      <ToastContainer />
    </div>

  )
}

export default MyApp
