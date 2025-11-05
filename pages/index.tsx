import Head from 'next/head'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Services from '@/components/Services'
import Team from '@/components/Team'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Head>
        <title>Автосервис - Профессиональный ремонт автомобилей</title>
        <meta name="description" content="Профессиональный автосервис с полным циклом обслуживания. Ремонт автомобилей, заказ запчастей под ключ. Опытная команда мастеров." />
        <meta name="keywords" content="автосервис, ремонт автомобилей, запчасти, техобслуживание, автомастерская" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="Автосервис - Профессиональный ремонт автомобилей" />
        <meta property="og:description" content="Профессиональный автосервис с полным циклом обслуживания" />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://agentic-31f3922e.vercel.app" />
      </Head>
      <Header />
      <main>
        <Hero />
        <Services />
        <Team />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
