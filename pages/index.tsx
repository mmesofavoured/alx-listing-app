import type { NextPage } from 'next';
import Head from 'next/head';
import Card from '../components/common/Card';
import { SITE_TITLE, PLACEHOLDER_IMAGE } from '../constants';

const Home: NextPage = () => {
  return (
    <>
      <Head>
        <title>{SITE_TITLE}</title>
        <meta name="description" content="ALX Listing App - sample scaffold" />
      </Head>

      <header className="bg-blue-600 text-white p-6">
        <h1 className="text-2xl md:text-3xl font-bold">{SITE_TITLE}</h1>
      </header>

      <main className="p-6">
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2 flex gap-4">
            <div className="p-4 bg-red-100 w-1/2">Flexbox Item 1</div>
            <div className="p-4 bg-red-200 w-1/2">Flexbox Item 2</div>
          </div>
          <aside className="bg-green-100 p-4">Sidebar</aside>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4">Listings</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card title="Cozy Apartment" description="A great place to stay." image={PLACEHOLDER_IMAGE} />
            <Card title="Modern Loft" description="Spacious and clean." image={PLACEHOLDER_IMAGE} />
            <Card title="Countryside House" description="Peaceful & quiet." image={PLACEHOLDER_IMAGE} />
          </div>
        </section>
      </main>

      <footer className="bg-gray-800 text-white p-6 mt-8 text-center">
        &copy; 2025 ALX Listing App
      </footer>
    </>
  );
};

export default Home;
