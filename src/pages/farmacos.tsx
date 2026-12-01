import { GetStaticProps } from 'next';
import Head from 'next/head';
import Layout from '../components/Layout';
import DrugLookup from '../components/DrugLookup';

export default function FarmacosPage() {
  return (
    <>
      <Head>
        <title>Fármacos UCI | Consulta interactiva de fármacos críticos</title>
        <meta name="description" content="Herramienta de consulta rápida de fármacos críticos en UCI: dosis, diluciones, compatibilidades, monitorización y datos oficiales openFDA. Para profesionales de terapia intensiva." />
        <meta property="og:title" content="Fármacos UCI | Consulta interactiva" />
        <meta property="og:description" content="Fármacos críticos en UCI: Midazolam, Fentanilo, Propofol, Noradrenalina y más. Dosis, diluciones, cuidados de enfermería y datos openFDA." />
        <meta property="og:type" content="website" />
      </Head>

      <Layout>
        <main className="max-w-5xl mx-auto">
          <DrugLookup />
        </main>
      </Layout>
    </>
  );
}

export const getStaticProps: GetStaticProps = async () => {
  return {
    props: {},
  };
};